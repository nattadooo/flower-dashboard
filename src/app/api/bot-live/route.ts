import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase-server';
import { mapBotLiveRowToStatus, type BotLiveRow } from '@/lib/bot-mapper';

export const dynamic = 'force-dynamic';

export async function GET() {
  const sb = getSupabaseServerClient();
  if (!sb) {
    return NextResponse.json({ status: 'unconfigured', botStatus: null }, { status: 200 });
  }

  try {
    const [liveRes, decisionsRes, equityRes, backtestRes] = await Promise.all([
      sb.from('bot_live_status').select('*').eq('id', 'primary').maybeSingle(),
      sb.from('bot_decisions').select('*').order('decided_at', { ascending: false }).limit(30),
      sb.from('bot_equity_history').select('*').order('recorded_at', { ascending: false }).limit(120),
      sb.from('bot_backtest_reports').select('*'),
    ]);

    const botStatus = mapBotLiveRowToStatus(liveRes.data as BotLiveRow | null);
    const botDecisions = (decisionsRes.data || []).map((d) => ({
      timestamp: d.timestamp_text || d.decided_at,
      symbol: d.symbol,
      price: Number(d.price) || 0,
      strategy: d.strategy || '',
      regime: d.regime || '',
      score: Number(d.score) || 0,
      news_status: d.news_status || '',
      action: d.action || '',
      reason: d.reason || '',
      lot: Number(d.lot) || 0,
      sl: Number(d.sl) || 0,
      tp: Number(d.tp) || 0,
    }));

    const botEquityHistory = (equityRes.data || [])
      .slice()
      .reverse()
      .map((e) => ({
        date: e.date_text || String(e.recorded_at || '').slice(0, 10),
        balance: Number(e.balance) || 0,
        equity: Number(e.equity) || 0,
        daily_pnl: Number(e.daily_pnl) || 0,
        daily_pnl_pct: Number(e.daily_pnl_pct) || 0,
        currency: e.currency || 'USC',
        account_type: e.account_mode || 'REAL',
      }));

    const backtestReports: Record<string, unknown> = {};
    for (const row of backtestRes.data || []) {
      backtestReports[row.symbol] = row.report;
    }

    return NextResponse.json(
      {
        status: 'ok',
        botStatus,
        botDecisions,
        botEquityHistory,
        backtestReports,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    return NextResponse.json(
      { status: 'error', error: err instanceof Error ? err.message : 'Supabase query failed' },
      { status: 500 }
    );
  }
}
