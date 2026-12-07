import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { REVENUE_PRESETS, CURRENT_YEAR, calcVatCompare, formatKRW, SITE_URL } from "@/lib/biz";
import { VatCompareCalculator } from "@/components/BizCalculators";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return REVENUE_PRESETS.map((v) => ({ amount: String(v) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ amount: string }>;
}): Promise<Metadata> {
  const { amount } = await params;
  const val = Number(amount);
  if (!REVENUE_PRESETS.includes(val as (typeof REVENUE_PRESETS)[number])) return {};
  const label = val >= 10000 ? `${val / 10000}억 원` : `${val.toLocaleString()}만 원`;
  return {
    title: `${CURRENT_YEAR} 연매출 ${label} 간이과세 vs 일반과세 부가가치세 비교`,
    description: `연매출 ${label} 개인사업자의 간이과세자와 일반과세자 부가가치세 예상 납부액과 절세 차이를 비교하세요.`,
    alternates: { canonical: `${SITE_URL}/vat/${amount}/` },
  };
}

export default async function VatRevenuePage({
  params,
}: {
  params: Promise<{ amount: string }>;
}) {
  const { amount } = await params;
  const val = Number(amount);
  if (!REVENUE_PRESETS.includes(val as (typeof REVENUE_PRESETS)[number])) notFound();
  const label = val >= 10000 ? `${val / 10000}억 원` : `${val.toLocaleString()}만 원`;
  const r = calcVatCompare(val, 50, 15);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-blue-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        사장님체크 홈
      </Link>

      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {CURRENT_YEAR} 연매출 {label} 부가가치세 비교 (간이 vs 일반)
        </h1>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">일반과세자 부가세</div>
            <div className="mt-1 text-xl font-extrabold text-slate-900">{formatKRW(r.generalVat)}</div>
          </div>
          <div className="rounded-2xl bg-blue-50 p-4">
            <div className="text-xs font-semibold text-blue-700">간이과세자 부가세</div>
            <div className="mt-1 text-xl font-extrabold text-blue-900">
              {r.eligibleSimplified ? formatKRW(r.simplifiedVat) : "간이과세 제외"}
            </div>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-4">
            <div className="text-xs font-semibold text-emerald-700">절세 차이</div>
            <div className="mt-1 text-xl font-extrabold text-emerald-800">
              {r.eligibleSimplified ? `+${formatKRW(r.savings)}` : "-"}
            </div>
          </div>
        </div>
      </header>

      <AdSlot slotName={`biz-vat-${amount}`} />
      <VatCompareCalculator initialRevManwon={val} />
    </div>
  );
}
