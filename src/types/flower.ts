export type TabId = 'overview' | 'finance' | 'health' | 'autobot';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface LinePushQuota {
  used: number;
  limit: number;
}

export interface SyncHealth {
  garmin_last_sync?: string;
  bot_last_heartbeat?: string;
  last_backup_at?: string;
  gemini_last_model?: string;
  [key: string]: unknown;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end?: string;
  allDay?: boolean;
  category?: 'work' | 'personal' | string;
  color?: string;
  priority?: 'high' | 'normal' | string;
  location?: string;
}

export interface TaskItem {
  task_id: string;
  title: string;
  due_date?: string;
  due_time?: string;
  priority?: 'High' | 'Medium' | 'Low' | string;
  category?: string;
  status: 'Open' | 'Done' | string;
  notes?: string;
}

export interface ScheduleItem {
  schedule_id: string;
  name: string;
  agents?: string;
  frequency?: string;
  day?: string;
  time_hhmm?: string;
  enabled: boolean;
  last_sent?: string;
  notes?: string;
}

export interface RecurringBill {
  bill_id: string;
  name: string;
  category: string;
  amount: number;
  due_day: number;
  payment_method?: string;
  enabled: boolean;
  notes?: string;
}

export interface BudgetItem {
  category: string;
  monthly_limit: number;
  spent: number;
  pct: number;
  pace_status?: string;
}

export interface BudgetSummary {
  month: string;
  total_limit: number;
  total_spent: number;
  items: BudgetItem[];
}

export interface FinanceForecast {
  month?: string;
  cycle_label?: string;
  days_elapsed?: number;
  days_remaining?: number;
  total_days?: number;
  daily_burn_rate?: number;
  projected_expense?: number;
  safe_daily_spend?: number;
  [key: string]: unknown;
}

export interface PayCycleEntry {
  ym?: string;
  month?: string;
  cycle_id?: string;
  payday?: string;
  start_date?: string;
  end_date?: string;
  next_payday?: string;
  days_in_cycle?: number;
  day_of_cycle?: number;
  source?: string;
  note?: string;
}

export interface PayCyclesSnapshot {
  currentCycleId?: string;
  currentCycle?: PayCycleEntry;
  paydays?: Record<string, PayCycleEntry>;
  manualOverrides?: Record<string, string>;
  active_month?: string;
  current_cycle?: PayCycleEntry;
  cycles?: PayCycleEntry[];
  [key: string]: unknown;
}

export interface TransactionItem {
  row_number?: number;
  date: string;
  type: 'รายรับ' | 'รายจ่าย' | string;
  category: string;
  item: string;
  amount: number;
  payment?: string;
  payment_method?: string;
  note?: string;
}

export interface LifeLogItem {
  date: string;
  sleep_hours?: number;
  resting_hr?: number;
  body_battery?: number;
  sleep_score?: number;
  steps?: number;
  exercise?: string;
  mood?: string;
  notes?: string;
  hrv_ms?: number;
  hrv_status?: string;
  stress_avg?: number;
  deep_min?: number;
  rem_min?: number;
  awake_min?: number;
  bedtime?: string;
  wake_time?: string;
  bb_lowest?: number;
  bb_charged?: number;
  bb_drained?: number;
  intensity_min?: number;
  active_kcal?: number;
  spo2_avg?: number;
  resp_avg?: number;
}

export interface HealthSummary {
  // Real Apps Script camelCase fields (buildDashboardHealthSummary_)
  anchorDate?: string;
  avgSleepHours?: number | null;
  avgRestingHrBpm?: number | null;
  avgBodyBattery?: number | null;
  avgHrvMs?: number | null;
  avgStress?: number | null;
  readiness?: {
    score?: number | null;
    grade?: string;
    label?: string;
    breakdown?: Record<string, unknown>;
  } | null;
  baseline28d?: Record<string, unknown> | null;
  deltas?: {
    hrvPct?: number | null;
    rhrBpm?: number | null;
    [key: string]: unknown;
  } | null;
  sleepDebt7d?: number | null;
  anomalyLevel?: 'OK' | 'WATCH' | 'ALERT' | string;
  anomalies?: unknown[];
  calendarContext?: string;
  actionableTips?: string[];

  // Legacy / Demo fallback fields
  readiness_score?: number;
  readiness_label?: string;
  status?: string;
  anomaly_level?: 'OK' | 'WATCH' | 'ALERT' | string;
  anomaly_reasons?: string[];
  sleep_debt_hours?: number;
  avg_sleep_7d?: number;
  avg_rhr_28d?: number;
  avg_hrv_28d?: number;
  doctor_summary?: string;
  coaching_tip?: string;
  [key: string]: unknown;
}

export interface TradeItem {
  row_number?: number;
  date: string;
  pair: string;
  side: string;
  lot: number;
  pnl_usd: number;
  outcome: 'Win' | 'Loss' | 'BE' | string;
  setup?: string;
  notes?: string;
  is_cent?: boolean;
  currency?: string;
}

export interface BotEquityPoint {
  date: string;
  updated_at?: string;
  account_type?: string;
  currency?: string;
  start_equity?: number;
  balance: number;
  equity: number;
  floating_pnl?: number;
  daily_pnl: number;
  daily_pnl_pct: number;
  trades_count?: number;
  wins?: number;
  losses?: number;
  realized_pnl?: number;
}

export interface OpenPosition {
  ticket: number | string;
  symbol: string;
  side: 'Buy' | 'Sell' | string;
  lot: number;
  entry: number;
  sl?: number;
  tp?: number;
  floating_pnl: number;
  r_multiple?: number;
}

