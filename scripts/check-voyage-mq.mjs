// 縦積み（stacked）モードの条件が CSS と VoyageController で一致し、高さ 640px 以下を含むか確認する
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../src/components/home/${p}`, import.meta.url), 'utf8');
const norm = (s) => s.replace(/\s+/g, '');
const css = norm(read('home.module.css'));
const js = norm(read('VoyageController.tsx'));
const COND =
  '(max-width:767px)and(orientation:portrait),(max-height:640px),(prefers-reduced-motion:reduce)';

const fails = [];
const queries = [...css.matchAll(/@media([^{]*orientation:portrait\)[^{]*)\{/g)]
  .map((m) => m[1])
  .filter((q) => !q.includes('min-width')); // タブレット縦用の別クエリは対象外
if (!queries.length) fails.push('CSS: stacked-mode @media not found');
for (const q of queries) if (q !== COND) fails.push(`CSS: ${q}`);
if (css.includes('max-height:500px')) fails.push('CSS: max-height:500px remains');
if (!js.includes(`constVERTICAL='${COND}';`)) fails.push(`JS: VERTICAL must be exactly '${COND}'`);

if (fails.length) {
  console.error(`NG:\n${fails.join('\n')}`);
  process.exit(1);
}
console.log(`OK: ${queries.length} CSS query + JS VERTICAL in sync`);
