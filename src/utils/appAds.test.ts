import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { APP_ADS_LINE, APP_INFO, validateAppAdsContent } from './appAds';

test('validateAppAdsContent accepts the exact authorized single line', () => {
  const result = validateAppAdsContent(`${APP_ADS_LINE}\n`);
  assert.equal(result.valid, true);
  assert.equal(result.lineCount, 1);
  assert.equal(result.publisherId, 'pub-1796188270423183');
});

test('validateAppAdsContent rejects multi-line or modified content', () => {
  assert.equal(validateAppAdsContent(`${APP_ADS_LINE}\nextra.com, 1, DIRECT, abc`).valid, false);
  assert.equal(validateAppAdsContent('').valid, false);
  assert.equal(validateAppAdsContent('google.com, pub-000, DIRECT, f08c47fec0942fa0').valid, false);
});

test('root and public app-ads.txt files exist and contain exactly 1 valid line', () => {
  for (const relativePath of ['app-ads.txt', 'public/app-ads.txt']) {
    const filePath = path.resolve(process.cwd(), relativePath);
    const content = fs.readFileSync(filePath, 'utf8');
    const result = validateAppAdsContent(content);
    assert.equal(result.valid, true, `${relativePath} must be valid`);
    assert.equal(content.trim(), APP_ADS_LINE);
  }
});

test('APP_INFO links and contact details match requirements', () => {
  assert.equal(APP_INFO.name, 'Lịch Vạn Niên');
  assert.equal(APP_INFO.developer, 'Nguyễn Duy Khang');
  assert.equal(APP_INFO.supportEmail, 'duykhangchogao1@gmail.com');
  assert.equal(APP_INFO.productUrl, 'https://unify.tamsudev-com.workers.dev/lichvannien/');
  assert.equal(APP_INFO.appAdsPath, '/app-ads.txt');
});
