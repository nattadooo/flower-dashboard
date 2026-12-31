import type { BotStatus } from '@/types/flower';

export interface BotLiveRow {
  id?: string;
  state?: string;
  mode?: string;
  account_type?: string;
  currency?: string;
  balance?: number | string;
  equity?: number | string;
  floating_pnl?: number | string;
  daily_pnl?: number | string;
  daily_pnl_pct?: number | string;
  open_positions_count?: number;
  max_open_positions?: number;
  symbol?: string;
  price?: number | string;
  spread_usd?: number | string;
  strategy_name?: string;
  regime?: string;
  h4_trend?: string;
  h1_trend?: string;
  m15_signal?: string;
  confluence_score?: number | string;
  news_status?: string;
  news_risk_level?: string;
  macro_bias?: string;
  last_message?: string;
  algo_enabled?: boolean;
  max_daily_loss_pct?: number | string;
  session_phase?: string;
  is_market_stale?: boolean;
  consecutive_losses?: number;
  trades_today?: number;
  execution_slippage_avg_usd?: number | string;
  open_positions?: BotStatus['open_positions'];
  symbol_snapshots?: BotStatus['symbol_snapshots'];
  strategy_scorecard?: BotStatus['strategy_scorecard'];
  structural_desk?: BotStatus['structural_desk'];
  bot_updated_at?: string;
  updated_at?: string;
}

export function mapBotLiveRowToStatus(row: BotLiveRow | null | undefined): BotStatus | null {
  if (!row) return null;
  return {
    updated_at: row.bot_updated_at || row.updated_at || '',
    state: row.state || 'RUNNING',
    mode: row.mode || 'REAL',
    account_type: row.account_type || 'REAL',
    currency: row.currency || 'USC',
    balance: Number(row.balance) || 0,
    equity: Number(row.equity) || 0,
    floating_pnl: Number(row.floating_pnl) || 0,
    daily_pnl: Number(row.daily_pnl) || 0,
    daily_pnl_pct: Number(row.daily_pnl_pct) || 0,
    open_positions_count: Number(row.open_positions_count) || 0,
    max_open_positions: Number(row.max_open_positions) || 2,
    symbol: row.symbol || 'XAUUSDc',
    price: Number(row.price) || 0,
    spread_usd: Number(row.spread_usd) || 0,
    strategy_name: row.strategy_name || 'auto',
    regime: row.regime || 'Range',
    h4_trend: row.h4_trend || 'Sideway',
    h1_trend: row.h1_trend || 'Sideway',
    m15_signal: row.m15_signal || 'WAIT',
    confluence_score: Number(row.confluence_score) || 0,
    news_status: row.news_status || 'CLEAR',
    news_risk_level: row.news_risk_level || 'NORMAL',
    macro_bias: row.macro_bias || 'Neutral',
    last_message: row.last_message || '',
    algo_enabled: row.algo_enabled !== false,
    max_daily_loss_pct: Number(row.max_daily_loss_pct) || 6.0,
    session_phase: row.session_phase || '',
    is_market_stale: Boolean(row.is_market_stale),
    consecutive_losses: Number(row.consecutive_losses) || 0,
    trades_today: Number(row.trades_today) || 0,
    execution_slippage_avg_usd: Number(row.execution_slippage_avg_usd) || 0,
    open_positions: Array.isArray(row.open_positions) ? row.open_positions : [],
    symbol_snapshots: Array.isArray(row.symbol_snapshots) ? row.symbol_snapshots : [],
    strategy_scorecard:
      row.strategy_scorecard && typeof row.strategy_scorecard === 'object'
        ? row.strategy_scorecard
        : {},
    structural_desk: row.structural_desk || null,
  };
}
