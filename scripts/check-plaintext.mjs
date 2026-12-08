// ニュースの description 用テキスト変換（src/lib/plainText.ts）の確認
import assert from 'node:assert/strict';
import { excerpt, plainText } from '../src/lib/plainText.mjs';

// Markdown 記号は消える
assert.equal(
  plainText(
    '## **見出し**\n\n> 引用\n\n- 項目\n\n---\n\n![画像](/a_b.jpg)[リンク](https://x.jp/a_b)',
  ),
  '見出し 引用 項目 リンク',
);
// 記号ではない * _ ~ は本文として残る
assert.equal(
  plainText('営業 10:00~18:00 @donnatoki_imo_meguri'),
  '営業 10:00~18:00 @donnatoki_imo_meguri',
);
assert.equal(plainText('*強調*と~~取消~~と`code`'), '強調と取消とcode');
// バックスラッシュのエスケープは外す（designium-tech-article の「XR \\| XR体験」）
assert.equal(plainText('[デザイニウムXR \\| XR体験](https://x.jp)'), 'デザイニウムXR | XR体験');
// 絵文字の途中で切らない（UTF-16 の片割れを残さない）
const cut = excerpt('あ'.repeat(116) + '🎉' + 'い'.repeat(10), 120);
assert.ok(!/[\uD800-\uDFFF]/.test(cut.replace(/🎉/g, '')), 'lone surrogate');
assert.equal(excerpt('短い', 120), '短い');

console.log('OK: plainText');
