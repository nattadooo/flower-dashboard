import { after, NextResponse } from 'next/server';
import { isGasConfigured, postToGas } from '@/lib/gas-client';
import { getSupabaseServerClient } from '@/lib/supabase-server';
import type { FlowerSnapshot } from '@/types/flower';

export const dynamic = 'force-dynamic';

// Explicit allowlist — bot_command is intentionally omitted (Read-Only MT5 policy)
const ALLOWED_ACTIONS = new Set([
  'ping',
  'tx_add',
  'tx_update',
  'tx_delete',
  'tx_reconcile',
  'budget_upsert',
  'recurring_upsert',
  'recurring_toggle',
  'recurring_delete',
  'recurring_pay',
  'payday_upsert',
  'payday_reset',
  'backup_now',
  'task_add',
  'task_update',
  'task_toggle',
  'task_delete',
  'event_add',
  'event_delete',
  'schedule_toggle',
  'schedule_upsert',
  'schedule_delete',
  'schedule_run_now',
  'memory_list',
  'memory_add',
  'memory_delete',
  'ask_flower',
]);

const MUTATING_ACTIONS = new Set([
  'tx_add',
  'tx_update',
  'tx_delete',
  'tx_reconcile',
  'budget_upsert',
  'recurring_upsert',
  'recurring_toggle',
  'recurring_delete',
  'recurring_pay',
  'payday_upsert',
  'payday_reset',
  'task_add',
  'task_update',
  'task_toggle',
  'task_delete',
  'event_add',
  'event_delete',
  'schedule_toggle',
  'schedule_upsert',
  'schedule_delete',
  'memory_add',
  'memory_delete',
]);

export async function POST(request: Request) {
  let body: { action?: string; payload?: Record<string, unknown> } = {};
  try {
    body = (await request.json()) as { action?: string; payload?: Record<string, unknown> };
  } catch {
    return NextResponse.json({ status: 'error', error: 'Invalid JSON body' }, { status: 400 });
  }

  const action = String(body.action || '').trim().toLowerCase();
  const payload = body.payload && typeof body.payload === 'object' ? body.payload : {};

  if (!ALLOWED_ACTIONS.has(action)) {
    return NextResponse.json(
      { status: 'error', error: `Action "${action}" is not permitted` },
      { status: 403 }
    );
  }

  // Demo mode simulation when GAS env vars are not yet wired
  if (!isGasConfigured()) {
    if (action === 'ask_flower') {
      const q = String(payload.text || '').trim();
      return NextResponse.json({
        status: 'ok',
        demo: true,
        reply: `โหมดตัวอย่าง (Demo Mode): ได้รับคำถาม "${q}" แล้วครับ — เมื่อตั้งค่า GAS_WEBAPP_URL และ GARMIN_SYNC_SECRET ใน Vercel Env Vars คำถามนี้จะยิงตรงไปยัง Flower AI Orchestrator (0 LINE Push) ทันทีครับ`,
      });
    }
    return NextResponse.json({ status: 'ok', demo: true, action });
  }

  try {
    const gasRes = await postToGas<Record<string, unknown>>({
      source: 'dashboard_action',
      action,
      payload,
    });

    if (MUTATING_ACTIONS.has(action)) {
      const sb = getSupabaseServerClient();
      if (sb) {
        after(async () => {
          try {
            const freshSnap = await postToGas<FlowerSnapshot>({
              source: 'dashboard',
              scope: 'full',
              tx_limit: 300,
              force_fresh: true,
            });
            if (freshSnap && freshSnap.status === 'ok') {
              await sb.from('flower_snapshots').upsert(
                {
                  scope: 'full',
                  cache_version: String(freshSnap.cacheVersion || ''),
                  payload: { ...freshSnap, demo: false, dataSource: 'gas_live' },
                  updated_at: new Date().toISOString(),
                },
                { onConflict: 'scope' }
              );
            }
          } catch (e) {
            console.warn('Post-action cache refresh skipped:', e);
          }
        });
      }
    }

    return NextResponse.json(gasRes, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    return NextResponse.json(
      {
        status: 'error',
        error: err instanceof Error ? err.message : 'Action failed',
      },
      { status: 502 }
    );
  }
}
