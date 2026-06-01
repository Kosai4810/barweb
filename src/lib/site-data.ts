import {
  Wine,
  Clock,
  Camera,
  FileText,
  Smartphone,
  Mail,
  MessageSquare,
  Phone,
  MapPin,
  Sparkles,
  Users,
  Star,
  Palette,
  Share2,
  Globe,
} from "lucide-react";

export const navItems = [
  { label: "トップ", href: "/" },
  { label: "料金", href: "/pricing" },
  { label: "Barの種類", href: "/industries" },
  { label: "制作の流れ", href: "/flow" },
  { label: "よくある質問", href: "/faq" },
  { label: "お問い合わせ", href: "/contact" },
];

export const siteConfig = {
  name: "Barウェブ",
  company: "CraftLead",
  url: "https://bar-web.vercel.app",
  phone: "070-7615-5231",
  phoneHref: "tel:07076155231",
  email: "info@example.com",
  description:
    "Bar専門の格安ホームページ制作。店舗の雰囲気、メニュー、アクセスを魅力的に見せ、新規のお客様が来店したくなるサイトを制作します。",
};

export const worries = [
  "ホームページを持っていない",
  "SNSだけで集客している",
  "お店の雰囲気が伝わらない",
  "新規のお客様が増えない",
  "検索しても出てこない",
  "予約や問い合わせが少ない",
];

export const reasons = [
  "お店の雰囲気を写真で伝えられる",
  "メニューやこだわりを紹介できる",
  "営業時間・アクセスを見せられる",
  "予約や問い合わせを受けられる",
  "Google検索で見つけてもらえる",
  "SNSと連携して集客できる",
];

export const lowPriceReasons = [
  {
    title: "Bar業態に特化しているから",
    text: "オーセンティックバー、ワインバー、ダイニングバーなど、Bar業態で必要になりやすいページ構成や見せ方をあらかじめ整理しています。毎回ゼロから企画しないため、打ち合わせや設計の時間を抑えられます。",
  },
  {
    title: "来店に必要な内容へ絞るから",
    text: "最初から大きなシステムや複雑な機能を入れるのではなく、店舗写真、メニュー、営業時間、アクセス、予約導線を中心に作ります。まず反応を見るための実用的なホームページにすることで、制作費を抑えます。",
  },
];

export const strengths = [
  {
    title: "Bar業態に特化",
    text: "店舗の雰囲気、カクテル写真、こだわりなど、Barで見せたい情報を優先して構成します。",
    icon: Wine,
  },
  {
    title: "高級感のあるデザイン",
    text: "ダークトーンとゴールドを基調に、お店の格を伝えるデザインで制作します。",
    icon: Sparkles,
  },
  {
    title: "スマホ対応",
    text: "お客様がスマホで見ても、予約や電話ボタンまですぐ進める設計にします。",
    icon: Smartphone,
  },
  {
    title: "予約・問い合わせ導線つき",
    text: "電話、LINE、フォームをわかりやすく置き、予約につながる流れを作ります。",
    icon: Phone,
  },
  {
    title: "写真を魅力的に見せる",
    text: "カクテル、店内、照明など、お店の雰囲気が伝わる写真の見せ方を設計します。",
    icon: Camera,
  },
  {
    title: "SNS・Googleマップ連携",
    text: "InstagramやGoogleマップと連携し、複数の入り口から集客できる構成にします。",
    icon: Share2,
  },
];

export const services = [
  { title: "1ページホームページ制作", icon: FileText },
  { title: "複数ページホームページ制作", icon: Globe },
  { title: "メニューページ作成", icon: Wine },
  { title: "スマホ対応", icon: Smartphone },
  { title: "予約フォーム設置", icon: Mail },
  { title: "LINE問い合わせ導線", icon: MessageSquare },
  { title: "Googleマップ・Instagram連携", icon: MapPin },
  { title: "保守、修正対応", icon: Palette },
];

export const plans = [
  {
    name: "ライトプラン",
    price: "39,800円〜",
    summary: "名刺代わりのサイトにおすすめ",
    items: [
      "スマホ対応",
      "店舗紹介",
      "営業時間・アクセス",
      "Googleマップ掲載",
    ],
  },
  {
    name: "スタンダードプラン",
    price: "79,800円〜",
    summary: "本格的に集客したい方向け",
    featured: true,
    items: [
      "ライトプランの内容",
      "メニューページ",
      "予約・お問い合わせフォーム",
      "SNS連携",
      "SEO対策",
    ],
  },
  {
    name: "保守プラン",
    price: "月額5,500円〜",
    summary: "公開後の修正や管理まで相談",
    items: ["軽微な修正", "画像差し替え", "メニュー更新", "相談対応", "サイト管理"],
  },
];

export const industries = [
  "オーセンティックバー",
  "ワインバー",
  "ダイニングバー",
  "カクテルバー",
  "ウイスキーバー",
  "ジャズバー",
  "スポーツバー",
  "ガールズバー",
  "ショットバー",
  "ミュージックバー",
  "スタンディングバー",
  "ホテルバー",
];

