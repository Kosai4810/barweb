import Link from "next/link";
import Image from "next/image";
import { Phone, Mail } from "lucide-react";
import { navItems, siteConfig } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-[#0f0c08] text-[var(--text-primary)]">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/barweb-logo.png"
                alt="Barウェブ"
                width={240}
                height={60}
                className="h-14 w-auto"
              />
            </Link>
            <p className="mt-6 text-base leading-relaxed text-[var(--text-secondary)] max-w-sm">
              Bar専門のホームページ制作。お店の雰囲気をそのまま伝え、新規のお客様が来店したくなるサイトを低価格で制作します。
            </p>
            <div className="mt-6 space-y-3">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-[var(--border)]">
                  <Phone size={18} className="text-[var(--primary)]" />
                </div>
                <span className="font-bold">{siteConfig.phone}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-[var(--border)]">
                  <Mail size={18} className="text-[var(--primary)]" />
                </div>
                <span className="font-bold">{siteConfig.email}</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-sm font-bold text-[var(--text-muted)] uppercase tracking-wider mb-4">
              ページ一覧
            </h3>
            <nav className="grid gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[var(--text-secondary)] hover:text-[var(--primary-light)] hover:translate-x-1 transition-all font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm font-bold text-[var(--text-muted)] uppercase tracking-wider mb-4">
              法的情報
            </h3>
            <nav className="grid gap-2">
              <Link
                href="/legal/tokushoho"
                className="text-[var(--text-secondary)] hover:text-[var(--primary-light)] hover:translate-x-1 transition-all font-medium"
              >
                特定商取引法に基づく表記
              </Link>
              <Link
                href="/legal/privacy"
                className="text-[var(--text-secondary)] hover:text-[var(--primary-light)] hover:translate-x-1 transition-all font-medium"
              >
                プライバシーポリシー
              </Link>
            </nav>

            {/* CTA in Footer */}
            <div className="mt-8 p-5 rounded-2xl bg-gradient-to-br from-[var(--primary)]/20 to-[var(--primary)]/5 border border-[var(--primary)]/20">
              <p className="text-sm font-bold text-[var(--primary-light)] mb-2">まずは無料相談</p>
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                ホームページについてのご質問、お気軽にどうぞ。
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] text-[var(--background)] text-sm font-bold rounded-full hover:shadow-lg hover:shadow-[var(--primary)]/25 transition-all"
              >
                お問い合わせ
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <p className="text-sm text-[var(--text-muted)] text-center">
            © 2026 Barウェブ / CraftLead. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
