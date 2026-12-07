import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_URL, CURRENT_YEAR } from "@/lib/biz";

export const metadata: Metadata = {
  title: "서비스 소개",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-teal-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        홈으로 돌아가기
      </Link>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-slate-700">
        <h1 className="text-2xl font-extrabold text-slate-900">사장님체크(BizCheck) 소개</h1>
        <p>
          사장님체크는 {CURRENT_YEAR}년 기준 소상공인·자영업자·온라인 셀러를 위한 알바 주휴수당,
          간이/일반과세 부가가치세 비교, 플랫폼 수수료 반영 순이익을 로그인 없이 계산할 수 있는 무료
          사업자 유틸리티입니다.
        </p>
      </div>
    </article>
  );
}
