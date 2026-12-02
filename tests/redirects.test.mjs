import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../next.config.mjs';

// 2026-12-02 後台整合：舊的成果後台網址要導向主站統一後台，編輯頁不能被導走。
test('舊成果後台導向主站 /admin-center 的教學成果分頁', async () => {
  const rules = await config.redirects();
  const bySource = Object.fromEntries(rules.map(r => [r.source, r]));
  assert.equal(bySource['/results/admin'].destination, '/admin-center?tab=results');
  assert.equal(bySource['/results/admin/:token'].destination, '/admin-center/:token?tab=results');
  for (const r of rules) {
    assert.equal(r.basePath, false, '要導到 /results 以外，必須關掉 basePath');
    assert.equal(r.permanent, false);
    assert.ok(!r.source.includes('edit'), '編輯頁仍由成果系統提供');
  }
});
