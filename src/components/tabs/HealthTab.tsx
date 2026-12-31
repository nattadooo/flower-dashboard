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
import { Activity, BatteryCharging, Footprints, HeartPulse, Moon, ShieldCheck } from 'lucide-react';
import { formatThaiShortDate } from '@/lib/format';
import type { FlowerSnapshot } from '@/types/flower';

interface HealthTabProps {
  data: FlowerSnapshot;
}

export function HealthTab({ data }: HealthTabProps) {
  const logs = useMemo(() => (data.lifeLogs || []).slice(-30), [data.lifeLogs]);
  const latest = logs[logs.length - 1];
  const hs = data.healthSummary;

  const chartData = useMemo(
    () =>
      logs.slice(-14).map((l) => ({
        date: formatThaiShortDate(l.date),
        sleep: Number(l.sleep_hours) || 0,
        bb: Number(l.body_battery) || 0,
        hrv: Number(l.hrv_ms) || 0,
        rhr: Number(l.resting_hr) || 0,
        stress: Number(l.stress_avg) || 0,
      })),
    [logs]
  );

  const isAlert = hs?.anomaly_level === 'ALERT';

  return (
    <div className="space-y-5">
      {/* Doctor Readiness Summary Hero */}
      <section className="bento-card p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold"
                style={{
                  background: isAlert ? 'var(--negative-soft)' : 'var(--positive-soft)',
                  color: isAlert ? 'var(--negative)' : 'var(--positive)',
                }}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Anomaly Radar: {hs?.anomaly_level || 'OK'}
              </span>
              {hs?.sleep_debt_hours !== undefined && (
                <span className="bento-pill px-2.5 py-0.5 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Sleep Debt {Number(hs.sleep_debt_hours).toFixed(1)} ชม.
                </span>
              )}
            </div>
            <h2 className="text-lg font-bold tracking-tight">
              Garmin vívoactive Intelligence · {hs?.readiness_label || 'พร้อมลุย'}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {hs?.doctor_summary ||
                'ข้อมูลการนอน HRV และ Body Battery อยู่ในช่วงสมดุลตามฐาน 28 วัน'}
            </p>
            {hs?.coaching_tip && (
              <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                คำแนะนำวันนี้: {hs.coaching_tip}
              </p>
            )}
          </div>

          <div
            className="flex shrink-0 flex-col items-center justify-center rounded-2xl px-6 py-4"
            style={{ background: 'var(--surface-muted)' }}
          >
            <span className="text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              Readiness
            </span>
            <span className="font-mono-num text-4xl font-bold" style={{ color: 'var(--positive)' }}>
              {hs?.readiness_score ?? latest?.sleep_score ?? '--'}
            </span>
            <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              เฉลี่ย 7 วัน: {hs?.avg_sleep_7d ?? latest?.sleep_hours ?? '--'} ชม.
            </span>
          </div>
        </div>
      </section>

      {/* 4 Core Biometric KPIs */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="bento-card p-4">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--ink-muted)' }}>
            <span>การนอนล่าสุด</span>
            <Moon className="h-4 w-4" style={{ color: 'var(--accent)' }} />
          </div>
          <p className="font-mono-num mt-2 text-2xl font-bold">
            {latest?.sleep_hours ?? '--'} <span className="text-xs font-normal">ชม.</span>
          </p>
          <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            Score {latest?.sleep_score ?? '--'} · Deep {latest?.deep_min ?? '--'}m
          </p>
        </div>

        <div className="bento-card p-4">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--ink-muted)' }}>
            <span>HRV / Resting HR</span>
            <HeartPulse className="h-4 w-4" style={{ color: 'var(--negative)' }} />
          </div>
          <p className="font-mono-num mt-2 text-2xl font-bold">
            {latest?.hrv_ms ?? '--'} <span className="text-xs font-normal">ms</span>
          </p>
          <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            RHR {latest?.resting_hr ?? '--'} bpm · {latest?.hrv_status || 'BALANCED'}
          </p>
        </div>

        <div className="bento-card p-4">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--ink-muted)' }}>
            <span>Body Battery</span>
            <BatteryCharging className="h-4 w-4" style={{ color: 'var(--positive)' }} />
          </div>
          <p className="font-mono-num mt-2 text-2xl font-bold">{latest?.body_battery ?? '--'}</p>
          <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            ต่ำสุด {latest?.bb_lowest ?? '--'} · Stress {latest?.stress_avg ?? '--'}
          </p>
        </div>

        <div className="bento-card p-4">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--ink-muted)' }}>
            <span>ก้าวเดิน & ออกกำลัง</span>
            <Footprints className="h-4 w-4" style={{ color: 'var(--warning)' }} />
          </div>
          <p className="font-mono-num mt-2 text-2xl font-bold">
            {(latest?.steps ?? 0).toLocaleString('th-TH')}
          </p>
          <p className="mt-1 truncate text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            {latest?.exercise || `Intensity ${latest?.intensity_min ?? 0} นาที`}
          </p>
        </div>
      </section>

      {/* Biometric Charts */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="bento-card p-5">
          <h3 className="mb-3 text-sm font-semibold">Body Battery & ชั่วโมงนอน (14 วัน)</h3>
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
                <Area type="monotone" dataKey="bb" name="Body Battery" stroke="#059669" strokeWidth={2} fill="url(#bbGrad)" />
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
                <Line type="monotone" dataKey="hrv" name="HRV (ms)" stroke="var(--accent)" strokeWidth={2.2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="rhr" name="Resting HR" stroke="var(--negative)" strokeWidth={2} dot={{ r: 2.5 }} />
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
                    <td className="font-mono-num py-2.5 pr-3">{l.sleep_hours ?? '-'}h</td>
                    <td className="font-mono-num py-2.5 pr-3">{l.body_battery ?? '-'}</td>
                    <td className="font-mono-num py-2.5 pr-3">{l.hrv_ms ?? '-'}</td>
                    <td className="font-mono-num py-2.5 pr-3">{l.resting_hr ?? '-'}</td>
                    <td className="font-mono-num py-2.5 pr-3">{l.stress_avg ?? '-'}</td>
                    <td className="font-mono-num py-2.5 pr-3">{(l.steps ?? 0).toLocaleString('th-TH')}</td>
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
