import { z } from 'zod';
import { AccessError, type Session } from './roles';

export const pending = 'Chờ xem xét';
const maxPhotos = 6;
const reviewSchema = z.object({
  version: z.number().int().positive(),
  status: z.enum(['Đã duyệt', 'Từ chối']),
  note: z.string().trim().max(3000).default('')
});

export type ActorGrant = { sql: string; args: string[] };

// Recheck the effective grant in the same D1 statement as a write, after any uploads.
export function actorGrant(session: Session, userId: string, ownerEmail: string): ActorGrant {
  if (session.role === 'root') {
    if (session.authSource === 'standalone' || !ownerEmail) {
     return {
       sql: "EXISTS (SELECT 1 FROM crm_records WHERE kind='role_named' AND id=? AND COALESCE(json_extract(data,'$.active'),1)=1)",
       args: [session.username || 'adminroot']
       };
    }
   return {
     sql: "EXISTS (SELECT 1 FROM crm_records WHERE kind='role_owner' AND id=? AND json_extract(data,'$.userId')=?)",
     args: [ownerEmail, userId]
     };
  }
  const source = session.username ? "kind='role_named' AND id=?" : "kind='role_grant'";
  const args = session.username ? [session.username, userId] : [userId];
  args.push(session.role || '');
  const checks = [source, "json_extract(data,'$.userId')=?", "json_extract(data,'$.active')=1", "json_extract(data,'$.role')=?"];
  if (session.role === 'sale') {
    checks.push("json_extract(data,'$.rep')=?");
    args.push(session.rep);
  }
  return {sql: 'EXISTS (SELECT 1 FROM crm_records WHERE '+checks.join(' AND ')+')', args};
}

export function audit(session: Session) {
  return {at: new Date().toISOString(), by: session.username || session.email, role: session.role};
}

export function decision(body: unknown, session: Session) {
  const {version, status, note} = reviewSchema.parse(body);
  if (status === 'Từ chối' && !note) throw new AccessError(400, 'Vui lòng nhập lý do từ chối mở điểm.');
  return {version, status, review: {...audit(session), status, note}};
}

export function photoKey(proposalId: string, photoId: string) {
  return 'proposal-photos/'+proposalId+'/'+photoId+'.jpg';
}

export async function jpeg(file: FormDataEntryValue, message: string) {
  if (!(file instanceof File) || file.size < 4 || file.size > 2_000_000) throw new AccessError(400, message);
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes[0] !== 255 || bytes[1] !== 216 || bytes[2] !== 255) throw new AccessError(400, 'Ảnh JPEG không hợp lệ.');
  return bytes;
}

export async function appendProposalPhotos(
  bucket: R2Bucket, proposalId: string, prior: Record<string, any>, files: FormDataEntryValue[], session: Session, uploaded: string[]
) {
  const photos = prior.photos || [];
  if (!Array.isArray(photos)) throw new AccessError(409, 'Danh sách ảnh của đề xuất chưa hợp lệ.');
  if (files.length && photos.length + files.length > maxPhotos) throw new AccessError(400, 'Mỗi đề xuất có thể lưu tối đa 6 ảnh.');
  const result = [...photos];
  for (const file of files) {
    const bytes = await jpeg(file, 'Mỗi ảnh mở điểm phải là ảnh JPEG, dung lượng tối đa 2 MB.');
    const id = crypto.randomUUID();
    const key = photoKey(proposalId, id);
    await bucket.put(key, bytes, {httpMetadata:{contentType:'image/jpeg'}});
    uploaded.push(key);
    result.push({id, ...audit(session)});
  }
  return result;
}

export async function cleanup(bucket: R2Bucket, keys: string[]) {
  if (keys.length) {
    try { await bucket.delete(keys); }
    catch { console.error('Không thể thu hồi ảnh chưa gắn với hồ sơ.'); }
  }
}
