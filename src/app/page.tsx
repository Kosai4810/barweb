import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Phone,
  Plus,
  Minus,
  Clock,
  Wine,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { CtaBand } from "@/components/cta";
import { SectionHeading } from "@/components/section-heading";
import { FlowSteps, IndustryGrid, PlanCards } from "@/components/ui-blocks";
import {
  faqs,
  areaPages,
  columnCards,
  industryPages,
  lowPriceReasons,
  reasons,
  strengths,
  worries,
  siteConfig,
} from "@/lib/site-data";

// Photo rail images
const railPhotos = [
  { src: "/images/bar-interior.jpg", alt: "高級感のあるバーの内装" },
  { src: "/images/cocktail-glass.jpg", alt: "美しいカクテル" },
  { src: "/images/bartender.jpg", alt: "プロのバーテンダー" },
  { src: "/images/whisky-shelf.jpg", alt: "ウイスキーボトルの棚" },
  { src: "/images/wine-bar.jpg", alt: "ワインバーの雰囲気" },
];

const trustBadges = [
  { icon: Wine, text: "Bar専門" },
  { icon: Clock, text: "最短1週間納品" },
  { icon: Smartphone, text: "スマホ対応標準" },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a0a0a] hero-pattern">
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start lg:gap-12">
            {/* Left Content - wider */}
            <div className="animate-fade-up">
              <p className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white text-base sm:text-xl lg:text-2xl font-black tracking-widest rounded mb-6">
                Bar専門のホームページ制作
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black leading-snug text-white">
                <span className="text-amber-400 text-[1.1em]">39,800円〜</span>、<span className="text-amber-400 text-[1.1em]">最短1週間</span>。<br />
                お店の雰囲気を<span className="inline-block bg-amber-600 text-white px-3 py-1 rounded text-[0.85em]">そのまま伝える</span>HPを。
              </h1>

              <p className="mt-6 text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed">
                オーセンティックバー・ワインバー・カクテルバーなどBar業態に特化。<strong className="text-white">店舗写真・メニュー・予約導線</strong>を整え、新規のお客様を増やします。
              </p>

              {/* Trust Badges */}
              <div className="mt-6 flex flex-wrap gap-3">
                {trustBadges.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <div key={badge.text} className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full">
                      <Icon size={18} className="text-amber-400" />
                      <span className="text-sm font-bold text-gray-200">{badge.text}</span>
                    </div>
                  );
                })}
              </div>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-lg font-bold rounded-full shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:-translate-y-1 transition-all cta-glow"
                >
                  無料で相談する
                  <ArrowRight size={20} />
                </Link>
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-gray-200 text-lg font-bold rounded-full border-2 border-gray-600 hover:border-amber-500 hover:text-amber-400 transition-all"
                >
                  <Phone size={20} className="text-amber-400" />
                  {siteConfig.phone}
                </a>
              </div>

              {/* Stats */}
              <div className="mt-10 p-6 sm:p-8 bg-gradient-to-br from-amber-700/30 to-amber-900/30 border border-amber-500/30 rounded-3xl backdrop-blur">
                <p className="text-xl sm:text-2xl font-black text-white text-center">
                  Bar専門だから、<span className="text-amber-400">高級感</span>と<span className="text-amber-400">低価格</span>を両立。
                </p>
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="text-center p-3 rounded-xl bg-black/30 border border-white/10">
                    <p className="text-2xl sm:text-3xl font-black text-white">39,800<span className="text-base">円〜</span></p>
                    <p className="mt-1 text-xs text-gray-400">初期制作費</p>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-black/30 border border-white/10">
                    <p className="text-2xl sm:text-3xl font-black text-white">最短1<span className="text-base">週間</span></p>
                    <p className="mt-1 text-xs text-gray-400">納品スピード</p>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-black/30 border border-white/10">
                    <p className="text-2xl sm:text-3xl font-black text-white">0<span className="text-base">円</span></p>
                    <p className="mt-1 text-xs text-gray-400">相談・見積り</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Single Photo Rail */}
            <div className="relative h-[300px] sm:h-[400px] lg:h-[600px] w-full animate-fade-up animate-fade-up-delay-2">
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <div className="flex flex-col gap-4 photo-track-up">
                  {[...railPhotos, ...railPhotos].map((photo, index) => (
                    <div key={`rail-${index}`} className="relative shrink-0 w-full" style={{ height: 200 }}>
                      <Image src={photo.src} alt={photo.alt} fill className="object-cover rounded-xl" sizes="(min-width: 1024px) 320px, 100vw" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 sm:py-20 bg-[#141414] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-center">
            こんなお悩み、ありませんか？
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {worries.map((worry) => (
              <div key={worry} className="flex items-center gap-4 p-5 bg-white/5 rounded-xl border border-white/10">
                <div className="shrink-0 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center">
                  <Check className="text-white" size={14} />
                </div>
                <p className="text-base font-bold text-white/90">{worry}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="text-lg sm:text-xl text-gray-400">
              <span className="text-amber-400 font-bold">ホームページがあれば</span>、これらの悩みは解決できます。
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 sm:py-20 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="なぜ今、Barにホームページが必要なのか？"
            text="お客様の8割以上が、来店前にネットでお店を調べています。ホームページがないと、比較検討の土俵にすら上がれません。"
            align="center"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, index) => (
              <div key={reason} className="flex items-start gap-4 p-5 bg-[#141414] rounded-xl border border-white/10">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-white text-lg font-black">
                  {index + 1}
                </div>
                <p className="text-base font-bold text-gray-200">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Showcase Section */}
      <section className="py-16 sm:py-20 bg-[#141414]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="写真で「雰囲気」と「こだわり」を伝える"
            text="言葉より写真。お客様は店内の雰囲気を見て「行ってみたい」と判断します。"
            align="center"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              { src: "/images/bar-interior.jpg", title: "店内の雰囲気を伝える", text: "照明、インテリア、カウンター。お店の世界観を写真で表現します。" },
              { src: "/images/cocktail-glass.jpg", title: "こだわりのカクテルを見せる", text: "美しいカクテル写真で、バーテンダーの技術をアピール。" },
              { src: "/images/bartender.jpg", title: "人の温かみを伝える", text: "バーテンダーの姿で、お店の個性と親しみやすさを演出。" },
            ].map((item) => (
              <article key={item.src} className="bg-[#1a1a1a] rounded-2xl overflow-hidden border border-white/10 hover:border-amber-500/50 transition-all">
                <div className="relative h-[220px]">
                  <Image src={item.src} alt={item.title} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-black text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-400">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Low Price */}
      <section className="py-16 sm:py-20 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="なぜ、39,800円〜で制作できるのか？"
            text="安いには理由があります。Bar業態に特化することで、無駄を徹底的に省いています。"
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {lowPriceReasons.map((reason, index) => (
              <article key={reason.title} className="p-6 bg-[#141414] rounded-2xl border border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-white text-xl font-black">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-black text-white">{reason.title}</h3>
                </div>
                <p className="mt-4 text-gray-400 leading-relaxed">{reason.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 p-6 bg-gradient-to-r from-amber-900/30 to-amber-700/30 rounded-2xl border border-amber-500/30 text-center">
            <p className="text-lg font-bold text-gray-200">
              だから、<span className="text-2xl text-amber-400">39,800円〜</span>という価格で、<br className="sm:hidden" />
              お客様が来たくなるホームページを作れます。
            </p>
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="py-16 sm:py-20 bg-[#141414]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Barウェブが選ばれる6つの理由"
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="p-6 bg-[#1a1a1a] rounded-2xl border border-white/10 hover:border-amber-500/50 transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/20 flex items-center justify-center group-hover:bg-amber-500 transition-colors">
                    <Icon className="text-amber-400 group-hover:text-white transition-colors" size={28} />
                  </div>
                  <h3 className="mt-5 text-xl font-black text-white">{item.title}</h3>
                  <p className="mt-3 text-gray-400 leading-relaxed">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 sm:py-20 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="シンプルで分かりやすい料金体系"
            text="隠れた費用は一切ありません。必要なものだけを、適正価格で。"
            align="center"
          />
          <div className="mt-12">
            <PlanCards />
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 sm:py-20 bg-[#141414]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="オーセンティックバーからワインバーまで、幅広いBar業態に対応"
            align="center"
          />
          <div className="mt-10">
            <IndustryGrid />
          </div>
        </div>
      </section>

      {/* SEO Pages */}
      <section className="py-16 sm:py-20 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="「地域名+Bar」で検索上位を狙う設計"
            text="「バー 〇〇駅」で検索されたとき、あなたのお店が見つかる仕組みを作ります。"
            align="center"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <article className="p-6 bg-[#141414] rounded-2xl border border-white/10">
              <h3 className="text-lg font-black text-white">業態別ページ</h3>
              <p className="mt-2 text-sm text-gray-400">Bar業態ごとに専用ページを作成。専門性をアピール。</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {industryPages.slice(0, 4).map((item) => (
                  <Link key={item.slug} href={`/industries/${item.slug}`} className="px-3 py-1.5 bg-[#1a1a1a] text-gray-300 text-sm font-bold rounded-full border border-white/10 hover:border-amber-500/50 hover:text-amber-400 transition-all">
                    {item.name}
                  </Link>
                ))}
              </div>
            </article>
            <article className="p-6 bg-[#141414] rounded-2xl border border-white/10">
              <h3 className="text-lg font-black text-white">地域別ページ</h3>
              <p className="mt-2 text-sm text-gray-400">エリアごとにページを用意。地域検索に強くなる。</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {areaPages.map((item) => (
                  <Link key={item.slug} href={`/areas/${item.slug}`} className="px-3 py-1.5 bg-[#1a1a1a] text-gray-300 text-sm font-bold rounded-full border border-white/10 hover:border-amber-500/50 hover:text-amber-400 transition-all">
                    {item.name}
                  </Link>
                ))}
              </div>
            </article>
            <article className="p-6 bg-[#141414] rounded-2xl border border-white/10">
              <h3 className="text-lg font-black text-white">お役立ちコラム</h3>
              <p className="mt-2 text-sm text-gray-400">お客様の悩みに答える記事で、信頼と検索流入を獲得。</p>
              <div className="mt-4 space-y-2">
                {columnCards.slice(0, 2).map((item) => (
                  <Link key={item.title} href={item.href} className="block p-2 bg-[#1a1a1a] text-gray-300 text-sm font-bold rounded-lg hover:text-amber-400 transition-all">
                    → {item.title}
                  </Link>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Flow */}
      <section className="py-16 sm:py-20 bg-[#141414]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="お申し込みから公開まで、たった4ステップ"
            text="難しい作業は一切不要。すべてこちらでサポートします。"
            align="center"
          />
          <div className="mt-12">
            <FlowSteps />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-[#0a0a0a]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="よくあるご質問"
            align="center"
          />
          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group p-5 bg-[#141414] rounded-2xl border border-white/10">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base sm:text-lg font-bold text-white pr-4">{faq.q}</span>
                  <span className="shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-open:bg-amber-500 transition-colors">
                    <Plus size={18} className="text-gray-400 group-open:hidden" />
                    <Minus size={18} className="text-white hidden group-open:block" />
                  </span>
                </summary>
                <p className="mt-4 text-gray-400 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBand />
    </>
  );
}
