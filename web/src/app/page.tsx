import Link from "next/link";
import { WEEKLY_HOURS_PRESETS, REVENUE_PRESETS, CURRENT_YEAR } from "@/lib/biz";
import {
  HolidayPayCalculator,
  VatCompareCalculator,
  SellerMarginCalculator,
} from "@/components/BizCalculators";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12 space-y-12">
      <section className="text-center space-y-4">
        <h1 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
          {CURRENT_YEAR} 주휴수당 · 부가세 · 셀러 마진,
          <br />
          <span className="text-teal-600">사장님 필수 계산기 한곳에서 끝</span>
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-slate-600 sm:text-base">
          소상공인·1인사업자·온라인 셀러를 위한 알바 주휴수당, 간이/일반과세 부가세 비교,
          플랫폼 수수료 반영 순이익 계산기를 무료로 바로 사용하세요.
        </p>
      </section>

      <HolidayPayCalculator />
      <AdSlot slotName="biz-home-mid1" />
      <VatCompareCalculator />
      <SellerMarginCalculator />
      <AdSlot slotName="biz-home-mid2" />

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-bold text-slate-900">주 근무시간별 주휴수당 · 월급표</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {WEEKLY_HOURS_PRESETS.map((h) => (
              <Link
                key={h}
                href={`/wage/${h}/`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700"
              >
                주 {h}시간 주휴수당
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-bold text-slate-900">연 매출별 간이·일반 부가세 비교</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {REVENUE_PRESETS.map((v) => (
              <Link
                key={v}
                href={`/vat/${v}/`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                연매출 {v >= 10000 ? `${v / 10000}억` : `${v.toLocaleString()}만`} 부가세
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
