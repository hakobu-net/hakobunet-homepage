// 開発サービス4種のデータ。/service（一覧）と /service/[slug]（個別ページ）で共有する
// 文言は事実ベース。実績・対応技術は /experience・posts.json・webWorks にある内容だけを使う

export type ServiceItem = {
  id: string; // URL のスラッグ（/service/{id}）
  name: string;
  ldName: string;
  short: string;
  desc: string;
  points: string[];
  serviceType: string;
  ic: string;
  title: string; // <title> 用
  description: string; // meta description 用
  tech: string[]; // 対応技術（/experience の TECH から）
  posts: string[]; // 関連するニュース記事（posts.json の post_id）
  works?: boolean; // Web 制作実績（webWorks）を載せるか
};

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'custom-development',
    name: 'オーダーメイド開発',
    ldName: 'オーダーメイド開発',
    short: 'お客様のニーズや目標に合わせたシステム開発',
    desc: 'お客様のニーズや目標に合わせたオーダーメイドのシステム開発を行います。お客様の想いをしっかりと理解し、ビジョンをカタチにすることが私たちの使命です。',
    points: [
      'お客様のニーズに合わせたカスタマイズ',
      '完成後のサポート体制',
      '長期的な運用サポート',
    ],
    serviceType: 'ソフトウェア開発',
    ic: 'custom',
    title: 'オーダーメイド開発 | 合同会社はこぶねっと | 大分県日田市のシステム開発',
    description:
      '大分県日田市の合同会社はこぶねっとのオーダーメイド開発。お客様のニーズや目標に合わせてシステムを開発し、完成後の運用までサポートします。公式LINEの予約システム・通知システムなどの制作事例もご紹介します。',
    tech: ['LINE Messaging API / LIFF', 'Square決済', 'Google スプレッドシート・カレンダー連携'],
    posts: [
      'seitai-salon-lien-line-reservation',
      'chomomi-salon-pono-line-notification',
      'chomomi-salon-nanoka-line-reservation',
      'donnatokiimo-line-features',
      'washoku-kobo-shin-line-features',
    ],
  },
  {
    id: 'ar-vr-development',
    name: 'AR/VR 開発',
    ldName: 'AR/VR開発',
    short: 'Unity、WebARを活用したアプリケーション開発',
    desc: 'Unity、WebARなどのプラットフォームを活用し、AR/VRアプリケーションの開発を行っています。Apple Vision Pro向けの開発、モバイル用ARアプリ、イベント向けARコンテンツなど、幅広い分野での開発実績があります。',
    points: ['Apple Vision Pro対応', 'モバイルARアプリ開発', 'イベント向けARコンテンツ'],
    serviceType: 'AR/VR開発',
    ic: 'arvr',
    title: 'AR/VR開発 | 合同会社はこぶねっと | Unity・WebAR・Apple Vision Pro',
    description:
      '大分県日田市の合同会社はこぶねっとのAR/VR開発。Unity・WebARを活用し、Apple Vision Pro向けの開発、モバイル用ARアプリ、イベント向けARコンテンツを開発しています。',
    tech: ['Unity', '8th Wall（WebAR）', 'Apple Vision Pro', 'Meta Quest', 'Vive Focus Vision'],
    posts: ['apple-vision-pro-xr-robot-event'],
  },
  {
    id: 'mobile-development',
    name: 'モバイルアプリ開発',
    ldName: 'モバイルアプリケーション開発',
    short: 'iOS/Android向けネイティブ・ハイブリッドアプリ',
    desc: 'React Native / Expo、Swift、Kotlinを使用し、iOS/Androidアプリの開発を行っています。ネイティブアプリ、ハイブリッドアプリのどちらにも対応し、音楽配信アプリや決済アプリなど、多様な実績があります。',
    points: ['ネイティブ/ハイブリッドアプリ開発', '決済アプリ開発'],
    serviceType: 'モバイルアプリ開発',
    ic: 'mobile',
    title: 'モバイルアプリ開発 | 合同会社はこぶねっと | iOS・Android',
    description:
      '大分県日田市の合同会社はこぶねっとのモバイルアプリ開発。React Native / Expo、Swift、Kotlinを使い、iOS/Android向けのネイティブアプリ・ハイブリッドアプリを開発します。音楽配信アプリや決済アプリの実績があります。',
    tech: ['React Native / Expo', 'Swift', 'Kotlin'],
    posts: [],
  },
  {
    id: 'web-development',
    name: 'Webアプリ開発',
    ldName: 'Webアプリケーション開発',
    short: 'フロントエンドからバックエンドまでフルスタック',
    desc: 'フロントエンドからバックエンドまでフルスタックで対応可能です。業務管理システム、予約システム、決済システムなど、幅広い分野でのシステム開発を手掛けています。',
    points: ['フルスタック開発', '業務効率化システム', '決済システム開発'],
    serviceType: 'Webアプリケーション開発',
    ic: 'web',
    title: 'Webアプリ開発 | 合同会社はこぶねっと | 大分県日田市のシステム開発',
    description:
      '大分県日田市の合同会社はこぶねっとのWebアプリ開発。フロントエンドからバックエンドまでフルスタックで対応し、業務管理システム・予約システム・決済システムなどを開発しています。Webサイトの制作実績もご紹介します。',
    tech: [
      'Next.js / React',
      'FastAPI（Python）',
      'Go',
      'Laravel（PHP）',
      'Node.js',
      'AWS（Amplify ほか）',
      'GCP',
    ],
    posts: [],
    works: true,
  },
];

export const SERVICE_FLOW = [
  ['おはなし', 'まだ言葉にならない想いも、まずはそのままお聞かせください。'],
  ['ご提案', '目的に合わせて、技術とお見積りをご提案します。'],
  ['開発', 'こまめに確認しながら、いっしょにカタチにします。'],
  ['公開・運用', '公開後の改善や運用も、引き続きお手伝いします。'],
];
