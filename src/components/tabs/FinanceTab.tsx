'use client';

import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Calendar,
  CalendarClock,
  Check,
  Download,
  Pencil,
  Plus,
  Receipt,
  Search,
  Trash2,
} from 'lucide-react';
import { ALL_CATEGORIES, CAT_COLORS, INTERNAL_CATEGORIES } from '@/lib/demo-data';
import { exportTransactionsCsv } from '@/lib/csv';
import { formatSignedTHB, formatTHB, formatThaiShortDate } from '@/lib/format';
import {
  buildPayCycleInfo,
  getActivePayCycleId,
  listAvailablePayCycles,
} from '@/lib/payday';
import type { FlowerSnapshot, RecurringBill, TransactionItem } from '@/types/flower';

interface FinanceTabProps {
  data: FlowerSnapshot;
  stealth: boolean;
  onAction: (
    action: string,
    payload?: Record<string, unknown>
  ) => Promise<{ ok: boolean; data?: Record<string, unknown> }>;
  onOpenQuickAdd: (initialMode?: 'tx' | 'task' | 'event') => void;
  onEditTx: (tx: TransactionItem) => void;
  onToast: (msg: string, tone?: 'default' | 'success' | 'error' | 'warn') => void;
}

export function FinanceTab({
  data,
  stealth,
  onAction,
  onOpenQuickAdd,
  onEditTx,
  onToast,
}: FinanceTabProps) {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [hideInternal, setHideInternal] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [showBudgetForm, setShowBudgetForm] = useState(false);
  const [budgetCat, setBudgetCat] = useState('อาหาร');
  const [budgetLimit, setBudgetLimit] = useState('');

  const allTxs = useMemo(() => data.transactions || [], [data.transactions]);
  const budgets = data.budgets;
  const bills = useMemo(() => data.recurringBills || [], [data.recurringBills]);
  const totalBills = useMemo(
    () => bills.reduce((sum, bill) => sum + (Number(bill.amount) || 0), 0),
    [bills]
  );
  const forecast = data.financeForecast;

  const activeCycleId = useMemo(
    () => getActivePayCycleId(data.payCycles, allTxs),
    [data.payCycles, allTxs]
  );
  const availableCycles = useMemo(
    () => listAvailablePayCycles(data.payCycles, allTxs),
    [data.payCycles, allTxs]
  );
  const [selectedCycleId, setSelectedCycleId] = useState<string>('current');

  const resolvedCycle = useMemo(() => {
    if (selectedCycleId === 'all') return null;
    const cid = selectedCycleId === 'current' ? activeCycleId : selectedCycleId;
    return buildPayCycleInfo(cid, data.payCycles, allTxs);
  }, [selectedCycleId, activeCycleId, data.payCycles, allTxs]);

  const cycleTxs = useMemo(() => {
    if (!resolvedCycle) return allTxs;
    return allTxs.filter((t) => {
      const d = String(t.date || '').slice(0, 10);
      return d >= resolvedCycle.startDate && d <= resolvedCycle.endDate;
    });
  }, [allTxs, resolvedCycle]);

  const filteredTxs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cycleTxs
      .filter((t) => {
        if (hideInternal && INTERNAL_CATEGORIES.has(t.category)) return false;
        if (selectedCat !== 'all' && t.category !== selectedCat) return false;
        if (q) {
          const hay = `${t.item} ${t.category} ${t.note || ''} ${t.payment || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .slice()
      .reverse();
  }, [cycleTxs, hideInternal, selectedCat, search]);

  const { totalIncome, totalExpense, categoryStats, dailyData } = useMemo(() => {
    let inc = 0;
    let exp = 0;
    const catMap = new Map<string, number>();
    const dayMap = new Map<string, { date: string; expense: number; income: number }>();

    for (const t of filteredTxs) {
      const amt = Number(t.amount) || 0;
      const isIncome = t.type === 'รายรับ';
      if (isIncome) inc += amt;
      else {
        exp += amt;
        catMap.set(t.category, (catMap.get(t.category) || 0) + amt);
      }
      const dKey = String(t.date || '').slice(0, 10);
      if (dKey) {
        const cur = dayMap.get(dKey) || { date: formatThaiShortDate(dKey), expense: 0, income: 0 };
        if (isIncome) cur.income += amt;
        else cur.expense += amt;
        dayMap.set(dKey, cur);
      }
    }

    const cats = Array.from(catMap.entries())
      .map(([name, value]) => ({
        name,
        value,
        color: CAT_COLORS[name] || '#64748b',
      }))
      .sort((a, b) => b.value - a.value);

    const days = Array.from(dayMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-14)
      .map(([, v]) => v);

    return { totalIncome: inc, totalExpense: exp, categoryStats: cats, dailyData: days };
  }, [filteredTxs]);

  async function handlePayBill(bill: RecurringBill) {
    setBusyId(bill.bill_id);
    const res = await onAction('recurring_pay', { bill_id: bill.bill_id, name: bill.name });
    setBusyId(null);
    if (res.ok) onToast(`บันทึกจ่ายบิล "${bill.name}" (${formatTHB(bill.amount)}) แล้ว`, 'success');
  }

  async function handleDeleteTx(tx: TransactionItem) {
    if (!tx.row_number) return;
    setBusyId(`tx_${tx.row_number}`);
    const res = await onAction('tx_delete', { row_number: tx.row_number });
    setBusyId(null);
    if (res.ok) onToast(`ลบรายการ "${tx.item}" แล้ว`, 'default');
  }

  async function handleUpsertBudget(e: React.FormEvent) {
    e.preventDefault();
    const limit = Number(budgetLimit);
    if (!limit || limit <= 0) return;
    setBusyId('budget_save');
    const res = await onAction('budget_upsert', { category: budgetCat, monthly_limit: limit });
    setBusyId(null);
    if (res.ok) {
      setShowBudgetForm(false);
      setBudgetLimit('');
      onToast(`อัปเดตงบหมวด "${budgetCat}" เป็น ${formatTHB(limit)} แล้ว`, 'success');
    }
  }

  return (
    <div className="space-y-5">
      {/* Thai Civil Servant Payday-Cycle Selector Strip */}
      <section className="bento-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
            style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-bold">
              {resolvedCycle
                ? `วงรอบเงินเดือนข้าราชการ · ${resolvedCycle.label}`
                : 'แสดงรายการทั้งหมดทุกช่วงเวลา'}
            </p>
            <p className="font-mono-num text-xs" style={{ color: 'var(--ink-muted)' }}>
              {resolvedCycle
                ? `${resolvedCycle.rangeLabel} · วันที่ ${resolvedCycle.dayOfCycle}/${resolvedCycle.daysInCycle} ของรอบ (เงินเดือนออกถัดไป ${formatThaiShortDate(resolvedCycle.nextPayday)})`
                : `รวมทั้งหมด ${allTxs.length} รายการ`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedCycleId}
            onChange={(e) => setSelectedCycleId(e.target.value)}
            aria-label="เลือกวงรอบเงินเดือน"
            className="bento-input px-3 py-2 text-xs font-semibold"
          >
            <option value="current">
              รอบปัจจุบัน ({availableCycles.find((c) => c.cycleId === activeCycleId)?.label || activeCycleId})
            </option>
            {availableCycles
              .filter((c) => c.cycleId !== activeCycleId)
              .map((c) => (
                <option key={c.cycleId} value={c.cycleId}>
                  {c.label} ({c.rangeLabel})
                </option>
              ))}
            <option value="all">ทุกช่วงเวลา (ทั้งหมด)</option>
          </select>
        </div>
      </section>

      {/* Top KPI Row */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="bento-card p-5">
          <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            ยอดเงินในบัญชีประมาณการ
          </p>
          <p className="font-mono-num mt-1.5 text-xl font-bold sm:text-2xl">
            {formatTHB(data.estimatedBankBalance ?? 0, stealth)}
          </p>
          <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            {resolvedCycle ? resolvedCycle.rangeLabel : 'ยอดรวมบัญชี TTB'}
          </p>
        </div>

        <div className="bento-card p-5">
          <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            รายรับ ({resolvedCycle ? resolvedCycle.label : 'ทั้งหมด'})
          </p>
          <p className="font-mono-num mt-1.5 text-xl font-bold sm:text-2xl" style={{ color: 'var(--positive)' }}>
            {formatTHB(totalIncome, stealth)}
          </p>
          <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            สุทธิ {formatSignedTHB(totalIncome - totalExpense, stealth)}
          </p>
        </div>

        <div className="bento-card p-5">
          <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            รายจ่าย ({resolvedCycle ? resolvedCycle.label : 'ทั้งหมด'})
          </p>
          <p className="font-mono-num mt-1.5 text-xl font-bold sm:text-2xl" style={{ color: 'var(--negative)' }}>
            {formatTHB(totalExpense, stealth)}
          </p>
          <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            {filteredTxs.length} รายการในรอบนี้
          </p>
        </div>

        <div className="bento-card p-5">
          <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            งบใช้ได้ต่อวัน (Safe Spend)
          </p>
          <p className="font-mono-num mt-1.5 text-xl font-bold sm:text-2xl" style={{ color: 'var(--accent)' }}>
            {formatTHB(forecast?.safe_daily_spend ?? 0, stealth)}
          </p>
          <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            Burn Rate {formatTHB(forecast?.daily_burn_rate ?? 0, stealth)}/วัน
          </p>
        </div>
      </section>

      {/* Charts Row: Category Donut + Daily Spend Bar */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="bento-card p-5 lg:col-span-5">
          <h2 className="mb-3 text-sm font-semibold">สัดส่วนรายจ่ายตามหมวดหมู่</h2>
          {categoryStats.length === 0 ? (
            <div className="flex h-52 items-center justify-center text-xs" style={{ color: 'var(--ink-muted)' }}>
              ไม่มีข้อมูลรายจ่ายในช่วงนี้
            </div>
          ) : (
            <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryStats}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={48}
                      outerRadius={76}
                      paddingAngle={2}
                      stroke="none"
                    >
                      {categoryStats.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val: number) => formatTHB(val, stealth)}
                      contentStyle={{
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border-strong)',
                        borderRadius: '12px',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 text-xs">
                {categoryStats.slice(0, 6).map((c) => {
                  const pct = totalExpense > 0 ? Math.round((c.value / totalExpense) * 100) : 0;
                  return (
                    <div key={c.name} className="flex items-center justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: c.color }} />
                        <span className="truncate">{c.name}</span>
                      </span>
                      <span className="font-mono-num shrink-0 font-semibold">
                        {formatTHB(c.value, stealth)} <span style={{ color: 'var(--ink-muted)' }}>({pct}%)</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="bento-card p-5 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold">กระแสเงินสดรายวัน (14 วันล่าสุด)</h2>
            <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              {forecast?.cycle_label || 'รอบบัญชีปัจจุบัน'}
            </span>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData} margin={{ top: 8, right: 4, left: -18, bottom: 0 }}>
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(val: number) => formatTHB(val, stealth)}
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="expense" name="รายจ่าย" fill="var(--negative)" radius={[6, 6, 0, 0]} maxBarSize={26} />
                <Bar dataKey="income" name="รายรับ" fill="var(--positive)" radius={[6, 6, 0, 0]} maxBarSize={26} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Budgets & Recurring Bills */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Budgets */}
        <div className="bento-card p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">งบประมาณรายรอบ (Cycle Burn-Rate)</h2>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                ใช้แล้ว {formatTHB(budgets?.total_spent ?? 0, stealth)} / {formatTHB(budgets?.total_limit ?? 0, stealth)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowBudgetForm((v) => !v)}
              className="bento-pill px-3 py-1.5 text-xs font-medium"
            >
              {showBudgetForm ? 'ปิด' : 'ตั้งงบ'}
            </button>
          </div>

          {showBudgetForm && (
            <form onSubmit={handleUpsertBudget} className="mb-4 flex flex-wrap gap-2 rounded-xl p-3" style={{ background: 'var(--surface-muted)' }}>
              <select
                value={budgetCat}
                onChange={(e) => setBudgetCat(e.target.value)}
                className="bento-input px-3 py-1.5 text-xs"
              >
                {ALL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                type="number"
                value={budgetLimit}
                onChange={(e) => setBudgetLimit(e.target.value)}
                placeholder="วงเงิน (บาท)"
                className="bento-input w-32 px-3 py-1.5 text-xs"
              />
              <button
                type="submit"
                disabled={busyId === 'budget_save'}
                className="rounded-xl px-3.5 py-1.5 text-xs font-semibold"
                style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                บันทึก
              </button>
            </form>
          )}

          <div className="space-y-3">
            {(budgets?.items || []).map((b) => {
              const pct = Math.min(100, Math.round(b.pct || 0));
              const isOver = (b.pct || 0) >= 100;
              const isWarn = (b.pct || 0) >= 80 && !isOver;
              return (
                <div key={b.category} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">{b.category}</span>
                    <span className="font-mono-num">
                      <span className="font-semibold">{formatTHB(b.spent, stealth)}</span>
                      <span style={{ color: 'var(--ink-muted)' }}> / {formatTHB(b.monthly_limit, stealth)}</span>
                      <span
                        className="ml-2 rounded px-1.5 py-0.5 text-[10px] font-semibold"
                        style={{
                          background: isOver
                            ? 'var(--negative-soft)'
                            : isWarn
                              ? 'var(--warning-soft)'
                              : 'var(--positive-soft)',
                          color: isOver
                            ? 'var(--negative)'
                            : isWarn
                              ? 'var(--warning)'
                              : 'var(--positive)',
                        }}
                      >
                        {Math.round(b.pct || 0)}%
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: 'var(--surface-muted)' }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        background: isOver ? 'var(--negative)' : isWarn ? 'var(--warning)' : 'var(--accent)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recurring Bills */}
        <div className="bento-card p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <h2 className="text-sm font-semibold">
                บิลประจำ ({bills.length})
                {bills.length > 0 && (
                  <span
                    className="font-mono-num ml-1.5 font-medium"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    (รวม {formatTHB(totalBills, stealth)})
                  </span>
                )}
              </h2>
            </div>
          </div>

          <div className="space-y-2.5">
            {bills.length === 0 ? (
              <p className="py-6 text-center text-xs" style={{ color: 'var(--ink-muted)' }}>
                ยังไม่มีรายการบิลประจำ
              </p>
            ) : (
              bills.map((bill) => (
                <div
                  key={bill.bill_id}
                  className="flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5"
                  style={{ background: 'var(--surface-muted)' }}
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold">{bill.name}</p>
                    <p className="font-mono-num text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      วันที่ {bill.due_day} · {bill.category} · {formatTHB(bill.amount, stealth)}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={busyId === bill.bill_id}
                    onClick={() => handlePayBill(bill)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition hover:opacity-85 disabled:opacity-40"
                    style={{ background: 'var(--positive-soft)', color: 'var(--positive)' }}
                  >
                    <Check className="h-3 w-3" />
                    จ่ายแล้ว
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Transactions Table */}
      <section className="bento-card p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Receipt className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <h2 className="text-sm font-semibold">รายการธุรกรรม ({filteredTxs.length})</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5" style={{ color: 'var(--ink-muted)' }} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ค้นหารายการ..."
                className="bento-input w-44 py-1.5 pl-8 pr-3 text-xs"
              />
            </div>

            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              aria-label="กรองหมวดหมู่"
              className="bento-input px-2.5 py-1.5 text-xs"
            >
              <option value="all">ทุกหมวดหมู่</option>
              {ALL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setHideInternal((v) => !v)}
              className="bento-pill px-3 py-1.5 text-xs font-medium"
              style={{ color: hideInternal ? 'var(--accent)' : 'var(--ink-muted)' }}
            >
              {hideInternal ? 'ซ่อนโอนภายใน' : 'แสดงทั้งหมด'}
            </button>

            <button
              type="button"
              onClick={() => exportTransactionsCsv(filteredTxs)}
              className="bento-pill inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium"
            >
              <Download className="h-3.5 w-3.5" />
              CSV
            </button>

            <button
              type="button"
              onClick={() => onOpenQuickAdd('tx')}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold"
              style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              <Plus className="h-3.5 w-3.5" />
              จดรายการ
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--ink-muted)' }}>
                <th className="py-2.5 pr-3 font-medium">วันที่</th>
                <th className="py-2.5 pr-3 font-medium">รายการ</th>
                <th className="py-2.5 pr-3 font-medium">หมวดหมู่</th>
                <th className="hidden py-2.5 pr-3 font-medium sm:table-cell">ช่องทาง</th>
                <th className="py-2.5 text-right font-medium">จำนวนเงิน</th>
                <th className="py-2.5 pl-3 text-right font-medium">จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {filteredTxs.slice(0, 60).map((tx, idx) => {
                const isInc = tx.type === 'รายรับ';
                return (
                  <tr
                    key={`${tx.row_number ?? idx}_${tx.date}_${tx.item}`}
                    className="transition hover:opacity-90"
                    style={{ borderBottom: '1px solid var(--border)' }}
                  >
                    <td className="font-mono-num whitespace-nowrap py-3 pr-3" style={{ color: 'var(--ink-muted)' }}>
                      {formatThaiShortDate(tx.date)}
                    </td>
                    <td className="py-3 pr-3 font-medium">
                      <p className="max-w-[220px] truncate">{tx.item}</p>
                      {tx.note && (
                        <p className="max-w-[220px] truncate text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                          {tx.note}
                        </p>
                      )}
                    </td>
                    <td className="whitespace-nowrap py-3 pr-3">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                        style={{ background: 'var(--surface-muted)' }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: CAT_COLORS[tx.category] || '#64748b' }}
                        />
                        {tx.category}
                      </span>
                    </td>
                    <td className="hidden whitespace-nowrap py-3 pr-3 sm:table-cell" style={{ color: 'var(--ink-muted)' }}>
                      {tx.payment || tx.payment_method || '-'}
                    </td>
                    <td
                      className="font-mono-num whitespace-nowrap py-3 text-right font-semibold"
                      style={{ color: isInc ? 'var(--positive)' : 'var(--ink)' }}
                    >
                      {isInc ? '+' : '-'}
                      {formatTHB(tx.amount, stealth)}
                    </td>
                    <td className="whitespace-nowrap py-3 pl-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onEditTx(tx)}
                          aria-label="แก้ไขรายการ"
                          className="rounded-lg p-1.5 transition hover:opacity-75"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        {tx.row_number && (
                          <button
                            type="button"
                            disabled={busyId === `tx_${tx.row_number}`}
                            onClick={() => handleDeleteTx(tx)}
                            aria-label="ลบรายการ"
                            className="rounded-lg p-1.5 transition hover:opacity-75"
                            style={{ color: 'var(--negative)' }}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