export interface SymbolSnapshot {
  symbol: string;
  digits?: number;
  price: number;
  spread?: number;
  spread_label?: string;
  strategy?: string;
  regime?: string;
  h4_trend?: string;
  h1_trend?: string;
  signal?: string;
  score?: number;
  open_count?: number;
  max_open?: number;
  risk_pct?: number;
  news_status?: string;
  is_stale?: boolean;
  spark?: number[];
  reason?: string;
}

export interface StructuralRule {
  rule_id: string;
  symbol: string;
  side: string;
  window_th: string;
  risk_pct?: number;
  subtype?: string;
  active_today?: boolean;
  shadow_paused?: boolean;
  pause_reason?: string;
  rolling_pf?: number;
  rolling_trades?: number;
  live_avg_pips?: number;
  baseline_avg_pips?: number;
  status?: 'OPEN' | 'WAITING' | 'DONE' | 'OFF_DAY' | string;
}

export interface StructuralDesk {
  enabled?: boolean;
  mode?: string;
  exit_mode?: string;
  today_gotobi?: string;
  is_month_end_gotobi_today?: boolean;
  next_gotobi_date?: string;
  next_xau_tom_date?: string;
  next_xau_tom_label?: string;
  is_tom_active?: boolean;
  quotes?: Record<
    string,
    {
      symbol: string;
      price: number;
      digits?: number;
      spread_label?: string;
      spark?: number[];
    }
  >;
  rules?: StructuralRule[];
}

export interface StrategyScorecardEntry {
  trades?: number;
  win_rate_pct?: number;
  profit_factor?: number;
  total_pnl?: number;
  effective_min_score?: number;
  avg_slippage_usd?: number;
  muted?: boolean;
}

export interface BotStatus {
  updated_at?: string;
  state: string;
  mode?: string;
  account_type?: string;
  currency?: string;
  balance: number;
  equity: number;
  floating_pnl: number;
  daily_pnl: number;
  daily_pnl_pct: number;
  max_daily_loss_pct?: number;
  open_positions_count: number;
  max_open_positions?: number;
  symbol?: string;
  price?: number;
  spread_usd?: number;
  strategy_name?: string;
  regime?: string;
  h4_trend?: string;
  h1_trend?: string;
  m15_signal?: string;
  confluence_score?: number;
  news_status?: string;
  news_risk_level?: string;
  macro_bias?: string;
  session_phase?: string;
  is_market_stale?: boolean;
  consecutive_losses?: number;
  trades_today?: number;
  execution_slippage_avg_usd?: number;
  strategy_scorecard?: Record<string, StrategyScorecardEntry>;
  symbol_snapshots?: SymbolSnapshot[];
  structural_desk?: StructuralDesk | null;
  open_positions?: OpenPosition[];
  next_news?: Array<{
    title: string;
    currency: string;
    impact: string;
    hhmm: string;
    minutes_until?: number;
  }>;
  last_message?: string;
  algo_enabled?: boolean;
}

export interface BotDecision {
  timestamp: string;
  symbol: string;
  price: number;
  strategy: string;
  regime: string;
  score: number;
  news_status?: string;
  action: string;
  reason?: string;
  lot?: number;
  sl?: number;
  tp?: number;
}

export interface BacktestReport {
  generated_at?: string;
  symbol?: string;
  period?: string;
  best_strategy?: string;
  win_rate?: number;
  profit_factor?: number;
  max_drawdown_pct?: number;
  total_trades?: number;
  net_pnl?: number;
  recommended_risk_note?: string;
  monte_carlo?: {
    ruin_prob_pct?: number;
    p5_dd_pct?: number;
    p95_dd_pct?: number;
    median_return_pct?: number;
    [key: string]: unknown;
  };
  rolling_walk_forward?: {
    pass_rate_pct?: number;
    windows?: number;
    avg_pf?: number;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export interface UserMemory {
  memory_id: string;
  category: string;
  fact: string;
  source: 'auto' | 'manual' | string;
  status: string;
  created_at?: string;
}

export interface CrossDomainAlert {
  code: string;
  domain: string;
  severity: 'info' | 'warn' | 'alert' | string;
  message: string;
}

export interface FlowerSnapshot {
  status?: string;
  scope?: string;
  version?: string;
  cacheVersion?: string;
  updatedAt: string;
  dataSource?: 'demo' | 'supabase_cache' | 'gas_live' | 'hybrid';
  demo?: boolean;
  linePushQuota?: LinePushQuota;
  syncHealth?: SyncHealth;
  calendarToday?: CalendarEvent[];
  tasks?: TaskItem[];
  schedules?: ScheduleItem[];
  recurringBills?: RecurringBill[];
  budgets?: BudgetSummary;
  financeForecast?: FinanceForecast | null;
  payCycles?: PayCyclesSnapshot | null;
  lifeLogs?: LifeLogItem[];
  lifeLogsPartial?: boolean;
  healthSummary?: HealthSummary | null;
  transactions?: TransactionItem[];
  transactionsTotalCount?: number;
  estimatedBankBalance?: number | null;
  trades?: TradeItem[];
  openTrades?: unknown[];
  botEquityHistory?: BotEquityPoint[];
  botStatus?: BotStatus | null;
  botDecisions?: BotDecision[];
  backtestReport?: BacktestReport | null;
  backtestReports?: Record<string, BacktestReport>;
  userMemories?: UserMemory[];
  crossDomainAlerts?: CrossDomainAlert[];
  botRemoteControlEnabled?: boolean;
}
