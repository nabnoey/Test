
//เปลี่ยนสถานะคำสั่งซื้อจาก กำลังเตรียมสินค้า เป็น จัดส่งแล้ว

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://storemate-final.vercel.app/');
  await page.locator('[data-test="login-btn"]').click();
  await page.locator('[data-test="email"]').click();
  await page.locator('[data-test="email"]').fill('nabno2@gmail.com');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').press('CapsLock');
  await page.locator('[data-test="password"]').fill('N');
  await page.locator('[data-test="password"]').press('CapsLock');
  await page.locator('[data-test="password"]').fill('Nabnoeyy19');
  await page.locator('[data-test="btn-submit"]').click();
  await page.locator('[data-test="orders-button"]').click();
  await page.getByRole('cell', { name: 'จัดการ' }).first().click();
  await page.getByRole('combobox').selectOption('RECEIVED');
  await page.getByRole('button', { name: 'บันทึก' }).click();
  await expect(page.getByRole('status')).toContainText('อัปเดตสถานะคำสั่งซื้อสำเร็จ');
});


//เปลี่ยนสถานะคำสั่งซื้อจาก จัดส่งแล้ว เป็น สำเร็จแล้ว
// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://storemate-final.vercel.app/');
//   await page.locator('[data-test="login-btn"]').click();
//   await page.locator('[data-test="email"]').click();
//   await page.locator('[data-test="email"]').fill('nabno2@gmail.com');
//   await page.locator('[data-test="password"]').click();
//   await page.locator('[data-test="password"]').press('CapsLock');
//   await page.locator('[data-test="password"]').fill('N');
//   await page.locator('[data-test="password"]').press('CapsLock');
//   await page.locator('[data-test="password"]').fill('Nabnoeyy19');
//   await page.locator('[data-test="btn-submit"]').click();
//   await page.locator('[data-test="orders-button"]').click();
//   await page.locator('[data-test="select-date"]').click();
//   await page.getByRole('gridcell', { name: 'Choose Monday, August 17th,' }).click();
//   await page.getByRole('gridcell', { name: 'Choose Tuesday, August 18th,' }).click();
//   await page.getByRole('button', { name: 'บันทึก' }).click();
//   await page.getByRole('cell', { name: 'จัดการ' }).nth(5).click();
//   await page.getByRole('combobox').selectOption('COMPLETED');
//   await page.getByRole('button', { name: 'บันทึก' }).click();
//   await expect(page.getByRole('status')).toContainText('อัปเดตสถานะคำสั่งซื้อสำเร็จ');
// });



//ยกเลิกการเปลี่ยนสถานะคำสั่งซื้อ
// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://storemate-final.vercel.app/');
//   await page.locator('[data-test="login-btn"]').click();
//   await page.locator('[data-test="email"]').click();
//   await page.locator('[data-test="email"]').press('CapsLock');
//   await page.locator('[data-test="email"]').fill('N');
//   await page.locator('[data-test="email"]').press('CapsLock');
//   await page.locator('[data-test="email"]').fill('nabno2@gmail.com');
//   await page.locator('[data-test="password"]').click();
//   await page.locator('[data-test="password"]').press('CapsLock');
//   await page.locator('[data-test="password"]').fill('N');
//   await page.locator('[data-test="password"]').press('CapsLock');
//   await page.locator('[data-test="password"]').fill('Nabnoeyy19');
//   await page.locator('[data-test="btn-submit"]').click();
//   await page.locator('[data-test="orders-button"]').click();
//   await page.getByRole('cell', { name: 'จัดการ' }).first().click();
//   await page.getByRole('combobox').selectOption('RECEIVED');
//   await page.getByRole('button', { name: 'ยกเลิก' }).click();
// });


//บันทึกโดยไม่เลือกสถานะใหม่ที่แตกต่างจากสถานะปัจจุบัน
// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://storemate-final.vercel.app/');
//   await page.locator('[data-test="login-btn"]').click();
//   await page.locator('[data-test="email"]').click();
//   await page.locator('[data-test="email"]').fill('nabno2@gmail.com');
//   await page.locator('[data-test="password"]').click();
//   await page.locator('[data-test="password"]').press('CapsLock');
//   await page.locator('[data-test="password"]').fill('N');
//   await page.locator('[data-test="password"]').press('CapsLock');
//   await page.locator('[data-test="password"]').fill('Nabnoeyy19');
//   await page.locator('[data-test="btn-submit"]').click();
//   await page.locator('[data-test="orders-button"]').click();
//   await page.getByRole('cell', { name: 'จัดการ' }).first().click();
//   await page.getByRole('button', { name: 'บันทึก' }).click();
//   await expect(page.getByRole('status')).toContainText('กรุณาเลือกสถานะใหม่ที่ต่างจากสถานะปัจจุบัน');
// });