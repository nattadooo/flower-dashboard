'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bot,
  Brain,
  Calendar as CalendarIcon,
  CheckCircle2,
  Circle,
  Clock,
  CloudUpload,
  Plus,
  Sparkles,
  Trash2,
  Wallet,
} from 'lucide-react';
import { evaluateBotLiveHealth } from '@/lib/bot-status';
import { buildDoctorDailyBrief, normalizeHealthSummary, resolveLatestHealthMetrics } from '@/lib/health';
import { buildPayCycleInfo, getActivePayCycleId } from '@/lib/payday';
import {
  formatCurrencyAmount,
  formatSignedBotPnl,
  formatTHB,
  formatTimeShort,
} from '@/lib/format';
import type { FlowerSnapshot, TabId, TaskItem } from '@/types/flower';

interface OverviewTabProps {
  data: FlowerSnapshot;
  stealth: boolean;
  realtimeState: 'connecting' | 'live' | 'standby';
  onNavigateTab: (tab: TabId) => void;
  onAction: (
    action: string,
    payload?: Record<string, unknown>
  ) => Promise<{ ok: boolean; data?: Record<string, unknown> }>;
  onOpenQuickAdd: (initialMode?: 'tx' | 'task' | 'event') => void;
  onOpenAskFlower: (preset?: string) => void;
  onToast: (msg: string, tone?: 'default' | 'success' | 'error' | 'warn') => void;
}

