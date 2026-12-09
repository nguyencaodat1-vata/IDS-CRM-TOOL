import { z } from 'zod';

export const SESSION_COOKIE = 'ids_session';
const PBKDF2_ITERATIONS = 100_000;
const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60;

export const passwordSchema = z.string().min(8, 'Mật khẩu cần ít nhất 8 ký tự.').max(128);

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}

function fromHex(hex: string): Uint8Array {
  if (!/^[0-9a-f]+$/i.test(hex) || hex.length % 2 !== 0) return new Uint8Array(0);
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(input: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(input)) return null;
  try {
    const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (input.length % 4)) % 4);
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

export function timingSafeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export function timingSafeEqualText(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) {
    let dummy = ab.length ^ bb.length;
    for (let i = 0; i < ab.length; i++) dummy |= ab[i] ^ (bb[i % Math.max(1, bb.length)] || 0);
    return dummy === -1;
  }
  return timingSafeEqualBytes(ab, bb);
}

async function derivePbkdf2(password: string, salt: Uint8Array, iterations = PBKDF2_ITERATIONS): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: salt as BufferSource, iterations },
    key,
    256
  );
  return new Uint8Array(bits);
}

export async function hashPassword(password: string): Promise<{ hash: string; salt: string; iterations: number }> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const derived = await derivePbkdf2(password, salt, PBKDF2_ITERATIONS);
  return { hash: toHex(derived), salt: toHex(salt), iterations: PBKDF2_ITERATIONS };
}

export async function verifyPassword(
  password: string,
  storedHash?: string | null,
  storedSalt?: string | null,
  iterations = PBKDF2_ITERATIONS
): Promise<boolean> {
  if (!storedHash || !storedSalt) return false;
  const salt = fromHex(storedSalt);
  const expected = fromHex(storedHash);
  if (!salt.length || !expected.length) return false;
  const safeIter = Number.isInteger(iterations) && iterations >= 10_000 && iterations <= 600_000
    ? iterations
    : PBKDF2_ITERATIONS;
  const derived = await derivePbkdf2(password, salt, safeIter);
  return timingSafeEqualBytes(derived, expected);
}

async function hmacSign(secret: string, data: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
  return new Uint8Array(sig);
}

export type SessionTokenPayload = {
  u: string;
  ep: number;
  exp: number;
};

export async function issueSessionToken(secret: string, username: string, epoch = 1): Promise<string> {
  const payload: SessionTokenPayload = {
    u: username,
    ep: epoch,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS
  };
  const encoded = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const sig = toBase64Url(await hmacSign(secret, encoded));
  return `${encoded}.${sig}`;
}

export async function verifySessionToken(secret: string, token: string): Promise<SessionTokenPayload | null> {
  if (!secret || !token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const actualSig = fromBase64Url(sig);
  if (!actualSig) return null;
  const expectedSig = await hmacSign(secret, encoded);
  if (!timingSafeEqualBytes(actualSig, expectedSig)) return null;
  const rawPayload = fromBase64Url(encoded);
  if (!rawPayload) return null;
  try {
    const parsed = JSON.parse(new TextDecoder().decode(rawPayload));
    if (
      typeof parsed?.u !== 'string' ||
      typeof parsed?.ep !== 'number' ||
      typeof parsed?.exp !== 'number' ||
      parsed.exp <= Math.floor(Date.now() / 1000)
    ) {
      return null;
    }
    return { u: parsed.u, ep: parsed.ep, exp: parsed.exp };
  } catch {
    return null;
  }
}

export async function getAuthSecret(db: D1Database, configured?: string): Promise<string> {
  const trimmed = configured?.trim();
  if (trimmed && trimmed.length >= 16) return trimmed;
  const read = () => db.prepare("SELECT json_extract(data,'$.secret') AS secret FROM crm_records WHERE kind='auth_config' AND id='hmac_secret'")
    .first<{ secret: string }>();
  const existing = await read();
  if (existing?.secret) return existing.secret;
  const generated = toHex(crypto.getRandomValues(new Uint8Array(32)));
  await db.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES('auth_config','hmac_secret',?,1)")
    .bind(JSON.stringify({ secret: generated })).run();
  const finalRow = await read();
  return finalRow?.secret || generated;
}

export function extractSessionToken(req: Request): string | null {
  const auth = req.headers.get('authorization')?.trim();
  if (auth && /^Bearer\s+/i.test(auth)) {
    return auth.slice(7).trim() || null;
  }
  const custom = req.headers.get('x-ids-session')?.trim();
  if (custom) return custom;
  const cookie = req.headers.get('cookie') || '';
  for (const part of cookie.split(';')) {
    const idx = part.indexOf('=');
    if (idx < 0) continue;
    const name = part.slice(0, idx).trim();
    if (name === SESSION_COOKIE) {
      try {
        return decodeURIComponent(part.slice(idx + 1).trim()) || null;
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function sessionCookieHeader(token: string, secure: boolean): string {
  const attrs = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    `Max-Age=${SESSION_TTL_SECONDS}`,
    secure ? 'SameSite=Lax; Secure' : 'SameSite=Lax'
  ];
  return attrs.join('; ');
}

export function clearSessionCookieHeader(secure: boolean): string {
  const attrs = [
    `${SESSION_COOKIE}=`,
    'Path=/',
    'HttpOnly',
    'Max-Age=0',
    secure ? 'SameSite=Lax; Secure' : 'SameSite=Lax'
  ];
  return attrs.join('; ');
}
