import { test } from 'node:test';
import assert from 'node:assert/strict';
import { adminKey, signAdminSession, verifyAdminSession, isAdminRequest } from '../src/lib/adminSession.mjs';

// 完整測試在 ccmtc-portal/tests/adminSession.test.mjs；這裡確認本系統這份能驗主站發的 cookie。
test('同一組 ADMIN_TOKEN 簽的 cookie 可通過，換 token 後失效', () => {
  const cookie = signAdminSession(adminKey('token-a'));
  assert.equal(verifyAdminSession(cookie, adminKey('token-a')), true);
  assert.equal(isAdminRequest({ cookie }, 'token-a'), true);
  assert.equal(isAdminRequest({ cookie }, 'token-b'), false);
  assert.equal(isAdminRequest({ cookie }, ''), false);
});