export function OverviewTab({
  data,
  stealth,
  realtimeState,
  onNavigateTab,
  onAction,
  onOpenQuickAdd,
  onOpenAskFlower,
  onToast,
}: OverviewTabProps) {
  const [newMemoryText, setNewMemoryText] = useState('');
  const [newMemoryCat, setNewMemoryCat] = useState('general');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [backingUp, setBackingUp] = useState(false);
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
    const id = setInterval(() => setNowMs(Date.now()), 15_000);
    return () => clearInterval(id);
  }, []);

  const budgets = data.budgets;
  const health = data.healthSummary;
  const healthLogs = useMemo(() => data.lifeLogs || [], [data.lifeLogs]);
  const normHealth = useMemo(() => normalizeHealthSummary(health, healthLogs), [health, healthLogs]);
  const latestMetrics = useMemo(() => resolveLatestHealthMetrics(healthLogs, health), [healthLogs, health]);
  const doctorBrief = useMemo(() => buildDoctorDailyBrief(health, healthLogs), [health, healthLogs]);
  const bot = data.botStatus;
  const botHealth = useMemo(
    () =>
      evaluateBotLiveHealth(
        bot,
        data.syncHealth,
        nowMs ?? Date.parse('2026-12-31T09:45:00+07:00'),
        Boolean(data.demo) || nowMs === null
      ),
    [bot, data.syncHealth, nowMs, data.demo]
  );
  const activeCycle = useMemo(() => {
    const cid = getActivePayCycleId(data.payCycles, data.transactions);
    return buildPayCycleInfo(cid, data.payCycles, data.transactions);
  }, [data.payCycles, data.transactions]);
  const tasks = data.tasks || [];
  const openTasks = tasks.filter((t) => String(t.status).toLowerCase() !== 'done');
  const calendarToday = data.calendarToday || [];
  const schedules = data.schedules || [];
  const memories = data.userMemories || [];
  const alerts = data.crossDomainAlerts || [];
  const quota = data.linePushQuota || { used: 0, limit: 200 };
  const budgetPct =
    budgets && budgets.total_limit > 0
      ? Math.min(100, Math.round((budgets.total_spent / budgets.total_limit) * 100))
      : 0;

  async function handleToggleTask(task: TaskItem) {
    setBusyId(task.task_id);
    const nextStatus = String(task.status).toLowerCase() === 'done' ? 'Open' : 'Done';
    const res = await onAction('task_toggle', { task_id: task.task_id, status: nextStatus });
    setBusyId(null);
    if (res.ok) {
      onToast(nextStatus === 'Done' ? `ทำเสร็จแล้ว: ${task.title}` : `เปิดงานอีกครั้ง: ${task.title}`, 'success');
    }
  }

  async function handleDeleteTask(task: TaskItem) {
    setBusyId(task.task_id);
    const res = await onAction('task_delete', { task_id: task.task_id });
    setBusyId(null);
    if (res.ok) onToast(`ลบงาน "${task.title}" แล้ว`, 'default');
  }

  async function handleToggleSchedule(scheduleId: string, enabled: boolean) {
    setBusyId(scheduleId);
    const res = await onAction('schedule_toggle', { schedule_id: scheduleId, enabled: !enabled });
    setBusyId(null);
    if (res.ok) onToast(!enabled ? 'เปิดตารางรายงานแล้ว' : 'ปิดตารางรายงานชั่วคราวแล้ว', 'success');
  }

  async function handleAddMemory(e: React.FormEvent) {
    e.preventDefault();
    const fact = newMemoryText.trim();
    if (fact.length < 4) return;
    setBusyId('mem_add');
    const res = await onAction('memory_add', { category: newMemoryCat, fact });
    setBusyId(null);
    if (res.ok) {
      setNewMemoryText('');
      onToast('บันทึกความจำให้ Flower แล้ว', 'success');
    }
  }

  async function handleDeleteMemory(memoryId: string) {
    setBusyId(memoryId);
    const res = await onAction('memory_delete', { memory_id: memoryId });
    setBusyId(null);
    if (res.ok) onToast('ลบความจำเรียบร้อย', 'default');
  }

  async function handleBackupNow() {
    setBackingUp(true);
    const res = await onAction('backup_now', {});
    setBackingUp(false);
    if (res.ok) onToast('สำรองข้อมูลลง Google Drive สำเร็จ', 'success');
  }

  const botDailyPositive = (bot?.daily_pnl ?? 0) >= 0;

  return (
    <div className="space-y-5">
      {/* Cross-Domain Early-Risk Radar */}
      {alerts.length > 0 && (
        <section className="bento-card flex flex-col gap-2.5 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div
              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
              style={{ background: 'var(--warning-soft)', color: 'var(--warning)' }}
            >
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--warning)' }}>
                Cross-Domain Early-Risk Radar
              </p>
              <div className="space-y-0.5 text-sm">
                {alerts.map((a, idx) => (
                  <p key={`${a.code}_${idx}`} style={{ color: 'var(--ink)' }}>
                    {a.message}
                  </p>
                ))}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenAskFlower('ช่วยสรุปภาพรวมความเสี่ยงวันนี้และสิ่งที่ควรโฟกัส')}
            className="bento-pill inline-flex shrink-0 items-center gap-1.5 self-start px-3.5 py-2 text-xs font-semibold transition hover:opacity-80 sm:self-center"
            style={{ color: 'var(--accent)' }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            ให้ Flower วิเคราะห์
          </button>
        </section>
      )}

      {/* 4 Hero Bento KPI Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Finance KPI */}
        <button
          type="button"
          onClick={() => onNavigateTab('finance')}
          className="bento-card bento-card-interactive group flex flex-col justify-between p-5 text-left"
        >
          <div className="flex items-center justify-between">
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <Wallet className="h-4 w-4" />
            </span>
            <ArrowUpRight className="h-4 w-4 opacity-40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </div>
          <div className="mt-4">
            <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              ยอดเงินประมาณการ · {activeCycle.label}
            </p>
            <p className="font-mono-num mt-1 text-2xl font-bold tracking-tight">
              {formatTHB(data.estimatedBankBalance ?? 0, stealth)}
            </p>
          </div>
          <div className="mt-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span style={{ color: 'var(--ink-muted)' }}>ใช้งบไปแล้ว</span>
              <span className="font-mono-num font-semibold">
                {formatTHB(budgets?.total_spent ?? 0, stealth)} ({budgetPct}%)
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ background: 'var(--surface-muted)' }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${budgetPct}%`,
                  background: budgetPct >= 90 ? 'var(--negative)' : budgetPct >= 75 ? 'var(--warning)' : 'var(--accent)',
                }}
              />
            </div>
          </div>
        </button>

        {/* Health KPI */}
        <button
          type="button"
          onClick={() => onNavigateTab('health')}
          className="bento-card bento-card-interactive group flex flex-col justify-between p-5 text-left"
        >
          <div className="flex items-center justify-between">
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
              style={{ background: 'var(--positive-soft)', color: 'var(--positive)' }}
            >
              <Activity className="h-4 w-4" />
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{
                background:
                  normHealth.anomalyLevel === 'ALERT'
                    ? 'var(--negative-soft)'
                    : normHealth.anomalyLevel === 'WATCH'
                      ? 'var(--warning-soft)'
                      : 'var(--positive-soft)',
                color:
                  normHealth.anomalyLevel === 'ALERT'
                    ? 'var(--negative)'
                    : normHealth.anomalyLevel === 'WATCH'
                      ? 'var(--warning)'
                      : 'var(--positive)',
              }}
            >
              {normHealth.anomalyLevel}
            </span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              Garmin Readiness Score
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <p className="font-mono-num text-2xl font-bold tracking-tight">
                {doctorBrief.score ?? '--'}
                <span className="text-sm font-normal" style={{ color: 'var(--ink-muted)' }}>
                  /100
                </span>
              </p>
              <span className="truncate text-xs font-medium" style={{ color: 'var(--positive)' }}>
                {doctorBrief.statusLabel}
              </span>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
            <div>
              <p style={{ color: 'var(--ink-muted)' }}>นอน</p>
              <p className="font-mono-num font-semibold">
                {latestMetrics.sleepHours !== null ? `${latestMetrics.sleepHours.toFixed(1)}h` : '--'}
              </p>
            </div>
            <div>
              <p style={{ color: 'var(--ink-muted)' }}>HRV</p>
              <p className="font-mono-num font-semibold">
                {latestMetrics.hrvMs !== null ? `${Math.round(latestMetrics.hrvMs)} ms` : '--'}
              </p>
            </div>
            <div>
              <p style={{ color: 'var(--ink-muted)' }}>BB</p>
              <p className="font-mono-num font-semibold">
                {latestMetrics.bodyBattery !== null ? Math.round(latestMetrics.bodyBattery) : '--'}
              </p>
            </div>
          </div>
        </button>

        {/* Auto-Bot Live KPI */}
        <button
          type="button"
          onClick={() => onNavigateTab('autobot')}
          className="bento-card bento-card-interactive group flex flex-col justify-between p-5 text-left"
        >
          <div className="flex items-center justify-between">
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
              style={{
                background:
                  botHealth.power === 'OFFLINE' ? 'var(--negative-soft)' : 'var(--warning-soft)',
                color: botHealth.power === 'OFFLINE' ? 'var(--negative)' : 'var(--warning)',
              }}
            >
              <Bot className="h-4 w-4" />
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
              style={{
                background:
                  botHealth.power === 'OFFLINE'
                    ? 'var(--negative-soft)'
                    : botHealth.power === 'PAUSED'
                      ? 'var(--warning-soft)'
                      : 'var(--positive-soft)',
                color:
                  botHealth.power === 'OFFLINE'
                    ? 'var(--negative)'
                    : botHealth.power === 'PAUSED'
                      ? 'var(--warning)'
                      : 'var(--positive)',
              }}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  botHealth.power === 'OFFLINE'
                    ? 'bg-rose-500'
                    : botHealth.power === 'PAUSED'
                      ? 'bg-amber-400'
                      : 'animate-pulse bg-emerald-500'
                }`}
              />
              {botHealth.shortLabel}
              {realtimeState === 'live' && botHealth.isOnline ? ' · สด' : ''}
            </span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              Auto-Bot Equity ({bot?.account_type || 'REAL'})
            </p>
            <p className="font-mono-num mt-1 text-2xl font-bold tracking-tight">
              {formatCurrencyAmount(bot?.equity ?? 0, bot?.currency || 'USC', stealth)}
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs">
            <span
              className="font-mono-num font-semibold"
              style={{ color: botDailyPositive ? 'var(--positive)' : 'var(--negative)' }}
            >
              {formatSignedBotPnl(bot?.daily_pnl ?? 0, bot?.currency || 'USC', stealth)} (
              {(bot?.daily_pnl_pct ?? 0) >= 0 ? '+' : ''}
              {(bot?.daily_pnl_pct ?? 0).toFixed(2)}%)
            </span>
            <span style={{ color: 'var(--ink-muted)' }}>
              เปิด {bot?.open_positions_count ?? 0}/{bot?.max_open_positions ?? 3} ไม้
            </span>
          </div>
        </button>

        {/* Today Agenda & Tasks KPI */}
        <div className="bento-card flex flex-col justify-between p-5">
          <div className="flex items-center justify-between">
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
              style={{ background: 'var(--surface-muted)', color: 'var(--ink)' }}
            >
              <CalendarIcon className="h-4 w-4" />
            </span>
            <button
              type="button"
              onClick={() => onOpenQuickAdd('task')}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition hover:opacity-80"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มเร็ว
            </button>
          </div>
          <div className="mt-4">
            <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              โฟกัสวันนี้
            </p>
            <p className="font-mono-num mt-1 text-2xl font-bold tracking-tight">
              {calendarToday.length} นัด · {openTasks.length} งาน
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs" style={{ color: 'var(--ink-muted)' }}>
            <span>LINE Push เดือนนี้</span>
            <span className="font-mono-num font-semibold" style={{ color: 'var(--ink)' }}>
              {quota.used}/{quota.limit}
            </span>
          </div>
        </div>
      </section>

      {/* Main Bento Workspace Grid: Calendar + Tasks */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Today Calendar */}
        <div className="bento-card p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">ตารางนัดหมายวันนี้</h2>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                งาน (แดง · เตือนล่วงหน้า 1 วัน) · ส่วนตัว (เขียว · 1 ชม.)
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuickAdd('event')}
              className="bento-pill px-3 py-1.5 text-xs font-medium transition hover:opacity-80"
            >
              + นัดหมาย
            </button>
          </div>

          {calendarToday.length === 0 ? (
            <div className="rounded-xl p-6 text-center text-xs" style={{ background: 'var(--surface-muted)', color: 'var(--ink-muted)' }}>
              วันนี้ไม่มีนัดหมายใน Google Calendar
            </div>
          ) : (
            <div className="space-y-2.5">
              {calendarToday.map((ev) => {
                const isWork = String(ev.category).toLowerCase() === 'work' || ev.color === 'RED';
                return (
                  <div
                    key={ev.id}
                    className="flex items-start gap-3 rounded-xl p-3"
                    style={{ background: 'var(--surface-muted)' }}
                  >
                    <span
                      className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: isWork ? 'var(--negative)' : 'var(--positive)' }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{ev.title}</p>
                      <div className="mt-0.5 flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
                        <Clock className="h-3 w-3" />
                        <span className="font-mono-num">
                          {ev.allDay
                            ? 'ทั้งวัน'
                            : `${formatTimeShort(ev.start)}${ev.end ? ` – ${formatTimeShort(ev.end)}` : ''}`}
                        </span>
                        <span>·</span>
                        <span>{isWork ? 'งาน' : 'ส่วนตัว'}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Personal Tasks */}
        <div className="bento-card p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">งานค้าง & สิ่งที่ต้องทำ ({openTasks.length})</h2>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                แตะวงกลมเพื่อสลับสถานะ (ซิงก์ตรงเข้า Google Sheets)
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuickAdd('task')}
              className="bento-pill px-3 py-1.5 text-xs font-medium transition hover:opacity-80"
            >
              + งานใหม่
            </button>
          </div>

          {tasks.length === 0 ? (
            <div className="rounded-xl p-6 text-center text-xs" style={{ background: 'var(--surface-muted)', color: 'var(--ink-muted)' }}>
              ไม่มีรายการงานค้าง
            </div>
          ) : (
            <div className="space-y-2">
              {tasks.slice(0, 8).map((task) => {
                const done = String(task.status).toLowerCase() === 'done';
                const isHigh = String(task.priority).toLowerCase() === 'high';
                return (
                  <div
                    key={task.task_id}
                    className="group flex items-center gap-3 rounded-xl px-3.5 py-2.5 transition"
                    style={{ background: 'var(--surface-muted)' }}
                  >
                    <button
                      type="button"
                      disabled={busyId === task.task_id}
                      onClick={() => handleToggleTask(task)}
                      aria-label={`สลับสถานะงาน ${task.title}`}
                      className="shrink-0 transition hover:scale-105"
                      style={{ color: done ? 'var(--positive)' : 'var(--ink-muted)' }}
                    >
                      {done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className={`truncate text-sm font-medium ${done ? 'line-through opacity-50' : ''}`}>
                        {task.title}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {task.due_date && (
                          <span className="font-mono-num">
                            {task.due_date}
                            {task.due_time ? ` ${task.due_time}` : ''}
                          </span>
                        )}
                        {isHigh && !done && (
                          <span
                            className="rounded px-1.5 py-0.5 font-semibold"
                            style={{ background: 'var(--negative-soft)', color: 'var(--negative)' }}
                          >
                            High
                          </span>
                        )}
                        {task.category && <span>#{task.category}</span>}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={busyId === task.task_id}
                      onClick={() => handleDeleteTask(task)}
                      aria-label="ลบงาน"
                      className="rounded-lg p-1.5 opacity-0 transition hover:opacity-100 group-hover:opacity-70"
                      style={{ color: 'var(--negative)' }}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Bento Row: UserMemory + Schedules & Sync Health */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Long-Term UserMemory */}
        <div className="bento-card p-5 lg:col-span-6">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <h2 className="text-sm font-semibold">ความจำระยะยาวของ Flower ({memories.length})</h2>
            </div>
          </div>

          <form onSubmit={handleAddMemory} className="mb-3 flex gap-2">
            <select
              value={newMemoryCat}
              onChange={(e) => setNewMemoryCat(e.target.value)}
              aria-label="หมวดความจำ"
              className="bento-input px-2.5 py-2 text-xs font-medium"
            >
              <option value="general">ทั่วไป</option>
              <option value="finance">การเงิน</option>
              <option value="health">สุขภาพ</option>
              <option value="goal">เป้าหมาย</option>
              <option value="routine">กิจวัตร</option>
            </select>
            <input
              type="text"
              value={newMemoryText}
              onChange={(e) => setNewMemoryText(e.target.value)}
              placeholder="เพิ่มสิ่งที่อยากให้ Flower จำไว้..."
              className="bento-input min-w-0 flex-1 px-3 py-2 text-xs"
            />
            <button
              type="submit"
              disabled={busyId === 'mem_add' || newMemoryText.trim().length < 4}
              className="rounded-xl px-3.5 py-2 text-xs font-semibold transition disabled:opacity-40"
              style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              บันทึก
            </button>
          </form>

          <div className="max-h-52 space-y-2 overflow-y-auto pr-1">
            {memories.length === 0 ? (
              <p className="py-4 text-center text-xs" style={{ color: 'var(--ink-muted)' }}>
                ยังไม่มีความจำที่บันทึกไว้
              </p>
            ) : (
              memories.map((m) => (
                <div
                  key={m.memory_id}
                  className="group flex items-start justify-between gap-2 rounded-xl px-3 py-2 text-xs"
                  style={{ background: 'var(--surface-muted)' }}
                >
                  <div className="min-w-0 flex-1">
                    <span
                      className="mr-1.5 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase"
                      style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      {m.category}
                    </span>
                    <span>{m.fact}</span>
                  </div>
                  <button
                    type="button"
                    disabled={busyId === m.memory_id}
                    onClick={() => handleDeleteMemory(m.memory_id)}
                    className="shrink-0 opacity-50 transition hover:opacity-100"
                    style={{ color: 'var(--negative)' }}
                    aria-label="ลบความจำ"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Schedules & System Sync Health */}
        <div className="bento-card flex flex-col justify-between p-5 lg:col-span-6">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">ตารางรายงานอัตโนมัติ & สุขภาพระบบ</h2>
              <button
                type="button"
                disabled={backingUp}
                onClick={handleBackupNow}
                className="bento-pill inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition hover:opacity-80 disabled:opacity-40"
              >
                <CloudUpload className="h-3.5 w-3.5" />
                {backingUp ? 'กำลังสำรอง...' : 'Backup Drive'}
              </button>
            </div>

            <div className="space-y-2">
              {schedules.map((sch) => (
                <div
                  key={sch.schedule_id}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs"
                  style={{ background: 'var(--surface-muted)' }}
                >
                  <div>
                    <p className="font-medium">{sch.name}</p>
                    <p className="font-mono-num mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {sch.frequency} · {sch.day || '*'} · {sch.time_hhmm} น.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={busyId === sch.schedule_id}
                    onClick={() => handleToggleSchedule(sch.schedule_id, sch.enabled)}
                    className="rounded-full px-3 py-1 text-[11px] font-semibold transition"
                    style={{
                      background: sch.enabled ? 'var(--positive-soft)' : 'var(--canvas-subtle)',
                      color: sch.enabled ? 'var(--positive)' : 'var(--ink-muted)',
                    }}
                  >
                    {sch.enabled ? 'เปิดใช้งาน' : 'ปิดอยู่'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl p-3 text-[11px] sm:grid-cols-4"
            style={{ background: 'var(--surface-muted)' }}
          >
            <div>
              <p style={{ color: 'var(--ink-muted)' }}>Garmin Sync</p>
              <p className="font-mono-num mt-0.5 truncate font-semibold">
                {data.syncHealth?.garmin_last_sync?.slice(5, 16) || '-'}
              </p>
            </div>
            <div>
              <p style={{ color: 'var(--ink-muted)' }}>Auto-Bot Pulse</p>
              <p className="font-mono-num mt-0.5 truncate font-semibold">
                {data.syncHealth?.bot_last_heartbeat?.slice(5, 16) || bot?.updated_at?.slice(5, 16) || '-'}
              </p>
            </div>
            <div>
              <p style={{ color: 'var(--ink-muted)' }}>Gemini Model</p>
              <p className="font-mono-num mt-0.5 truncate font-semibold">
                {data.syncHealth?.gemini_last_model || 'gemini-3.5-flash-lite'}
              </p>
            </div>
            <div>
              <p style={{ color: 'var(--ink-muted)' }}>Drive Backup</p>
              <p className="font-mono-num mt-0.5 truncate font-semibold">
                {data.syncHealth?.last_backup_at?.slice(5, 16) || '-'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
