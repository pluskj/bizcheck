import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  WEEKLY_HOURS_PRESETS,
  MIN_WAGE,
  CURRENT_YEAR,
  calcWeeklyHolidayPay,
  formatKRW,
  SITE_URL,
} from "@/lib/biz";
import { HolidayPayCalculator } from "@/components/BizCalculators";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return WEEKLY_HOURS_PRESETS.map((h) => ({ hours: String(h) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ hours: string }>;
}): Promise<Metadata> {
  const { hours } = await params;
  const h = Number(hours);
  if (!WEEKLY_HOURS_PRESETS.includes(h as (typeof WEEKLY_HOURS_PRESETS)[number])) return {};
  const r = calcWeeklyHolidayPay(MIN_WAGE, h);
  return {
    title: `${CURRENT_YEAR} 주 ${h}시간 알바 주휴수당 (${formatKRW(r.holidayPay)}) · 월급 계산`,
    description: `최저시급(${MIN_WAGE.toLocaleString()}원) 기준 주 ${h}시간 근무 시 주휴수당 ${formatKRW(r.holidayPay)}, 예상 월급 ${formatKRW(r.monthlyEstimate)} 및 사업주 인건비를 확인하세요.`,
    alternates: { canonical: `${SITE_URL}/wage/${hours}/` },
  };
}

export default async function WageHoursPage({
  params,
}: {
  params: Promise<{ hours: string }>;
}) {
  const { hours } = await params;
  const h = Number(hours);
  if (!WEEKLY_HOURS_PRESETS.includes(h as (typeof WEEKLY_HOURS_PRESETS)[number])) notFound();
  const r = calcWeeklyHolidayPay(MIN_WAGE, h);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-teal-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        사장님체크 홈
      </Link>

      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {CURRENT_YEAR} 주 {h}시간 근무 주휴수당 · 예상 월급표
        </h1>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-teal-50 p-4">
            <div className="text-xs font-semibold text-teal-700">주휴수당 ({r.holidayHours}시간)</div>
            <div className="mt-1 text-xl font-extrabold text-teal-900">{formatKRW(r.holidayPay)}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">예상 월급 (세전)</div>
            <div className="mt-1 text-xl font-extrabold text-slate-900">{formatKRW(r.monthlyEstimate)}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">사업주 총 월 인건비</div>
            <div className="mt-1 text-xl font-extrabold text-slate-900">{formatKRW(r.totalEmployerCost)}</div>
          </div>
        </div>
      </header>

      <AdSlot slotName={`biz-wage-${hours}`} />
      <HolidayPayCalculator initialHours={h} />
    </div>
  );
}
