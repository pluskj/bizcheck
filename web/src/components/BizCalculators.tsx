"use client";

import { useMemo, useState } from "react";
import { Users, Receipt, ShoppingBag } from "lucide-react";
import {
  MIN_WAGE,
  CURRENT_YEAR,
  calcWeeklyHolidayPay,
  calcVatCompare,
  calcSellerMargin,
  formatKRW,
} from "@/lib/biz";

export function HolidayPayCalculator({ initialHours = 20 }: { initialHours?: number }) {
  const [wage, setWage] = useState(MIN_WAGE);
  const [hours, setHours] = useState(initialHours);

  const r = useMemo(() => calcWeeklyHolidayPay(wage, hours), [wage, hours]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
        <Users className="h-3.5 w-3.5" />
        {CURRENT_YEAR} 알바 주휴수당 · 사업주 인건비 계산기
      </span>
      <h2 className="mt-2 text-xl font-bold text-slate-900">주 근무시간별 주휴수당 · 월급 자동 계산</h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-600">시급 (원)</label>
          <input
            type="number"
            step={100}
            value={wage}
            onChange={(e) => setWage(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[10030, 11000, 12000, 15000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setWage(v)}
                className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-teal-50 hover:text-teal-700"
              >
                {v.toLocaleString()}원
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600">주 소정근로시간 (시간)</label>
          <input
            type="number"
            min={1}
            max={52}
            value={hours}
            onChange={(e) => setHours(Math.max(1, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[14, 15, 20, 30, 40].map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHours(h)}
                className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-teal-50 hover:text-teal-700"
              >
                주 {h}시간
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 rounded-2xl border border-teal-100 bg-teal-50/70 p-5 sm:grid-cols-4">
        <div>
          <div className="text-xs text-slate-500">주휴수당 ({r.holidayHours}시간)</div>
          <div className="mt-1 text-lg font-bold text-teal-800">{formatKRW(r.holidayPay)}</div>
          <div className="text-[11px] text-slate-500">{r.eligible ? "주 15시간 이상 대상" : "주 15시간 미만 미발생"}</div>
        </div>
        <div>
          <div className="text-xs text-slate-500">주급 합계</div>
          <div className="mt-1 text-lg font-bold text-slate-900">{formatKRW(r.totalWeekly)}</div>
        </div>
        <div>
          <div className="text-xs font-semibold text-teal-700">예상 월급 (4.345주)</div>
          <div className="mt-1 text-xl font-extrabold text-teal-900">{formatKRW(r.monthlyEstimate)}</div>
        </div>
        <div>
          <div className="text-xs text-slate-500">사장님 총 인건비 (4대보험 포함)</div>
          <div className="mt-1 text-lg font-bold text-slate-900">{formatKRW(r.totalEmployerCost)}</div>
        </div>
      </div>
    </section>
  );
}

export function VatCompareCalculator({ initialRevManwon = 8000 }: { initialRevManwon?: number }) {
  const [rev, setRev] = useState(initialRevManwon);
  const [purchaseRatio, setPurchaseRatio] = useState(50);
  const [vaRate, setVaRate] = useState(15);

  const r = useMemo(() => calcVatCompare(rev, purchaseRatio, vaRate), [rev, purchaseRatio, vaRate]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
        <Receipt className="h-3.5 w-3.5" />
        간이과세 vs 일반과세 부가가치세 비교기
      </span>
      <h2 className="mt-2 text-xl font-bold text-slate-900">연 매출별 부가세 절세액 즉시 비교</h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600">연 매출액 (만 원)</label>
          <input
            type="number"
            step={500}
            value={rev}
            onChange={(e) => setRev(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">세금계산서 매입 비율 ({purchaseRatio}%)</label>
          <input
            type="range"
            min={0}
            max={90}
            value={purchaseRatio}
            onChange={(e) => setPurchaseRatio(Number(e.target.value))}
            className="mt-3 w-full accent-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">업종별 부가가치율</label>
          <select
            value={vaRate}
            onChange={(e) => setVaRate(Number(e.target.value))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-bold"
          >
            <option value={15}>소매업 · 음식점업 (15%)</option>
            <option value={20}>제조·숙박·운수업 (20%)</option>
            <option value={30}>서비스업·건설·정보통신 (30%)</option>
            <option value={40}>부동산임대·전문서비스 (40%)</option>
          </select>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="text-xs text-slate-500">일반과세자 예상 부가세</div>
          <div className="mt-1 text-xl font-extrabold text-slate-900">{formatKRW(r.generalVat)}</div>
        </div>
        <div className="rounded-2xl bg-blue-50 p-4 border border-blue-100">
          <div className="text-xs font-semibold text-blue-700">
            간이과세자 예상 부가세 {r.isExempt ? "(4,800만 미만 면제)" : !r.eligibleSimplified ? "(1억400만 초과 일반전환)" : ""}
          </div>
          <div className="mt-1 text-xl font-extrabold text-blue-900">
            {r.eligibleSimplified ? formatKRW(r.simplifiedVat) : "간이과세 제외"}
          </div>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-4 border border-emerald-100">
          <div className="text-xs font-semibold text-emerald-700">간이과세 절세 효과</div>
          <div className="mt-1 text-xl font-extrabold text-emerald-800">
            {r.eligibleSimplified ? `+${formatKRW(r.savings)}` : "-"}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SellerMarginCalculator() {
  const [sale, setSale] = useState(29_900);
  const [cost, setCost] = useState(11_000);
  const [feePct, setFeePct] = useState(5.5);
  const [shipping, setShipping] = useState(3_000);
  const [adCost, setAdCost] = useState(2_000);

  const r = useMemo(
    () => calcSellerMargin(sale, cost, feePct, shipping, adCost),
    [sale, cost, feePct, shipping, adCost]
  );

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
        <ShoppingBag className="h-3.5 w-3.5" />
        스마트스토어 · 쿠팡 · 배달앱 실마진 계산기
      </span>
      <h2 className="mt-2 text-xl font-bold text-slate-900">수수료 · 부가세 · 광고비 제외 건당 순이익</h2>

      <div className="mt-5 grid gap-3 sm:grid-cols-5">
        <div>
          <label className="block text-xs font-semibold text-slate-600">판매가 (원)</label>
          <input type="number" step={500} value={sale} onChange={(e) => setSale(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">매입 원가 (원)</label>
          <input type="number" step={500} value={cost} onChange={(e) => setCost(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">플랫폼 수수료 (%)</label>
          <input type="number" step={0.5} value={feePct} onChange={(e) => setFeePct(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">배송·포장비 (원)</label>
          <input type="number" step={500} value={shipping} onChange={(e) => setShipping(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">건당 광고비 (원)</label>
          <input type="number" step={500} value={adCost} onChange={(e) => setAdCost(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold" />
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className={`rounded-2xl p-4 ${r.netProfit >= 0 ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
          <div className="text-xs font-semibold">건당 순이익 (마진율 {r.marginPct}%)</div>
          <div className="mt-1 text-2xl font-extrabold">{formatKRW(r.netProfit)}</div>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="text-xs text-slate-500">수수료 + 예상 부가세</div>
          <div className="mt-1 text-lg font-bold text-slate-900">{formatKRW(r.platformFee + r.vatEstimate)}</div>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="text-xs text-slate-500">손익분기 광고 효율 (ROAS)</div>
          <div className="mt-1 text-lg font-bold text-slate-900">{r.breakEvenRoas}% 이상</div>
        </div>
      </div>
    </section>
  );
}
