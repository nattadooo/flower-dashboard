'use client';

import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  BatteryCharging,
  Footprints,
  HeartPulse,
  Moon,
  Stethoscope,
} from 'lucide-react';
import { formatThaiShortDate } from '@/lib/format';
import {
  buildDoctorDailyBrief,
  formatMetricDateHint,
  normalizeHealthSummary,
  resolveLatestHealthMetrics,
} from '@/lib/health';
import type { FlowerSnapshot } from '@/types/flower';

interface HealthTabProps {
  data: FlowerSnapshot;
}

export function HealthTab({ data }: HealthTabProps) {
  const logs = useMemo(() => (data.lifeLogs || []).slice(-30), [data.lifeLogs]);
  const hs = data.healthSummary;

  const norm = useMemo(() => normalizeHealthSummary(hs, logs), [hs, logs]);
  const metrics = useMemo(() => resolveLatestHealthMetrics(logs, hs), [logs, hs]);
  const doctor = useMemo(() => buildDoctorDailyBrief(hs, logs), [hs, logs]);

  const chartData = useMemo(
    () =>
      logs.slice(-14).map((l) => ({
        date: formatThaiShortDate(l.date),
        sleep: l.sleep_hours ? Number(l.sleep_hours) : null,
        bb: l.body_battery ? Number(l.body_battery) : null,
        hrv: l.hrv_ms ? Number(l.hrv_ms) : null,
        rhr: l.resting_hr ? Number(l.resting_hr) : null,
      })),
    [logs]
  );

  const tonePalette = {
    excellent: { bg: 'var(--positive-soft)', fg: 'var(--positive)', bar: '#10b981' },
    good: { bg: 'var(--positive-soft)', fg: 'var(--positive)', bar: '#22c55e' },
    moderate: { bg: 'var(--warning-soft)', fg: 'var(--warning)', bar: '#f59e0b' },
    tired: { bg: 'var(--warning-soft)', fg: 'var(--warning)', bar: '#f97316' },
    alert: { bg: 'var(--negative-soft)', fg: 'var(--negative)', bar: '#f43f5e' },
    waiting: { bg: 'var(--surface-muted)', fg: 'var(--ink-muted)', bar: '#64748b' },
  }[doctor.tone];

  const sleepHint = formatMetricDateHint(metrics.sleepDate, metrics.latestDate);
  const hrvHint = formatMetricDateHint(metrics.hrvDate, metrics.latestDate);
  const stepsHint = formatMetricDateHint(metrics.stepsDate, metrics.latestDate);

  return (
    <div className="space-y-5">
      {/* Top Hero Card: Personal Doctor Daily Consultation (Human, Jargon-Free Thai) */}
      <section
        className="bento-card overflow-hidden p-5 sm:p-6"
        style={{ borderLeft: `4px solid ${tonePalette.bar}` }}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl"
                style={{ background: tonePalette.bg, color: tonePalette.fg }}
              >
                <Stethoscope className="h-4 w-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                คำแนะนำจากคุณหมอประจำตัววันนี้
              </span>
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                style={{ background: tonePalette.bg, color: tonePalette.fg }}
              >
                {doctor.statusLabel}
              </span>
            </div>

            <h2 className="text-lg font-bold leading-snug tracking-tight sm:text-xl">
              {doctor.headline}
            </h2>

            <p className="max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {doctor.advice}
            </p>

            {doctor.gentleActions.length > 0 && (
              <div
                className="space-y-1.5 rounded-xl p-3.5 text-xs leading-relaxed"
                style={{ background: 'var(--surface-muted)', color: 'var(--ink-secondary)' }}
              >
                <p className="font-semibold" style={{ color: 'var(--ink)' }}>
                  สิ่งที่หมออยากฝากดูแลวันนี้
                </p>
                <ul className="space-y-1">
                  {doctor.gentleActions.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: tonePalette.bar }}
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Clean Visual Readiness Spectrum Gauge */}
          <div
            className="flex shrink-0 flex-col items-center justify-center rounded-2xl px-6 py-4 sm:min-w-[164px]"
            style={{ background: 'var(--surface-muted)' }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              ความพร้อมร่างกาย
            </span>
            <span className="font-mono-num mt-1 text-4xl font-bold" style={{ color: tonePalette.fg }}>
              {doctor.score !== null ? `${doctor.score}%` : '--'}
            </span>
            <div className="relative mt-2.5 h-2 w-28 overflow-hidden rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-500">
              {doctor.colorScore !== null && (
                <span
                  className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
                  style={{
                    left: `${Math.max(6, Math.min(94, doctor.colorScore))}%`,
                    background: tonePalette.bar,
                  }}
                />
              )}
            </div>
            <span className="mt-2 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              {norm.avgSleepHours !== null
                ? `นอนเฉลี่ย 7 วัน ${norm.avgSleepHours.toFixed(1)} ชม.`
                : 'ซิงก์ Garmin อัตโนมัติ'}
            </span>
          </div>
        </div>
      </section>

      {/* 4 Core Biometric KPIs (Smart Fallback to Latest Valid Value) */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="bento-card p-4">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--ink-muted)' }}>
            <span>การนอนล่าสุด</span>
            <Moon className="h-4 w-4" style={{ color: 'var(--accent)' }} />
          </div>
          <p className="font-mono-num mt-2 text-2xl font-bold">
            {metrics.sleepHours !== null ? metrics.sleepHours.toFixed(1) : '--'}{' '}
            <span className="text-xs font-normal">ชม.</span>
          </p>
          <p className="mt-1 truncate text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            Score {metrics.sleepScore ?? '-'} · Deep {metrics.deepMin ?? '-'}m{sleepHint}
          </p>
        </div>

        <div className="bento-card p-4">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--ink-muted)' }}>
            <span>HRV / ชีพจรพัก</span>
            <HeartPulse className="h-4 w-4" style={{ color: 'var(--negative)' }} />
          </div>
          <p className="font-mono-num mt-2 text-2xl font-bold">
            {metrics.hrvMs !== null ? Math.round(metrics.hrvMs) : '--'}{' '}
            <span className="text-xs font-normal">ms</span>
          </p>
          <p className="mt-1 truncate text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            RHR {metrics.restingHr !== null ? Math.round(metrics.restingHr) : '-'} bpm
            {metrics.hrvStatus ? ` · ${metrics.hrvStatus}` : ''}
            {hrvHint}
          </p>
        </div>

        <div className="bento-card p-4">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--ink-muted)' }}>
            <span>Body Battery</span>
            <BatteryCharging className="h-4 w-4" style={{ color: 'var(--positive)' }} />
          </div>
          <p className="font-mono-num mt-2 text-2xl font-bold">
            {metrics.bodyBattery !== null ? Math.round(metrics.bodyBattery) : '--'}
          </p>
          <p className="mt-1 truncate text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            ต่ำสุด {metrics.bbLowest !== null ? Math.round(metrics.bbLowest) : '-'} · Stress{' '}
            {metrics.stressAvg !== null ? Math.round(metrics.stressAvg) : '-'}
          </p>
        </div>

        <div className="bento-card p-4">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--ink-muted)' }}>
            <span>ก้าวเดิน &amp; ออกกำลัง</span>
            <Footprints className="h-4 w-4" style={{ color: 'var(--warning)' }} />
          </div>
          <p className="font-mono-num mt-2 text-2xl font-bold">
            {metrics.steps !== null ? Math.round(metrics.steps).toLocaleString('th-TH') : '--'}
          </p>
          <p className="mt-1 truncate text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            {metrics.exercise || `Intensity ${metrics.intensityMin ?? 0} นาที`}
            {stepsHint}
          </p>
        </div>
      </section>

      {/* Biometric Charts */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="bento-card p-5">
          <h3 className="mb-3 text-sm font-semibold">Body Battery (14 วันล่าสุด)</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="bbGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Area
                  connectNulls
                  type="monotone"
                  dataKey="bb"
                  name="Body Battery"
                  stroke="#059669"
                  strokeWidth={2}
                  fill="url(#bbGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bento-card p-5">
          <h3 className="mb-3 text-sm font-semibold">แนวโน้ม HRV (ms) vs Resting HR (bpm)</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Line connectNulls type="monotone" dataKey="hrv" name="HRV (ms)" stroke="var(--accent)" strokeWidth={2.2} dot={{ r: 3 }} />
                <Line connectNulls type="monotone" dataKey="rhr" name="Resting HR" stroke="var(--negative)" strokeWidth={2} dot={{ r: 2.5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* LifeLog Table */}
      <section className="bento-card p-5">
        <div className="mb-3 flex items-center gap-2">
          <Activity className="h-4 w-4" style={{ color: 'var(--positive)' }} />
          <h3 className="text-sm font-semibold">บันทึกสุขภาพ Garmin ({logs.length} วัน)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--ink-muted)' }}>
                <th className="py-2.5 pr-3 font-medium">วันที่</th>
                <th className="py-2.5 pr-3 font-medium">นอน</th>
                <th className="py-2.5 pr-3 font-medium">BB</th>
                <th className="py-2.5 pr-3 font-medium">HRV</th>
                <th className="py-2.5 pr-3 font-medium">RHR</th>
                <th className="py-2.5 pr-3 font-medium">Stress</th>
                <th className="py-2.5 pr-3 font-medium">ก้าว</th>
                <th className="py-2.5 font-medium">ออกกำลังกาย</th>
              </tr>
            </thead>
            <tbody>
              {logs
                .slice()
                .reverse()
                .slice(0, 14)
                .map((l) => (
                  <tr key={l.date} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td className="font-mono-num whitespace-nowrap py-2.5 pr-3 font-medium">
                      {formatThaiShortDate(l.date)}
                    </td>
                    <td className="font-mono-num py-2.5 pr-3">
                      {l.sleep_hours ? `${Number(l.sleep_hours).toFixed(1)}h` : '-'}
                    </td>
                    <td className="font-mono-num py-2.5 pr-3">{l.body_battery || '-'}</td>
                    <td className="font-mono-num py-2.5 pr-3">{l.hrv_ms || '-'}</td>
                    <td className="font-mono-num py-2.5 pr-3">{l.resting_hr || '-'}</td>
                    <td className="font-mono-num py-2.5 pr-3">{l.stress_avg || '-'}</td>
                    <td className="font-mono-num py-2.5 pr-3">
                      {l.steps ? Number(l.steps).toLocaleString('th-TH') : '-'}
                    </td>
                    <td className="max-w-[200px] truncate py-2.5" style={{ color: 'var(--ink-muted)' }}>
                      {l.exercise || '-'}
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
