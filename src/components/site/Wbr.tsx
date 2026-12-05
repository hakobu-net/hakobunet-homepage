import { Fragment } from 'react';

// 文節の配列を、文節の間だけで改行されるよう <wbr> でつないで表示する（.kp で文節内の改行を止める）。
// 文節の分割（BudouX）はサーバー側の Phrase / phrases で行い、クライアントにはこの結果だけを渡す
export default function Wbr({ parts }: { parts: string[] }) {
  return (
    <span className="kp">
      {parts.map((p, i) => (
        <Fragment key={i}>
          {i > 0 && <wbr />}
          {p}
        </Fragment>
      ))}
    </span>
  );
}
