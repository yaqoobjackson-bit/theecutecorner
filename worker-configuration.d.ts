declare global {
  interface Env {
    DB: any;
    R2_BUCKET: R2Bucket;
    EMAILS: Fetcher;
    WHATSAPP_ACCESS_TOKEN: string;
    WHATSAPP_PHONE_NUMBER_ID: string;
    WHATSAPP_TO_NUMBER: string;
  }
}

export {};