export const industryPages = [
  {
    slug: "authentic",
    name: "オーセンティックバー",
    keyword: "オーセンティックバー ホームページ制作",
    lead: "落ち着いた雰囲気、こだわりのカクテル、バーテンダーの技術を伝え、大人のお客様に響くサイトを制作します。",
  },
  {
    slug: "wine",
    name: "ワインバー",
    keyword: "ワインバー ホームページ制作",
    lead: "ワインリスト、料理とのペアリング、店内の雰囲気を魅力的に見せ、ワイン好きが訪れたくなる構成にします。",
  },
  {
    slug: "dining",
    name: "ダイニングバー",
    keyword: "ダイニングバー ホームページ制作",
    lead: "料理とお酒の両方を楽しめる魅力を伝え、ディナーや二次会利用のお客様に選ばれるサイトを作ります。",
  },
  {
    slug: "cocktail",
    name: "カクテルバー",
    keyword: "カクテルバー ホームページ制作",
    lead: "オリジナルカクテル、バーテンダーの技術、美しいカクテル写真を見せ、特別な一杯を求めるお客様に届けます。",
  },
  {
    slug: "whisky",
    name: "ウイスキーバー",
    keyword: "ウイスキーバー ホームページ制作",
    lead: "銘柄のラインナップ、店主のこだわり、落ち着いた空間を伝え、ウイスキー愛好家に響くサイトを制作します。",
  },
  {
    slug: "jazz",
    name: "ジャズバー",
    keyword: "ジャズバー ホームページ制作",
    lead: "ライブスケジュール、店内の雰囲気、音楽へのこだわりを伝え、音楽好きのお客様が訪れたくなる構成にします。",
  },
];

export const areaPages = [
  {
    slug: "tokyo",
    name: "東京",
    keyword: "東京 Bar ホームページ制作",
    lead: "銀座、六本木、渋谷など、競合の多いエリアでも、店舗の個性と雰囲気を伝え、選ばれるサイトを作ります。",
  },
  {
    slug: "osaka",
    name: "大阪",
    keyword: "大阪 Bar ホームページ制作",
    lead: "北新地、心斎橋、梅田など、大阪のバー激戦区で新規のお客様に見つけてもらえる構成を整えます。",
  },
  {
    slug: "nagoya",
    name: "名古屋",
    keyword: "名古屋 Bar ホームページ制作",
    lead: "栄、名駅周辺のバー向けに、店舗の魅力とアクセスを見やすく伝えるサイトを設計します。",
  },
  {
    slug: "fukuoka",
    name: "福岡",
    keyword: "福岡 Bar ホームページ制作",
    lead: "中洲、天神など福岡のバー向けに、スマホから予約しやすいホームページを制作します。",
  },
];

export const columnCards = [
  {
    title: "BarにホームページがあるとSNSより有利な理由",
    text: "Instagramだけでは伝わらない店舗情報、営業時間、予約方法を整理し、新規客を逃さない構成を解説。",
    href: "/columns",
  },
  {
    title: "お店の雰囲気を伝える写真の撮り方",
    text: "照明、カクテル、店内の空気感を写真で伝えるコツ。プロに頼まなくてもできる撮影テクニック。",
    href: "/columns",
  },
  {
    title: "Googleマップと連携して集客する方法",
    text: "Googleビジネスプロフィールとホームページを連携させ、検索から来店につなげる導線設計。",
    href: "/columns",
  },
];

export const flow = [
  "無料相談",
  "ヒアリング",
  "お見積もり",
  "制作開始",
  "確認・修正",
  "公開",
  "保守・運用サポート",
];

export const faqs = [
  {
    q: "ホームページの知識がなくても大丈夫ですか？",
    a: "はい。文章や構成もこちらでサポートします。",
  },
  {
    q: "写真がなくても作れますか？",
    a: "はい。必要に応じてフリー素材や簡易的な構成で制作できます。店舗写真がある場合は、より魅力的なサイトになります。",
  },
  {
    q: "スマホ対応ですか？",
    a: "はい。スマートフォンでも見やすいデザインで制作します。",
  },
  {
    q: "予約機能はつけられますか？",
    a: "はい。予約フォームやLINE予約導線を設置できます。",
  },
  {
    q: "月額費用は必須ですか？",
    a: "保守が必要な場合のみ月額プランをご利用いただけます。",
  },
  {
    q: "どれくらいで完成しますか？",
    a: "内容によりますが、ライトプランであれば最短1〜2週間程度を想定してください。",
  },
];

export const contactMethods = [
  { label: "電話相談", value: siteConfig.phone, icon: Phone },
  { label: "LINE相談", value: "友だち追加後に相談", icon: MessageSquare },
  { label: "メール相談", value: siteConfig.email, icon: Mail },
];

export const seoKeywords = [
  "Bar ホームページ制作",
  "バー Web制作",
  "オーセンティックバー ホームページ",
  "ワインバー ホームページ制作",
  "カクテルバー ホームページ",
  "ダイニングバー ホームページ制作",
  "Bar 格安 ホームページ",
  "バー 集客 ホームページ",
];

export const legalBusinessRows = [
  ["販売事業者", "Barウェブ"],
  ["運営責任者", "代表者名を記載してください"],
  ["所在地", "所在地を記載してください"],
  ["電話番号", siteConfig.phone],
  ["メールアドレス", siteConfig.email],
  ["販売価格", "各サービスページに税込または税別の表示を記載します"],
  ["商品代金以外の必要料金", "振込手数料、ドメイン費用、サーバー費用など"],
  ["支払方法", "銀行振込、その他個別に定める方法"],
  ["支払時期", "お申し込み後、請求書に記載の期日まで"],
  ["サービス提供時期", "ヒアリング完了後、個別に定めた制作期間内"],
  ["キャンセル・返金", "制作着手後の返金は原則として対応いたしかねます"],
];

export const quickStats = [
  { value: "39,800円〜", label: "初期制作" },
  { value: "最短1〜2週間", label: "ライトプラン目安" },
  { value: "予約導線対応", label: "電話・LINE・フォーム" },
];

export const pageFeatureIcons = {
  wine: Wine,
  users: Users,
  star: Star,
};
