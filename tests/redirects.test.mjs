import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../next.config.mjs';

// 2026-12-02 後台整合：舊的成果後台網址導向主站統一後台，且不再把 token 帶進新網址。
test('舊成果後台導向主站 /admin-center 的教學成果分頁', async () => {
  const rules = await config.redirects();
  const bySource = Object.fromEntries(rules.map(r => [r.source, r]));
  for (const src of ['/results/admin', '/results/admin/:token']) {
    assert.equal(bySource[src].destination, '/admin-center?tab=results');
    assert.equal(bySource[src].basePath, false, '要導到 /results 以外，必須關掉 basePath');
  }
  for (const r of rules) {
    assert.equal(r.permanent, false);
    assert.ok(!r.destination.includes(':token'), `${r.source} 不可把 token 帶進新網址`);
  }
});

test('舊編輯頁網址導到不帶 token 的新編輯頁', async () => {
  const rules = await config.redirects();
  const edit = rules.find(r => r.source === '/admin/:token/edit/:id');
  assert.equal(edit.destination, '/admin/edit/:id');
  assert.notEqual(edit.basePath, false, '編輯頁在 /results 底下，要沿用 basePath');
});
