export const APP_ADS_LINE =
  'google.com, pub-1796188270423183, DIRECT, f08c47fec0942fa0';

export const APP_INFO = {
  name: 'Lịch Vạn Niên',
  platform: 'iOS',
  developer: 'Nguyễn Duy Khang',
  supportEmail: 'duykhangchogao1@gmail.com',
  productUrl: 'https://unify.tamsudev-com.workers.dev/lichvannien/',
  appAdsPath: '/app-ads.txt',
  publisherDomain: 'duykhang68.github.io',
} as const;

export interface AppAdsValidationResult {
  valid: boolean;
  lineCount: number;
  domain?: string;
  publisherId?: string;
  relationship?: string;
  certificationId?: string;
}

export function validateAppAdsContent(raw: string): AppAdsValidationResult {
  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length !== 1) {
    return { valid: false, lineCount: lines.length };
  }

  const parts = lines[0].split(',').map((part) => part.trim());
  if (parts.length !== 4) {
    return { valid: false, lineCount: 1 };
  }

  const [domain, publisherId, relationship, certificationId] = parts;
  const valid =
    domain === 'google.com' &&
    publisherId === 'pub-1796188270423183' &&
    relationship === 'DIRECT' &&
    certificationId === 'f08c47fec0942fa0';

  return {
    valid,
    lineCount: 1,
    domain,
    publisherId,
    relationship,
    certificationId,
  };
}
