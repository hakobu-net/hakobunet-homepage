export const webWorks = [
  {
    name: '天ヶ瀬温泉旅館組合様',
    category: '観光案内サイト',
    description: 'デザイン・撮影協力：hitagraphs様',
    creditUrl: 'https://hitagraphs.jp/',
    url: 'https://www.oita-amagase.jp/',
    image: '/images/webworks/amagase.png',
  },
  {
    name: '高塚愛宕地蔵尊様',
    category: '公式サイト',
    description: 'デザイン・撮影協力：hitagraphs様',
    creditUrl: 'https://hitagraphs.jp/',
    url: 'https://www.takatukasan.com/',
    image: '/images/webworks/takatuka.png',
  },
  {
    name: 'Lien / pono様',
    category: '公式サイト',
    description: '',
    url: 'https://www.chou-kara-meguru.jp/',
    image: '/images/webworks/lienpono.png',
  },
];

// TOP の「クリアした ステージ」は Lien / pono様 の代わりに自社サイトのリニューアルを載せる（サービスページは webWorks のまま）
export const topWorks = [
  ...webWorks.filter((w) => w.image !== '/images/webworks/lienpono.png'),
  {
    name: 'はこぶねっと',
    category: '公式サイト（リニューアル）',
    description: '',
    url: '/news/website-renewal-2026-12',
    image: '/images/webworks/hakobunet.png',
  },
];
