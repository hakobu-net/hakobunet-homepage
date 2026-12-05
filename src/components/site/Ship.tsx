const svgBase = { position: 'absolute', imageRendering: 'pixelated' } as const;

// 方舟＋ロボ（240×200）。位置・拡大率は親側の CSS（.ship の --s など）で決める
export default function Ship({
  walking = true,
  className = '',
}: {
  walking?: boolean;
  className?: string;
}) {
  return (
    <div className={`ship ${className}`.trim()} aria-hidden="true">
      <div className="bob">
        <svg
          width="240"
          height="200"
          viewBox="0 0 60 50"
          style={{ ...svgBase, inset: 0, shapeRendering: 'crispEdges' }}
        >
          <rect x="21" y="2" width="1" height="35" fill="#10324A" />
          <path d="M22 2h5v1h-1v1h1v1h-5z" fill="#D9483B" />
          <path d="M21 5v29H4v-2h2v-3h2v-3h2v-4h2v-4h2v-4h2v-4h2v-3h2v-2z" fill="#10324A" />
          <path d="M20 8v25H6v-1h1v-2h2v-3h2v-4h2v-4h2v-4h2v-4h2v-2z" fill="#fff" />
        </svg>
        <div className="robot" style={walking ? undefined : { animationPlayState: 'paused' }} />
        <svg width="240" height="52" viewBox="0 0 60 13" style={{ ...svgBase, left: 0, bottom: 0 }}>
          <path d="M0 0h60v3h-2v3h-2v3h-2v4H8V9H6V6H4V3H0z" fill="#10324A" />
          <path d="M2 1h56v1H2z" fill="#F2C14E" />
        </svg>
      </div>
    </div>
  );
}
