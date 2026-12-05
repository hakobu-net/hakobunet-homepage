import 'server-only';
import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { loadDefaultJapaneseParser } from 'budoux';
import Wbr from './Wbr';

// 日本語の文章が単語の途中や「す。」だけの行で改行されないよう、BudouX で文節に分けて文節の間だけで改行させる。
// Safari は word-break: auto-phrase に未対応のため、<wbr> ＋ keep-all で全ブラウザ同じ結果にする。
// サーバー専用（BudouX のモデルをクライアントに送らない）。クライアントでは phrases() の結果を Wbr に渡す
const parser = loadDefaultJapaneseParser();

// BudouX が途中で区切ってしまう語（社名・固有名詞）。この中では区切らない
const KEEP = ['はこぶねっと', '腸もみ'];
// この語の後ろでは区切ってよい（「はこぶねっとリンク」を 1 文節にすると、狭い所で語の途中で折り返されるため）
const BREAK_AFTER = ['はこぶねっと'];

export const phrases = (text: string) => {
  const out: string[] = [];
  let pos = 0;
  for (const p of parser.parse(text)) {
    const inside = KEEP.some((k) => {
      for (let i = text.indexOf(k); i >= 0; i = text.indexOf(k, i + 1)) {
        if (i < pos && pos < i + k.length) return true;
      }
      return false;
    });
    if (out.length && inside) out[out.length - 1] += p;
    else out.push(p);
    pos += p.length;
  }
  return out.flatMap((p) => {
    const k = BREAK_AFTER.find((w) => p.includes(w) && !p.endsWith(w));
    if (!k) return [p];
    const i = p.indexOf(k) + k.length;
    return [p.slice(0, i), p.slice(i)];
  });
};

// 中身を持たない・文字を加工してはいけない要素
const SKIP = new Set(['script', 'style', 'textarea', 'code', 'pre', 'svg', 'title', 'option']);

// 子孫の文字列をすべて文節区切りにする（JSX に書かれた要素をたどる。コンポーネントの内部までは届かない）
const walk = (n: ReactNode): ReactNode => {
  if (typeof n === 'string') return n.trim() ? <Wbr parts={phrases(n)} /> : n;
  if (Array.isArray(n)) return Children.map(n, walk);
  if (!isValidElement(n)) return n;
  const el = n as ReactElement<{ children?: ReactNode; dangerouslySetInnerHTML?: unknown }>;
  if (typeof el.type === 'string' && SKIP.has(el.type)) return el;
  if (el.type === Wbr || el.props.children === undefined || el.props.dangerouslySetInnerHTML)
    return el;
  return cloneElement(el, undefined, walk(el.props.children));
};

export default function Phrase({ children }: { children: ReactNode }) {
  return <>{walk(children)}</>;
}
