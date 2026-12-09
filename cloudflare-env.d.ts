declare namespace Cloudflare {
  interface Env {
    IDS_ADMIN_EMAIL?: string;
    IDS_ADMIN_PASSWORD?: string;
    IDS_AUTH_SECRET?: string;
    IDS_TRUSTED_ORIGIN?: string;
    IDS_CORS_ORIGIN?: string;
    DB?: D1Database;
    BUCKET?: R2Bucket;
  }
}

declare module "*?raw" {
  const content: string;
  export default content;
}
