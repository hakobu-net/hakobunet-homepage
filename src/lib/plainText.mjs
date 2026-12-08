// Node 20 のテスト（scripts/check-plaintext.mjs）からも読めるよう、型なしの .mjs にしている

/** @param {string} md */
// Markdown 本文から記号を除いたプレーンテキスト（meta description・構造化データ用）
export const plainText = (md) =>
  md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // 画像
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // リンクは文字だけ残す
    .replace(/^\s*(#{1,6}|>|[-*+]|\d+\.)\s+/gm, '') // 見出し・引用・箇条書きの記号
    .replace(/^\s*-{3,}\s*$/gm, '') // 区切り線
    .replace(/\*\*|__|~~|`/g, '') // 強調（対になる記号だけ。10:00~18:00 や a_b は残す）
    .replace(/\*(\S[^*]*?)\*/g, '$1')
    .replace(/\\([\\`*_{}[\]()#+\-.!|>~])/g, '$1') // バックスラッシュのエスケープ（強調の除去より後）
    .replace(/\s+/g, ' ')
    .trim();

// 文字数（コードポイント単位）で切り詰める。絵文字を途中で切らない
/** @param {string} text @param {number} max */
export const excerpt = (text, max) => {
  const chars = Array.from(text);
  return chars.length > max ? chars.slice(0, max - 1).join('') + '…' : text;
};
