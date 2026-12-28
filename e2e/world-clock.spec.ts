import { expect, test } from '@playwright/test';

test('タイトルと主要都市の時刻が表示される', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { name: '世界時計ツール' })).toBeVisible();
  await expect(page.getByLabel('東京の時刻', { exact: true })).toContainText('Asia/Tokyo');
  await expect(page.getByLabel('ロンドンの時刻', { exact: true })).toBeVisible();
  await expect(page.getByLabel('ニューヨークの時刻', { exact: true })).toBeVisible();
});

test('削除した都市は再読み込みしても表示されない', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'パリを削除' }).click();
  await expect(page.getByLabel('パリの時刻', { exact: true })).toHaveCount(0);
  await page.reload();
  await expect(page.getByLabel('パリの時刻', { exact: true })).toHaveCount(0);
  await expect(page.getByLabel('東京の時刻', { exact: true })).toBeVisible();
});
