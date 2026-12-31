import { formatThaiShortDate, getTodayBangkokIso } from '@/lib/format';
import type { PayCyclesSnapshot, TransactionItem } from '@/types/flower';

// Official Thai CGD (กรมบัญชีกลาง) Civil Servant Paydays fallback (2025–2027)
const OFFICIAL_CGD_PAYDAYS: Record<string, string> = {
  '2025-01': '2025-01-28',
  '2025-02': '2025-02-25',
  '2025-03': '2025-03-26',
  '2025-04': '2025-04-25',
  '2025-05': '2025-05-27',
  '2025-06': '2025-06-25',
  '2025-07': '2025-07-24',
  '2025-08': '2025-08-26',
  '2025-09': '2025-09-25',
  '2025-10': '2025-10-28',
  '2025-11': '2025-11-25',
  '2025-12': '2025-12-25',
  '2026-01': '2026-01-27',
  '2026-02': '2026-02-24',
  '2026-03': '2026-03-26',
  '2026-04': '2026-04-27',
  '2026-05': '2026-05-26',
  '2026-06': '2026-06-25',
  '2026-07': '2026-07-24',
  '2026-08': '2026-08-26',
  '2026-09': '2026-09-25',
  '2026-10': '2026-10-27',
  '2026-11': '2026-11-25',
  '2026-12': '2026-12-25',
  '2027-01': '2027-01-26',
  '2027-02': '2027-02-24',
  '2027-03': '2027-03-26',
  '2027-04': '2027-04-27',
  '2027-05': '2027-05-26',
  '2027-06': '2027-06-25',
  '2027-07': '2027-07-26',
  '2027-08': '2027-08-26',
  '2027-09': '2027-09-27',
  '2027-10': '2027-10-26',
  '2027-11': '2027-11-25',
  '2027-12': '2027-12-27',
};

const THAI_MONTHS_SHORT = [
  'ม.ค.',
  'ก.พ.',
  'มี.ค.',
  'เม.ย.',
  'พ.ค.',
  'มิ.ย.',
  'ก.ค.',
  'ส.ค.',
  'ก.ย.',
  'ต.ค.',
  'พ.ย.',
  'ธ.ค.',
];

export interface ResolvedPayCycle {
  cycleId: string; // YYYY-MM
  label: string; // e.g. "รอบ ม.ค. 70"
  rangeLabel: string; // e.g. "25 ธ.ค. – 25 ม.ค."
  startDate: string; // YYYY-MM-DD inclusive
  endDate: string; // YYYY-MM-DD inclusive
  nextPayday: string; // YYYY-MM-DD
  daysInCycle: number;
  dayOfCycle: number;
  source: string;
}

