export const CURRENT_YEAR = new Date(
  Date.now() + 9 * 60 * 60 * 1000
).getUTCFullYear();

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://biz.mpluskj.com"
).replace(/\/$/, "");

export const MIN_WAGE = 10_030;

export const WEEKLY_HOURS_PRESETS = [15, 20, 25, 30, 35, 40] as const;

export const REVENUE_PRESETS = [
  4000, 6000, 8000, 10000, 15000, 20000, 30000,
] as const;

export function calcWeeklyHolidayPay(hourlyWage: number, weeklyHours: number) {
  const baseWeekly = Math.round(hourlyWage * weeklyHours);
  const eligible = weeklyHours >= 15;
  const holidayHours = eligible ? Math.min(8, (weeklyHours / 40) * 8) : 0;
  const holidayPay = Math.round(hourlyWage * holidayHours);
  const totalWeekly = baseWeekly + holidayPay;
  const monthlyEstimate = Math.round(totalWeekly * 4.345);
  const employerInsurance = Math.round(monthlyEstimate * 0.095); // 사업주 4대보험 약 9.5%

  return {
    eligible,
    baseWeekly,
    holidayHours: Number(holidayHours.toFixed(1)),
    holidayPay,
    totalWeekly,
    monthlyEstimate,
    employerInsurance,
    totalEmployerCost: monthlyEstimate + employerInsurance,
  };
}

export function calcVatCompare(
  annualRevenueManwon: number,
  purchaseRatioPct = 50,
  valueAddedRatePct = 15 // 소매·음식점 15%, 서비스업 30%
) {
  const rev = annualRevenueManwon * 10_000;
  const purchase = Math.round(rev * (purchaseRatioPct / 100));

  // 일반과세자 부가세: (매출 - 매입) / 11
  const generalVat = Math.max(0, Math.round((rev - purchase) / 11));

  // 간이과세자 부가세: (매출 * 부가가치율 * 10%) - (매입세액 공제: 매입 * 0.5%)
  // 연 매출 4,800만 원 미만은 납부면제
  const simplifiedRaw = Math.max(
    0,
    Math.round(rev * (valueAddedRatePct / 100) * 0.1 - purchase * 0.005)
  );
  const isExempt = rev < 48_000_000;
  const simplifiedVat = isExempt ? 0 : simplifiedRaw;
  const eligibleSimplified = rev < 104_000_000;

  return {
    rev,
    purchase,
    generalVat,
    simplifiedVat,
    isExempt,
    eligibleSimplified,
    savings: Math.max(0, generalVat - simplifiedVat),
  };
}

export function calcSellerMargin(
  salePrice: number,
  costPrice: number,
  feePct: number,
  shippingCost: number,
  adCost = 0
) {
  const platformFee = Math.round(salePrice * (feePct / 100));
  const vatEstimate = Math.max(0, Math.round((salePrice - costPrice - platformFee) / 11));
  const netProfit = salePrice - costPrice - platformFee - shippingCost - adCost - vatEstimate;
  const marginPct = salePrice > 0 ? Number(((netProfit / salePrice) * 100).toFixed(1)) : 0;
  const breakEvenRoas =
    salePrice > 0 && salePrice - costPrice - platformFee - shippingCost > 0
      ? Math.round((salePrice / (salePrice - costPrice - platformFee - shippingCost)) * 100)
      : 0;
  return { platformFee, vatEstimate, netProfit, marginPct, breakEvenRoas };
}

export function formatKRW(amount: number): string {
  return `${Math.round(amount).toLocaleString("ko-KR")}원`;
}
