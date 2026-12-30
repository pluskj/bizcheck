import type { Metadata } from "next";
import Link from "next/link";
import { Store } from "lucide-react";
import { SITE_URL, CURRENT_YEAR } from "@/lib/biz";
import { FamilyBar } from "@/components/FamilyBar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `사장님체크 — ${CURRENT_YEAR} 주휴수당 · 간이/일반 부가세 · 쇼핑몰 마진 계산기`,
    template: "%s | 사장님체크",
  },
  description: `소상공인·1인사업자를 위한 ${CURRENT_YEAR} 알바 주휴수당, 간이과세 vs 일반과세 부가가치세 비교, 스마트스토어·쿠팡·배달앱 실마진 계산기.`,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "사장님체크",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "사장님체크" }],
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ||
      "2XiZVIMaTlvqy2yl8ekmTR9_Ja0qOdhzS90-oYXXeqA",
    other: {
      "naver-site-verification":
        process.env.NEXT_PUBLIC_NAVER_VERIFICATION ||
        "1ff7d5a3e4326a2027773e42499c69677702630c",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const adsenseId =
    process.env.NEXT_PUBLIC_ADSENSE_ID || "ca-pub-5710532873615835";

  return (
    <html lang="ko">
      <head>
        {adsenseId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
            <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white shadow-xs">
                <Store className="h-5 w-5" />
              </span>
              <span className="text-lg">사장님체크</span>
              <span className="hidden rounded-full bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700 sm:inline-block">
                {CURRENT_YEAR}
              </span>
            </Link>

            <nav className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <Link href="/wage/20/" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-teal-700">
                주휴수당
              </Link>
              <Link href="/vat/8000/" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-teal-700">
                부가세 비교
              </Link>
              <a
                href="https://jiwon.mpluskj.com/category/small-business/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-teal-50 px-2.5 py-1.5 font-semibold text-teal-700 hover:bg-teal-100"
              >
                소상공인 지원금 ↗
              </a>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <FamilyBar current="biz" />

        <footer className="mt-16 border-t border-slate-200 bg-white py-10 text-sm text-slate-500">
          <div className="mx-auto max-w-5xl px-4 space-y-4">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 font-semibold text-slate-800">
                <Store className="h-4 w-4 text-teal-600" />
                <span>사장님체크 (BizCheck)</span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs">
                <Link href="/wage/20/" className="hover:text-slate-900">주 20시간 주휴수당</Link>
                <Link href="/vat/8000/" className="hover:text-slate-900">연매출 8천 부가세</Link>
                <Link href="/about/" className="hover:text-slate-900">서비스 소개</Link>
                <Link href="/privacy/" className="hover:text-slate-900">개인정보처리방침</Link>
                <Link href="/sitemap.xml" className="hover:text-slate-900">사이트맵</Link>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              본 서비스는 근로기준법 및 부가가치세법 기준을 바탕으로 참고용 시뮬레이션 결과를
              제공합니다. 실제 세금 신고 및 노무 정산은 국세청 홈택스·노무사/세무사와 최종 확인하세요.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