export function shiftYearMonth(ym: string, delta: number): string {
  const m = String(ym || '').match(/^(\d{4})-(\d{2})$/);
  if (!m) return ym;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1 + delta, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

export function addDaysYmd(ymd: string, deltaDays: number): string {
  const m = String(ymd || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return ymd;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + deltaDays));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

function diffDaysYmd(startYmd: string, endYmd: string): number {
  const a = Date.parse(`${startYmd}T00:00:00Z`);
  const b = Date.parse(`${endYmd}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return 30;
  return Math.round((b - a) / 86400000);
}

// Fallback: 3rd last working day of calendar month (Thai civil servant rule)
function fallbackThirdLastWorkday(ym: string): string {
  const m = ym.match(/^(\d{4})-(\d{2})$/);
  if (!m) return `${ym}-25`;
  const year = Number(m[1]);
  const monthIdx = Number(m[2]) - 1;
  const d = new Date(Date.UTC(year, monthIdx + 1, 0)); // last day of month
  let workdays = 0;
  while (workdays < 3) {
    const dow = d.getUTCDay();
    if (dow !== 0 && dow !== 6) {
      workdays++;
      if (workdays === 3) break;
    }
    d.setUTCDate(d.getUTCDate() - 1);
  }
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

export function formatThaiCycleLabel(ym: string): string {
  const m = String(ym || '').match(/^(\d{4})-(\d{2})$/);
  if (!m) return ym;
  const beShort = String(Number(m[1]) + 543).slice(-2);
  const mon = THAI_MONTHS_SHORT[Number(m[2]) - 1] || m[2];
  return `รอบ ${mon} ${beShort}`;
}

export function resolvePaydayForMonth(
  ym: string,
  payCycles?: PayCyclesSnapshot | null,
  allTxs?: TransactionItem[]
): { payday: string; source: string } {
  const overrides = payCycles?.manualOverrides || {};
  if (overrides[ym]) {
    return { payday: overrides[ym], source: 'manual' };
  }

  const serverPaydays = payCycles?.paydays || {};
  if (serverPaydays[ym]?.payday) {
    return {
      payday: String(serverPaydays[ym].payday).slice(0, 10),
      source: serverPaydays[ym].source || 'official_cgd',
    };
  }

  // Detect actual civil servant salary inflow in the 2nd half of the month
  if (Array.isArray(allTxs)) {
    const salaryTx = allTxs
      .filter((t) => {
        const d = String(t.date || '').slice(0, 10);
        if (!d.startsWith(`${ym}-`)) return false;
        const day = Number(d.slice(8, 10));
        if (day < 15) return false;
        return t.type === 'รายรับ' && (t.category === 'เงินเดือน' || /เงินเดือน/.test(t.item || ''));
      })
      .sort((a, b) => Number(b.amount) - Number(a.amount))[0];
    if (salaryTx) {
      return { payday: String(salaryTx.date).slice(0, 10), source: 'detected' };
    }
  }

  if (OFFICIAL_CGD_PAYDAYS[ym]) {
    return { payday: OFFICIAL_CGD_PAYDAYS[ym], source: 'official_cgd' };
  }

  return { payday: fallbackThirdLastWorkday(ym), source: 'fallback' };
}

export function buildPayCycleInfo(
  cycleId: string,
  payCycles?: PayCyclesSnapshot | null,
  allTxs?: TransactionItem[],
  todayIso: string = getTodayBangkokIso()
): ResolvedPayCycle {
  // If backend already gave us exact currentCycle for this cycleId, prefer its dates
  const cc = payCycles?.currentCycle;
  if (cc && cc.cycle_id === cycleId && cc.start_date && cc.end_date) {
    const daysInCycle =
      Number(cc.days_in_cycle) || Math.max(1, diffDaysYmd(cc.start_date, cc.end_date) + 1);
    const dayOfCycle =
      Number(cc.day_of_cycle) ||
      Math.max(0, Math.min(daysInCycle, diffDaysYmd(cc.start_date, todayIso) + 1));
    return {
      cycleId,
      label: formatThaiCycleLabel(cycleId),
      rangeLabel: `${formatThaiShortDate(cc.start_date)} – ${formatThaiShortDate(cc.end_date)}`,
      startDate: cc.start_date,
      endDate: cc.end_date,
      nextPayday: cc.next_payday || addDaysYmd(cc.end_date, 1),
      daysInCycle,
      dayOfCycle,
      source: cc.source || 'server',
    };
  }

  const prevYm = shiftYearMonth(cycleId, -1);
  const startRes = resolvePaydayForMonth(prevYm, payCycles, allTxs);
  const endRes = resolvePaydayForMonth(cycleId, payCycles, allTxs);
  const startDate = startRes.payday;
  const nextPayday = endRes.payday;
  const endDate = addDaysYmd(nextPayday, -1);
  const daysInCycle = Math.max(1, diffDaysYmd(startDate, endDate) + 1);
  const dayOfCycle =
    todayIso < startDate
      ? 0
      : todayIso > endDate
        ? daysInCycle
        : diffDaysYmd(startDate, todayIso) + 1;

  return {
    cycleId,
    label: formatThaiCycleLabel(cycleId),
    rangeLabel: `${formatThaiShortDate(startDate)} – ${formatThaiShortDate(endDate)}`,
    startDate,
    endDate,
    nextPayday,
    daysInCycle,
    dayOfCycle,
    source: startRes.source,
  };
}

export function getActivePayCycleId(
  payCycles?: PayCyclesSnapshot | null,
  allTxs?: TransactionItem[],
  todayIso: string = getTodayBangkokIso()
): string {
  if (payCycles?.currentCycleId && /^\d{4}-\d{2}$/.test(payCycles.currentCycleId)) {
    return payCycles.currentCycleId;
  }
  if (payCycles?.currentCycle?.cycle_id && /^\d{4}-\d{2}$/.test(payCycles.currentCycle.cycle_id)) {
    return payCycles.currentCycle.cycle_id;
  }
  if (payCycles?.active_month && /^\d{4}-\d{2}$/.test(payCycles.active_month)) {
    return payCycles.active_month;
  }
  const calYm = todayIso.slice(0, 7);
  const thisMonthPayday = resolvePaydayForMonth(calYm, payCycles, allTxs).payday;
  return todayIso >= thisMonthPayday ? shiftYearMonth(calYm, 1) : calYm;
}

export function listAvailablePayCycles(
  payCycles?: PayCyclesSnapshot | null,
  allTxs: TransactionItem[] = []
): ResolvedPayCycle[] {
  const activeId = getActivePayCycleId(payCycles, allTxs);
  const idSet = new Set<string>([activeId, shiftYearMonth(activeId, -1)]);

  for (const tx of allTxs) {
    const d = String(tx.date || '').slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) continue;
    const calYm = d.slice(0, 7);
    const pd = resolvePaydayForMonth(calYm, payCycles, allTxs).payday;
    const cid = d >= pd ? shiftYearMonth(calYm, 1) : calYm;
    idSet.add(cid);
  }

  return Array.from(idSet)
    .sort((a, b) => b.localeCompare(a))
    .slice(0, 12)
    .map((cid) => buildPayCycleInfo(cid, payCycles, allTxs));
}
