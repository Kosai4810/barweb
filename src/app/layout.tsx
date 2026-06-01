import type { Metadata } from "next";
import { Noto_Serif_JP } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { faqs, plans, siteConfig } from "@/lib/site-data";

const notoSerifJp = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Barウェブ | Bar専門の格安ホームページ制作",
    template: "%s | Barウェブ",
  },
  description:
    "Bar専門の格安ホームページ制作。オーセンティックバー、ワインバー、カクテルバー向けに、お店の雰囲気を伝え来店につながるホームページを低価格で制作します。",
  keywords: [
    "Bar ホームページ制作",
    "バー Web制作",
    "オーセンティックバー ホームページ",
    "ワインバー ホームページ制作",
    "カクテルバー ホームページ",
    "ダイニングバー ホームページ制作",
    "Bar 格安 ホームページ",
    "バー 集客 ホームページ",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Barウェブ | Bar専門の格安ホームページ制作",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "ja_JP",
    images: ["/images/bar-interior.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Barウェブ | Bar専門の格安ホームページ制作",
    description: siteConfig.description,
    images: ["/images/bar-interior.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
      },
      {
        "@type": "LocalBusiness",
        name: siteConfig.name,
        alternateName: siteConfig.company,
        url: siteConfig.url,
        image: `${siteConfig.url}/images/bar-interior.jpg`,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        areaServed: {
          "@type": "Country",
          name: "JP",
        },
        description: siteConfig.description,
        priceRange: "¥39,800〜",
      },
      {
        "@type": "Service",
        name: "Bar専門ホームページ制作",
        provider: {
          "@type": "LocalBusiness",
          name: siteConfig.name,
        },
        description:
          "オーセンティックバー、ワインバー、カクテルバー向けのホームページ制作・集客導線設計サービス。",
        areaServed: {
          "@type": "Country",
          name: "JP",
        },
        offers: plans.map((plan) => ({
          "@type": "Offer",
          name: plan.name,
          priceCurrency: "JPY",
          description: plan.summary,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <html lang="ja">
      <body className={notoSerifJp.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
