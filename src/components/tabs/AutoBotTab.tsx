'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  Bot,
  Clock,
  Layers,
  Power,
  Radio,
  Shield,
  TrendingUp,
} from 'lucide-react';
import { evaluateBotLiveHealth } from '@/lib/bot-status';
import {
  formatCurrencyAmount,
  formatSignedBotPnl,
  formatThaiShortDate,
} from '@/lib/format';
import type { FlowerSnapshot } from '@/types/flower';

interface AutoBotTabProps {
  data: FlowerSnapshot;
  stealth: boolean;
  realtimeState: 'connecting' | 'live' | 'standby';
  lastRealtimeAt: string | null;
}

export function AutoBotTab({
  data,
  stealth,
  realtimeState,
  lastRealtimeAt,
}: AutoBotTabProps) {
  const [nowMs, setNowMs] = useState<number | null>(null);
  useEffect(() => {
    setNowMs(Date.now());
    const id = setInterval(() => setNowMs(Date.now()), 10_000);
    return () => clearInterval(id);
  }, []);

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
  const currency = bot?.currency || 'USC';
  const equityHistory = useMemo(
    () =>
      (data.botEquityHistory || []).map((pt) => ({
        date: formatThaiShortDate(pt.date),
        equity: Number(pt.equity) || 0,
        balance: Number(pt.balance) || 0,
        pnl: Number(pt.daily_pnl) || 0,
      })),
    [data.botEquityHistory]
  );

  const openPositions = bot?.open_positions || [];
  const rules = bot?.structural_desk?.rules || [];
  const snapshots = bot?.symbol_snapshots || [];
  const scorecardEntries = Object.entries(bot?.strategy_scorecard || {});
  const decisions = data.botDecisions || [];
  const backtest = data.backtestReport;

  const isDailyPos = (bot?.daily_pnl ?? 0) >= 0;
  const isFloatPos = (bot?.floating_pnl ?? 0) >= 0;

  return (
    <div className="space-y-5">
      {/* Live Realtime Telemetry & Bot Power Status Banner */}
      <section className="bento-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3 sm:items-center">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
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
            <Power className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold">
                Quant Auto-Trader · {bot?.mode || 'REAL'} ({currency})
              </h2>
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
                {botHealth.badgeText}
              </span>
              <span
                className="bento-pill inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium"
                style={{ color: realtimeState === 'live' ? 'var(--positive)' : 'var(--ink-muted)' }}
              >
                <Radio className={`h-3 w-3 ${realtimeState === 'live' ? 'animate-pulse' : ''}`} />
                {realtimeState === 'live'
                  ? `Realtime${lastRealtimeAt ? ` · ${lastRealtimeAt}` : ''}`
                  : 'Sync Standby'}
              </span>
            </div>
            <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {botHealth.detailText}
              {bot?.last_message ? ` — ${bot.last_message}` : ''}
            </p>
          </div>
        </div>
        <div className="font-mono-num shrink-0 text-xs" style={{ color: 'var(--ink-muted)' }}>
          Slippage เฉลี่ย:{' '}
          <strong style={{ color: 'var(--ink)' }}>
            ${(bot?.execution_slippage_avg_usd ?? 0).toFixed(3)}
          </strong>
        </div>
      </section>

      {/* Account KPI Bento Grid */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="bento-card p-4">
          <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            Balance
          </p>
          <p className="font-mono-num mt-1.5 text-xl font-bold">
            {formatCurrencyAmount(bot?.balance ?? 0, currency, stealth)}
          </p>
          <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            {bot?.account_type || 'REAL'} · {bot?.state || 'RUNNING'}
          </p>
        </div>

        <div className="bento-card p-4">
          <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            Live Equity
          </p>
          <p className="font-mono-num mt-1.5 text-xl font-bold">
            {formatCurrencyAmount(bot?.equity ?? 0, currency, stealth)}
          </p>
          <p
            className="font-mono-num mt-1 text-[11px] font-semibold"
            style={{ color: isFloatPos ? 'var(--positive)' : 'var(--negative)' }}
          >
            Floating {formatSignedBotPnl(bot?.floating_pnl ?? 0, currency, stealth)}
          </p>
        </div>

        <div className="bento-card p-4">
          <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            Daily P&amp;L
          </p>
          <p
            className="font-mono-num mt-1.5 text-xl font-bold"
            style={{ color: isDailyPos ? 'var(--positive)' : 'var(--negative)' }}
          >
            {formatSignedBotPnl(bot?.daily_pnl ?? 0, currency, stealth)}
          </p>
          <p className="font-mono-num mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            {(bot?.daily_pnl_pct ?? 0) >= 0 ? '+' : ''}
            {(bot?.daily_pnl_pct ?? 0).toFixed(2)}% (Max DD {bot?.max_daily_loss_pct ?? 6}%)
          </p>
        </div>

        <div className="bento-card p-4">
          <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            Open Positions
          </p>
          <p className="font-mono-num mt-1.5 text-xl font-bold">
            {bot?.open_positions_count ?? openPositions.length}{' '}
            <span className="text-sm font-normal" style={{ color: 'var(--ink-muted)' }}>
              / {bot?.max_open_positions ?? 3}
            </span>
          </p>
          <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            วันนี้ {bot?.trades_today ?? 0} ไม้ · แพ้ติด {bot?.consecutive_losses ?? 0}
          </p>
        </div>
      </section>

      {/* Equity Curve + Open Positions */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="bento-card p-5 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" style={{ color: 'var(--positive)' }} />
              <h3 className="text-sm font-semibold">Account Equity Curve ({currency})</h3>
            </div>
            <span className="font-mono-num text-xs" style={{ color: 'var(--ink-muted)' }}>
              {equityHistory.length} จุดข้อมูล
            </span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={equityHistory} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                <YAxis domain={['auto', 'auto']} tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(val: number) => formatCurrencyAmount(val, currency, stealth)}
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="equity" name="Equity" stroke="var(--accent)" strokeWidth={2.2} fill="url(#eqGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bento-card p-5 lg:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4" style={{ color: 'var(--warning)' }} />
              <h3 className="text-sm font-semibold">ไม้ที่ถืออยู่ ({openPositions.length})</h3>
            </div>
          </div>

          {openPositions.length === 0 ? (
            <div className="flex h-48 items-center justify-center rounded-xl text-xs" style={{ background: 'var(--surface-muted)', color: 'var(--ink-muted)' }}>
              ไม่มีออเดอร์เปิดอยู่ขณะนี้
            </div>
          ) : (
            <div className="space-y-2.5">
              {openPositions.map((pos) => {
                const posWin = (pos.floating_pnl || 0) >= 0;
                const isBuy = String(pos.side).toLowerCase() === 'buy';
                return (
                  <div
                    key={String(pos.ticket)}
                    className="rounded-xl p-3.5"
                    style={{ background: 'var(--surface-muted)' }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-num text-sm font-bold">{pos.symbol}</span>
                        <span
                          className="rounded px-1.5 py-0.5 text-[10px] font-bold uppercase"
                          style={{
                            background: isBuy ? 'var(--positive-soft)' : 'var(--negative-soft)',
                            color: isBuy ? 'var(--positive)' : 'var(--negative)',
                          }}
                        >
                          {pos.side} {pos.lot}
                        </span>
                      </div>
                      <span
                        className="font-mono-num text-sm font-bold"
                        style={{ color: posWin ? 'var(--positive)' : 'var(--negative)' }}
                      >
                        {formatSignedBotPnl(pos.floating_pnl, currency, stealth)}
                      </span>
                    </div>
                    <div className="font-mono-num mt-2 flex items-center justify-between text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      <span>Entry {pos.entry}</span>
                      <span>SL {pos.sl || '-'}</span>
                      <span>{pos.r_multiple !== undefined ? `${pos.r_multiple >= 0 ? '+' : ''}${pos.r_multiple.toFixed(2)}R` : `#${pos.ticket}`}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Structural Desk Schedule + Symbol Snapshots */}
      {(rules.length > 0 || snapshots.length > 0) && (
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="bento-card p-5 lg:col-span-7">
            <div className="mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <h3 className="text-sm font-semibold">4-Sleeve Structural Desk Schedule</h3>
            </div>
            <div className="space-y-2">
              {rules.map((r) => {
                const statusColors: Record<string, { bg: string; fg: string }> = {
                  OPEN: { bg: 'var(--positive-soft)', fg: 'var(--positive)' },
                  DONE: { bg: 'var(--accent-soft)', fg: 'var(--accent)' },
                  WAITING: { bg: 'var(--warning-soft)', fg: 'var(--warning)' },
                  OFF_DAY: { bg: 'var(--canvas-subtle)', fg: 'var(--ink-muted)' },
                };
                const badge = statusColors[String(r.status || 'OFF_DAY')] || statusColors.OFF_DAY;
                return (
                  <div
                    key={r.rule_id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs"
                    style={{ background: 'var(--surface-muted)' }}
                  >
                    <div>
                      <span className="font-mono-num font-bold">{r.symbol}</span>
                      <span className="mx-1.5" style={{ color: 'var(--ink-muted)' }}>·</span>
                      <span className="font-medium">{r.rule_id}</span>
                      <p className="font-mono-num mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {r.window_th} · {r.side} · PF {r.rolling_pf?.toFixed(2) ?? '-'}
                      </p>
                    </div>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                      style={{ background: badge.bg, color: badge.fg }}
                    >
                      {r.status || 'OFF'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bento-card p-5 lg:col-span-5">
            <div className="mb-3 flex items-center gap-2">
              <Bot className="h-4 w-4" style={{ color: 'var(--warning)' }} />
              <h3 className="text-sm font-semibold">Live Symbol Snapshots</h3>
            </div>
            <div className="space-y-2.5">
              {snapshots.map((s) => (
                <div
                  key={s.symbol}
                  className="rounded-xl p-3"
                  style={{ background: 'var(--surface-muted)' }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-sm font-bold">{s.symbol}</span>
                    <span className="font-mono-num text-sm font-semibold">
                      {s.price.toFixed(s.digits ?? 2)}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    <span>Spread {s.spread_label || '-'} · {s.strategy || '-'}</span>
                    <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                      {s.signal || 'WAIT'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Strategy Scorecard + Backtest Monte Carlo / Walk-Forward */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="bento-card p-5 lg:col-span-7">
          <div className="mb-3 flex items-center gap-2">
            <Activity className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <h3 className="text-sm font-semibold">Live Strategy Scorecard</h3>
          </div>
          {scorecardEntries.length === 0 ? (
            <p className="py-4 text-xs" style={{ color: 'var(--ink-muted)' }}>
              ยังไม่มีข้อมูล Strategy Scorecard
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--ink-muted)' }}>
                    <th className="py-2 pr-3">Strategy</th>
                    <th className="py-2 pr-3 text-right">Trades</th>
                    <th className="py-2 pr-3 text-right">Win Rate</th>
                    <th className="py-2 pr-3 text-right">PF</th>
                    <th className="py-2 text-right">P&amp;L</th>
                  </tr>
                </thead>
                <tbody>
                  {scorecardEntries.map(([name, sc]) => (
                    <tr key={name} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td className="font-mono-num py-2.5 pr-3 font-medium">{name}</td>
                      <td className="font-mono-num py-2.5 pr-3 text-right">{sc.trades ?? 0}</td>
                      <td className="font-mono-num py-2.5 pr-3 text-right">{(sc.win_rate_pct ?? 0).toFixed(1)}%</td>
                      <td className="font-mono-num py-2.5 pr-3 text-right font-semibold">{(sc.profit_factor ?? 0).toFixed(2)}</td>
                      <td
                        className="font-mono-num py-2.5 text-right font-semibold"
                        style={{ color: (sc.total_pnl ?? 0) >= 0 ? 'var(--positive)' : 'var(--negative)' }}
                      >
                        {formatSignedBotPnl(sc.total_pnl ?? 0, currency, stealth)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="bento-card p-5 lg:col-span-5">
          <div className="mb-3 flex items-center gap-2">
            <Shield className="h-4 w-4" style={{ color: 'var(--positive)' }} />
            <h3 className="text-sm font-semibold">Backtest &amp; Monte Carlo Validation</h3>
          </div>
          {!backtest ? (
            <p className="py-4 text-xs" style={{ color: 'var(--ink-muted)' }}>
              ยังไม่มีรายงาน Backtest
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl p-3" style={{ background: 'var(--surface-muted)' }}>
                <p style={{ color: 'var(--ink-muted)' }}>Profit Factor</p>
                <p className="font-mono-num mt-1 text-lg font-bold" style={{ color: 'var(--positive)' }}>
                  {backtest.profit_factor?.toFixed(2) ?? '-'}
                </p>
              </div>
              <div className="rounded-xl p-3" style={{ background: 'var(--surface-muted)' }}>
                <p style={{ color: 'var(--ink-muted)' }}>Win Rate</p>
                <p className="font-mono-num mt-1 text-lg font-bold">
                  {backtest.win_rate?.toFixed(1) ?? '-'}%
                </p>
              </div>
              <div className="rounded-xl p-3" style={{ background: 'var(--surface-muted)' }}>
                <p style={{ color: 'var(--ink-muted)' }}>Monte Carlo P95 DD</p>
                <p className="font-mono-num mt-1 text-lg font-bold" style={{ color: 'var(--warning)' }}>
                  {backtest.monte_carlo?.p95_dd_pct?.toFixed(1) ?? backtest.max_drawdown_pct?.toFixed(1) ?? '-'}%
                </p>
              </div>
              <div className="rounded-xl p-3" style={{ background: 'var(--surface-muted)' }}>
                <p style={{ color: 'var(--ink-muted)' }}>Walk-Forward Pass</p>
                <p className="font-mono-num mt-1 text-lg font-bold" style={{ color: 'var(--accent)' }}>
                  {backtest.rolling_walk_forward?.pass_rate_pct?.toFixed(1) ?? '-'}%
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Recent Bot Decisions */}
      <section className="bento-card p-5">
        <h3 className="mb-3 text-sm font-semibold">บันทึกการตัดสินใจล่าสุด ({decisions.length})</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--ink-muted)' }}>
                <th className="py-2 pr-3">เวลา</th>
                <th className="py-2 pr-3">คู่เงิน</th>
                <th className="py-2 pr-3">กลยุทธ์</th>
                <th className="py-2 pr-3">Action</th>
                <th className="py-2">เหตุผล</th>
              </tr>
            </thead>
            <tbody>
              {decisions.slice(0, 15).map((d, idx) => (
                <tr key={`${d.timestamp}_${d.symbol}_${idx}`} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td className="font-mono-num whitespace-nowrap py-2.5 pr-3" style={{ color: 'var(--ink-muted)' }}>
                    {d.timestamp}
                  </td>
                  <td className="font-mono-num whitespace-nowrap py-2.5 pr-3 font-semibold">{d.symbol}</td>
                  <td className="font-mono-num whitespace-nowrap py-2.5 pr-3">{d.strategy}</td>
                  <td className="whitespace-nowrap py-2.5 pr-3">
                    <span className="bento-pill px-2 py-0.5 text-[10px] font-semibold">{d.action}</span>
                  </td>
                  <td className="max-w-[280px] truncate py-2.5" style={{ color: 'var(--ink-muted)' }}>
                    {d.reason || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
