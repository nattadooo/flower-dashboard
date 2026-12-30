/**
 * core.js — Constants, Demo Snapshot, Shared State, Utilities, Payday Engine & Optimistic API/Offline Queue
 */
const ALL_CATEGORIES = [
  'อาหาร', 'เดินทาง', 'ของใช้', 'ที่พัก', 'กีฬา', 'ครอบครัว',
  'ประกันรถ', 'แอป/สมัครสมาชิก', 'หนี้สิน/บัตรเครดิต', 'เทรด/ลงทุน',
  'เงินเดือน', 'คืนเงิน/หารค่าใช้จ่าย', 'อื่นๆ', 'โอนภายใน/พักเงิน'
];

const CAT_COLORS = {
  'อาหาร': '#e5c07b',
  'เดินทาง': '#38bdf8',
  'ของใช้': '#a78bfa',
  'ที่พัก': '#2dd4bf',
  'เงินเดือน': '#34d399',
  'กีฬา': '#22d3ee',
  'ครอบครัว': '#f472b6',
  'ประกันรถ': '#fb923c',
  'คืนเงิน/หารค่าใช้จ่าย': '#4ade80',
  'เทรด/ลงทุน': '#818cf8',
  'แอป/สมัครสมาชิก': '#c084fc',
  'หนี้สิน/บัตรเครดิต': '#f87171',
  'โอนภายใน/พักเงิน': '#64748b',
  'ยอดยกมา': '#94a3b8',
  'ปรับยอดบัญชี': '#64748b',
  'อื่นๆ': '#94a3b8',
};

const DEMO_DATA = {
  updatedAt: '2026-12-28 17:00 (ตัวอย่าง)',
  linePushQuota: { used: 7, limit: 200 },
  syncHealth: {
    garmin_last_sync: '2026-12-28 06:02:00',
    bot_last_heartbeat: '2026-12-28 16:58:00',
    last_backup_at: '2026-12-27 19:35:00',
    gemini_last_model: 'gemini-3.5-flash-lite',
  },
  calendarToday: [
    { id: 'ev1', title: '🚨 [สำคัญมาก] ประชุมสรุปงบประจำไตรมาส', start: '2026-12-28T10:00:00+07:00', end: '2026-12-28T11:30:00+07:00', allDay: false, category: 'work', color: 'BLUE', priority: 'high' },
    { id: 'ev2', title: 'ตีกอล์ฟเย็นกับเพื่อน', start: '2026-12-28T17:00:00+07:00', end: '2026-12-28T19:00:00+07:00', allDay: false, category: 'personal', color: 'MAUVE', priority: 'normal' },
  ],
  tasks: [
    { task_id: 'TK001', title: 'ตรวจสลิปบัตรเครดิตเดือนนี้', due_date: '2026-12-29', due_time: '20:00', priority: 'High', category: 'finance', status: 'Open', notes: 'เทียบยอด TTB กับใบแจ้งหนี้' },
    { task_id: 'TK002', title: 'รีวิวผล Auto-Bot รายสัปดาห์', due_date: '2026-12-30', due_time: '19:00', priority: 'Medium', category: 'trade', status: 'Open', notes: '' },
  ],
  schedules: [
    { schedule_id: 'SCH_MORNING', name: 'Morning Brief รวม', frequency: 'daily', day: '*', time_hhmm: '06:11', enabled: true },
    { schedule_id: 'SCH_WEEKLY_HEALTH', name: 'Weekly Chief-of-Staff Review', frequency: 'weekly', day: 'SUN', time_hhmm: '19:30', enabled: true },
  ],
  recurringBills: [
    { bill_id: 'BILL_1', name: 'ค่าอินเทอร์เน็ตบ้าน', category: 'ที่พัก', amount: 699, due_day: 25, payment_method: 'โอนเงิน', enabled: true },
    { bill_id: 'BILL_2', name: 'ให้ครอบครัว', category: 'ครอบครัว', amount: 2000, due_day: 30, payment_method: 'โอนเงิน', enabled: true },
  ],
  budgets: {
    month: '2026-12',
    total_limit: 9500,
    total_spent: 2990,
    items: [
      { category: 'อาหาร', monthly_limit: 5000, spent: 650, pct: 13 },
      { category: 'เดินทาง', monthly_limit: 2000, spent: 500, pct: 25 },
      { category: 'ของใช้', monthly_limit: 2500, spent: 640, pct: 25.6 },
    ],
  },
  lifeLogs: [
    { date: '2026-12-15', sleep_hours: 5.5, resting_hr: 61, body_battery: 52, sleep_score: 61, steps: 6100, exercise: '', mood: 'เหนื่อยล้า', notes: 'เข้าเวรดึก', hrv_ms: 46, hrv_status: 'UNBALANCED', stress_avg: 48, deep_min: 45, rem_min: 64, bb_lowest: 14, intensity_min: 0 },
    { date: '2026-12-16', sleep_hours: 6.8, resting_hr: 58, body_battery: 74, sleep_score: 76, steps: 8300, exercise: 'เล่นบอล (60 นาที, HR 142)', mood: 'ดี', notes: '', hrv_ms: 56, hrv_status: 'BALANCED', stress_avg: 33, deep_min: 74, rem_min: 88, bb_lowest: 18, intensity_min: 45 },
    { date: '2026-12-17', sleep_hours: 7.1, resting_hr: 57, body_battery: 79, sleep_score: 79, steps: 7950, exercise: '', mood: 'ปกติ', notes: '', hrv_ms: 59, hrv_status: 'BALANCED', stress_avg: 28, deep_min: 82, rem_min: 96, bb_lowest: 27, intensity_min: 0 },
    { date: '2026-12-18', sleep_hours: 5.8, resting_hr: 60, body_battery: 60, sleep_score: 66, steps: 6890, exercise: '', mood: 'ง่วงเล็กน้อย', notes: '', hrv_ms: 50, hrv_status: 'BALANCED', stress_avg: 41, deep_min: 52, rem_min: 72, bb_lowest: 19, intensity_min: 0 },
    { date: '2026-12-19', sleep_hours: 7.3, resting_hr: 55, body_battery: 85, sleep_score: 84, steps: 9120, exercise: 'วิ่งเบาๆ (35 นาที, HR 132)', mood: 'สดชื่น', notes: '', hrv_ms: 63, hrv_status: 'BALANCED', stress_avg: 23, deep_min: 94, rem_min: 108, bb_lowest: 29, intensity_min: 35 },
    { date: '2026-12-20', sleep_hours: 7.0, resting_hr: 56, body_battery: 80, sleep_score: 79, steps: 8200, exercise: '', mood: 'ปกติ', notes: '', hrv_ms: 58, hrv_status: 'BALANCED', stress_avg: 27, deep_min: 78, rem_min: 96, bb_lowest: 28, intensity_min: 20 },
    { date: '2026-12-21', sleep_hours: 7.4, resting_hr: 56, body_battery: 84, sleep_score: 82, steps: 10850, exercise: 'ตีกอล์ฟ (120 นาที)', mood: 'สดชื่น', notes: '', hrv_ms: 62, hrv_status: 'BALANCED', stress_avg: 25, deep_min: 92, rem_min: 106, bb_lowest: 24, intensity_min: 35 },
    { date: '2026-12-22', sleep_hours: 6.2, resting_hr: 59, body_battery: 68, sleep_score: 71, steps: 7420, exercise: 'เดินเร็ว 30 นาที', mood: 'ปกติ', notes: '', hrv_ms: 52, hrv_status: 'BALANCED', stress_avg: 36, deep_min: 60, rem_min: 76, bb_lowest: 22, intensity_min: 25 },
    { date: '2026-12-23', sleep_hours: 7.2, resting_hr: 56, body_battery: 82, sleep_score: 81, steps: 8800, exercise: '', mood: 'ดี', notes: '', hrv_ms: 60, hrv_status: 'BALANCED', stress_avg: 24, deep_min: 86, rem_min: 102, bb_lowest: 30, intensity_min: 15 },
    { date: '2026-12-24', sleep_hours: 6.9, resting_hr: 57, body_battery: 78, sleep_score: 77, steps: 7600, exercise: 'เดินเร็ว 30 นาที', mood: 'ปกติ', notes: '', hrv_ms: 57, hrv_status: 'BALANCED', stress_avg: 30, deep_min: 72, rem_min: 90, bb_lowest: 26, intensity_min: 30 },
    { date: '2026-12-25', sleep_hours: 7.1, resting_hr: 56, body_battery: 81, sleep_score: 80, steps: 4200, exercise: '', mood: 'สดชื่น', notes: '', hrv_ms: 61, hrv_status: 'BALANCED', stress_avg: 22, deep_min: 80, rem_min: 98, bb_lowest: 32, intensity_min: 0 },
  ],
  transactions: [
    { row_number: 2, date: '2026-11-25', type: 'รายรับ', category: 'เงินเดือน', item: 'เงินเดือนข้าราชการ', amount: 35000, payment: 'โอนเงิน', note: '' },
    { row_number: 3, date: '2026-11-26', type: 'รายจ่าย', category: 'ครอบครัว', item: 'ให้ครอบครัว', amount: 2000, payment: 'โอนเงิน', note: '[Bill:BILL_2] จ่ายบิลประจำ' },
    { row_number: 4, date: '2026-11-28', type: 'รายจ่าย', category: 'ที่พัก', item: 'ค่าอินเทอร์เน็ตบ้าน', amount: 699, payment: 'โอนเงิน', note: '[Bill:BILL_1] จ่ายบิลประจำ' },
    { row_number: 5, date: '2026-12-08', type: 'รายจ่าย', category: 'เดินทาง', item: 'เติมน้ำมัน', amount: 800, payment: 'บัตรเครดิต', note: '' },
    { row_number: 6, date: '2026-12-14', type: 'รายจ่าย', category: 'กีฬา', item: 'ค่าสนามกอล์ฟ', amount: 1200, payment: 'บัตรเครดิต', note: '' },
    { row_number: 7, date: '2026-12-18', type: 'รายจ่าย', category: 'อาหาร', item: 'มื้อเย็นหลังเล่นบอล', amount: 320, payment: 'พร้อมเพย์', note: '' },
    { row_number: 8, date: '2026-12-25', type: 'รายรับ', category: 'เงินเดือน', item: 'เงินเดือนข้าราชการ', amount: 35000, payment: 'โอนเงิน', note: '' },
    { row_number: 9, date: '2026-12-25', type: 'รายจ่าย', category: 'ที่พัก', item: 'ค่าอินเทอร์เน็ตบ้าน', amount: 699, payment: 'โอนเงิน', note: '[Bill:BILL_1] จ่ายบิลประจำ' },
    { row_number: 10, date: '2026-12-26', type: 'รายจ่าย', category: 'อาหาร', item: 'ข้าวกลางวัน + กาแฟ', amount: 185, payment: 'โอนเงิน', note: '' },
    { row_number: 11, date: '2026-12-27', type: 'รายจ่าย', category: 'ของใช้', item: 'ของใช้เข้าบ้าน', amount: 640, payment: 'บัตรเครดิต', note: '' },
    { row_number: 12, date: '2026-12-28', type: 'รายจ่าย', category: 'อาหาร', item: 'กาแฟและขนม', amount: 145, payment: 'โอนเงิน', note: '' },
    { row_number: 13, date: '2026-12-28', type: 'รายจ่าย', category: 'เดินทาง', item: 'เติมน้ำมัน', amount: 500, payment: 'บัตรเครดิต', note: '' },
  ],
  trades: [
    { row_number: 2, date: '2026-12-16', pair: 'XAUUSD', side: 'Buy', lot: 0.01, pnl_usd: 0.142, outcome: 'Win', setup: '[AutoBot] micro_bos_continuation | score=81 | Cent (USC)', notes: 'TradeID: #182310112', is_cent: true, currency: 'USC' },
    { row_number: 3, date: '2026-12-17', pair: 'EURUSD', side: 'Sell', lot: 0.04, pnl_usd: 0.115, outcome: 'Win', setup: '[AutoBot] london_ny_reversion | score=79 | Cent (USC)', notes: 'TradeID: #182312450', is_cent: true, currency: 'USC' },
    { row_number: 4, date: '2026-12-18', pair: 'XAUUSD', side: 'Sell', lot: 0.01, pnl_usd: -0.098, outcome: 'Loss', setup: '[AutoBot] trend_pullback | score=74 | Cent (USC)', notes: 'TradeID: #182315889', is_cent: true, currency: 'USC' },
    { row_number: 5, date: '2026-12-19', pair: 'XAUUSD', side: 'Buy', lot: 0.01, pnl_usd: 0.184, outcome: 'Win', setup: '[AutoBot] micro_bos_continuation | score=86 | Cent (USC)', notes: 'TradeID: #182318004', is_cent: true, currency: 'USC' },
    { row_number: 6, date: '2026-12-22', pair: 'EURUSD', side: 'Buy', lot: 0.04, pnl_usd: 0.165, outcome: 'Win', setup: '[AutoBot] ema_impulse | score=83 | Cent (USC)', notes: 'TradeID: #182322110', is_cent: true, currency: 'USC' },
    { row_number: 7, date: '2026-12-23', pair: 'XAUUSD', side: 'Buy', lot: 0.01, pnl_usd: -0.125, outcome: 'Loss', setup: '[AutoBot] trend_pullback | score=76 | Cent (USC)', notes: 'TradeID: #182326901', is_cent: true, currency: 'USC' },
    { row_number: 8, date: '2026-12-24', pair: 'EURUSD', side: 'Sell', lot: 0.04, pnl_usd: 0.212, outcome: 'Win', setup: '[AutoBot] london_ny_reversion | score=85 | Cent (USC)', notes: 'TradeID: #182330218', is_cent: true, currency: 'USC' },
    { row_number: 9, date: '2026-12-25', pair: 'XAUUSD', side: 'Buy', lot: 0.01, pnl_usd: -0.110, outcome: 'Loss', setup: '[AutoBot] trend_pullback | score=77 | Cent (USC)', notes: 'TradeID: #182336540', is_cent: true, currency: 'USC' },
    { row_number: 10, date: '2026-12-26', pair: 'XAUUSD', side: 'Buy', lot: 0.01, pnl_usd: 0.260, outcome: 'Win', setup: '[AutoBot] micro_bos_continuation | score=88 | Cent (USC)', notes: 'TradeID: #182340118', is_cent: true, currency: 'USC' },
    { row_number: 11, date: '2026-12-28', pair: 'EURUSD', side: 'Sell', lot: 0.04, pnl_usd: 0.075, outcome: 'Win', setup: '[AutoBot] eur_london_short | Cent (USC)', notes: 'TradeID: #182345210', is_cent: true, currency: 'USC' },
    { row_number: 12, date: '2026-12-29', pair: 'USDJPY', side: 'Buy', lot: 0.02, pnl_usd: 0.148, outcome: 'Win', setup: '[AutoBot] gotobi_me_long | Cent (USC)', notes: 'TradeID: #182349015', is_cent: true, currency: 'USC' },
  ],
  latestDailySummary: {
    session_date: '2026-12-29',
    saved_at: '2026-12-29 06:00:05',
    summary: {
      window: '06:00-06:00 น. (24h รวม Gotobi + EUR + XAU)',
      symbol: 'XAUUSDc+USDJPYc+EURUSDc',
      account_mode: 'REAL',
      currency: 'USC',
      start_equity: 1017.00,
      end_balance: 1039.30,
      end_equity: 1046.60,
      total_pnl: 29.60,
      daily_pnl_pct: 2.91,
      closed_count: 3,
      wins: 3,
      losses: 0,
      breakdown: {
        technical_count: 1,
        technical_pnl: 14.80,
        structural_count: 2,
        structural_pnl: 14.80,
      },
      structural_journal: {
        live_trades: 24,
        live_avg_pips: 11.4,
        baseline_avg_pips: 9.8,
      },
    },
  },
  botEquityHistory: [
    { date: '2026-12-16', updated_at: '2026-12-16 05:30:00', account_type: 'REAL', currency: 'USC', start_equity: 950.00, balance: 964.20, equity: 964.20, floating_pnl: 0.00, daily_pnl: 14.20, daily_pnl_pct: 1.49, trades_count: 2, wins: 2, losses: 0, realized_pnl: 14.20 },
    { date: '2026-12-17', updated_at: '2026-12-17 05:30:00', account_type: 'REAL', currency: 'USC', start_equity: 964.20, balance: 975.70, equity: 975.70, floating_pnl: 0.00, daily_pnl: 11.50, daily_pnl_pct: 1.19, trades_count: 3, wins: 2, losses: 1, realized_pnl: 11.50 },
    { date: '2026-12-18', updated_at: '2026-12-18 05:30:00', account_type: 'REAL', currency: 'USC', start_equity: 975.70, balance: 965.90, equity: 965.90, floating_pnl: 0.00, daily_pnl: -9.80, daily_pnl_pct: -1.00, trades_count: 2, wins: 0, losses: 2, realized_pnl: -9.80 },
    { date: '2026-12-19', updated_at: '2026-12-19 05:30:00', account_type: 'REAL', currency: 'USC', start_equity: 965.90, balance: 984.30, equity: 984.30, floating_pnl: 0.00, daily_pnl: 18.40, daily_pnl_pct: 1.90, trades_count: 3, wins: 2, losses: 1, realized_pnl: 18.40 },
    { date: '2026-12-22', updated_at: '2026-12-22 05:30:00', account_type: 'REAL', currency: 'USC', start_equity: 984.30, balance: 1000.80, equity: 1000.80, floating_pnl: 0.00, daily_pnl: 16.50, daily_pnl_pct: 1.68, trades_count: 2, wins: 2, losses: 0, realized_pnl: 16.50 },
    { date: '2026-12-23', updated_at: '2026-12-23 05:30:00', account_type: 'REAL', currency: 'USC', start_equity: 1000.80, balance: 988.30, equity: 988.30, floating_pnl: 0.00, daily_pnl: -12.50, daily_pnl_pct: -1.25, trades_count: 4, wins: 1, losses: 3, realized_pnl: -12.50 },
    { date: '2026-12-24', updated_at: '2026-12-24 05:30:00', account_type: 'REAL', currency: 'USC', start_equity: 988.30, balance: 1009.50, equity: 1009.50, floating_pnl: 0.00, daily_pnl: 21.20, daily_pnl_pct: 2.15, trades_count: 3, wins: 2, losses: 1, realized_pnl: 21.20 },
    { date: '2026-12-25', updated_at: '2026-12-25 05:30:00', account_type: 'REAL', currency: 'USC', start_equity: 1009.50, balance: 998.50, equity: 998.50, floating_pnl: 0.00, daily_pnl: -11.00, daily_pnl_pct: -1.09, trades_count: 2, wins: 0, losses: 2, realized_pnl: -11.00 },
    { date: '2026-12-26', updated_at: '2026-12-26 05:30:00', account_type: 'REAL', currency: 'USC', start_equity: 998.50, balance: 1017.00, equity: 1017.00, floating_pnl: 0.00, daily_pnl: 18.50, daily_pnl_pct: 1.85, trades_count: 3, wins: 2, losses: 1, realized_pnl: 18.50 },
    { date: '2026-12-28', updated_at: '2026-12-28 16:58:00', account_type: 'REAL', currency: 'USC', start_equity: 1017.00, balance: 1024.50, equity: 1031.80, floating_pnl: 7.30, daily_pnl: 14.80, daily_pnl_pct: 1.46, trades_count: 3, wins: 1, losses: 0, realized_pnl: 7.50 },
  ],
  openTrades: [],
  botRemoteControlEnabled: false,
  botPendingCommands: [],
  botStatus: {
    updated_at: '2026-12-29 21:20:00',
    state: 'RUNNING',
    mode: 'REAL_LIVE',
    account_type: 'REAL',
    currency: 'USC',
    balance: 1039.30,
    equity: 1046.60,
    floating_pnl: 7.30,
    daily_pnl: 29.60,
    daily_pnl_pct: 2.91,
    max_daily_loss_pct: 8.0,
    open_positions_count: 2,
    max_open_positions: 3,
    symbol: 'XAUUSDc',
    price: 3636.98,
    spread_usd: 0.20,
    strategy_name: 'micro_bos_continuation',
    regime: 'Trending',
    h4_trend: 'Bullish',
    h1_trend: 'Bullish',
    m15_signal: 'WAIT',
    confluence_score: 78,
    news_status: 'CLEAR',
    news_risk_level: 'NORMAL',
    macro_bias: 'Gold-Bullish',
    execution_slippage_avg_usd: 0.042,
    strategy_scorecard: {
      micro_bos_continuation: { trades: 18, win_rate_pct: 66.7, profit_factor: 1.94, total_pnl: 42.6, effective_min_score: 65, score_offset: 3, avg_slippage_usd: 0.04, muted: false },
      trend_pullback: { trades: 12, win_rate_pct: 58.3, profit_factor: 1.52, total_pnl: 19.4, effective_min_score: 68, score_offset: 0, avg_slippage_usd: 0.05, muted: false },
    },
    symbol_snapshots: [
      {
        symbol: 'XAUUSDc', digits: 2, price: 3636.98, spread: 0.20, spread_label: '$0.20',
        strategy: 'xau_tom_long', regime: 'Structural', volatility: 'Normal', h4_trend: 'Structural', h1_trend: 'TOM',
        signal: 'WAIT', score: 0, open_count: 0, max_open: 1, risk_pct: 2.2, max_hold_hours: 18,
        news_status: 'CLEAR', news_currencies: ['USD'], is_stale: false,
        spark: [3628.4, 3630.1, 3629.5, 3632.0, 3634.8, 3633.9, 3636.98],
        reason: 'XAUUSDc Turn-of-Month Long (T+1..T+3 จันทร์–พฤหัส 09:00–03:00 น.)',
      },
      {
        symbol: 'EURUSDc', digits: 5, price: 1.07045, spread: 0.00008, spread_label: '0.8p',
        strategy: 'eur_london_short', regime: 'Structural', h4_trend: '-', h1_trend: '-',
        signal: 'WAIT', score: 0, open_count: 0, max_open: 1, risk_pct: 0.9, max_hold_hours: 4,
        news_status: 'CLEAR', news_currencies: ['USD', 'EUR'], is_stale: false,
        reason: 'รอจังหวะ EUR London Short (16:00–20:00 น. อังคาร–ศุกร์)',
      },
    ],
    structural_desk: {
      enabled: true,
      mode: 'LIVE',
      exit_mode: 'AUTO_TIME',
      xau_tom_enabled: true,
      eurjpy_gotobi_enabled: true,
      today_gotobi: 'MONTH_END_GOTOBI',
      is_month_end_gotobi_today: true,
      next_gotobi_date: '2026-12-30',
      next_gotobi_type: 'MONTH_END_GOTOBI',
      next_month_end_gotobi_date: '2026-12-30',
      today_xau_tom: 'NONE',
      next_xau_tom_date: '2027-01-04',
      next_xau_tom_label: 'T+1',
      is_tom_active: false,
      xau_tom_boost_points: 5,
      quotes: {
        XAUUSDc: { symbol: 'XAUUSDc', price: 3636.98, digits: 2, spread: 0.20, spread_pips: 2.0, spread_label: '$0.20', spark: [3628.4, 3630.1, 3629.5, 3632.0, 3634.8, 3633.9, 3636.98] },
        USDJPYc: { symbol: 'USDJPYc', price: 154.425, digits: 3, spread: 0.011, spread_pips: 1.1, spread_label: '1.1p', spark: [154.12, 154.18, 154.25, 154.21, 154.34, 154.39, 154.425] },
        EURJPYc: { symbol: 'EURJPYc', price: 165.310, digits: 3, spread: 0.018, spread_pips: 1.8, spread_label: '1.8p', spark: [165.58, 165.52, 165.49, 165.44, 165.38, 165.35, 165.310] },
        EURUSDc: { symbol: 'EURUSDc', price: 1.07045, digits: 5, spread: 0.00008, spread_pips: 0.8, spread_label: '0.8p', spark: [1.0721, 1.0719, 1.0715, 1.0717, 1.0711, 1.0708, 1.07045] },
      },
      rules: [
        {
          rule_id: 'gotobi_me_long', symbol: 'USDJPYc', side: 'Buy', window_th: '07:30-07:55 TH',
          risk_pct: 1.0, subtype: 'MONTH_END', auto_exit_enabled: true, sl_pct: 0.5,
          active_today: true, shadow_paused: false, pause_reason: '',
          rolling_pf: 2.15, rolling_trades: 14, live_avg_pips: 14.2, baseline_avg_pips: 12.5, status: 'DONE',
        },
        {
          rule_id: 'gotobi_short', symbol: 'USDJPYc', side: 'Sell', window_th: '07:55-09:30 TH',
          risk_pct: 1.0, subtype: 'MONTH_END', auto_exit_enabled: true, sl_pct: 0.5,
          active_today: true, shadow_paused: false, pause_reason: '',
          rolling_pf: 1.62, rolling_trades: 10, live_avg_pips: 7.4, baseline_avg_pips: 6.8, status: 'OPEN',
        },
        {
          rule_id: 'gotobi_eurjpy_me_short', symbol: 'EURJPYc', side: 'Sell', window_th: '07:55-09:30 TH',
          risk_pct: 0.75, subtype: 'MONTH_END', auto_exit_enabled: true, sl_pct: 0.5,
          active_today: true, shadow_paused: false, pause_reason: '',
          rolling_pf: 2.50, rolling_trades: 8, live_avg_pips: 13.8, baseline_avg_pips: 12.7, status: 'OPEN',
        },
        {
          rule_id: 'eur_london_short', symbol: 'EURUSDc', side: 'Sell', window_th: '16:00-20:00 TH',
          risk_pct: 0.9, subtype: 'TUE_WED', auto_exit_enabled: true, sl_pct: 0.5,
          active_today: true, shadow_paused: false, pause_reason: '',
          rolling_pf: 1.78, rolling_trades: 12, live_avg_pips: 8.6, baseline_avg_pips: 7.9, status: 'WAITING',
        },
        {
          rule_id: 'xau_tom_long', symbol: 'XAUUSDc', side: 'Buy', window_th: '09:00-03:00 TH',
          risk_pct: 2.2, subtype: 'TOM_T1_T3', auto_exit_enabled: true, sl_pct: 0.6,
          active_today: false, shadow_paused: false, pause_reason: '',
          rolling_pf: 2.02, rolling_trades: 9, live_avg_pips: 62.0, baseline_avg_pips: 55.0, status: 'OFF_DAY',
        },
      ],
      journal_summary: {
        gotobi_me_long: { live_trades: 14, live_avg_pips: 14.2, baseline_avg_pips: 12.5, rolling_pf: 2.15 },
        gotobi_short: { live_trades: 10, live_avg_pips: 7.4, baseline_avg_pips: 6.8, rolling_pf: 1.62 },
        gotobi_eurjpy_me_short: { live_trades: 8, live_avg_pips: 13.8, baseline_avg_pips: 12.7, rolling_pf: 2.50 },
        eur_london_short: { live_trades: 12, live_avg_pips: 8.6, baseline_avg_pips: 7.9, rolling_pf: 1.78 },
        xau_tom_long: { live_trades: 9, live_avg_pips: 62.0, baseline_avg_pips: 55.0, rolling_pf: 2.02 },
      },
    },
    open_positions: [
      { ticket: 182349102, symbol: 'USDJPYc', side: 'Sell', lot: 0.02, entry: 154.520, sl: 155.293, tp: 0, floating_pnl: 4.90, r_multiple: 0.32 },
      { ticket: 182349108, symbol: 'EURJPYc', side: 'Sell', lot: 0.01, entry: 165.450, sl: 166.277, tp: 0, floating_pnl: 2.85, r_multiple: 0.28 },
    ],
    next_news: [
      { title: 'BOJ Summary of Opinions / Ueda Speaks', currency: 'JPY', impact: 'High', hhmm: '08:50', minutes_until: 65 },
      { title: 'Core PCE Price Index m/m', currency: 'USD', impact: 'High', hhmm: '20:30', minutes_until: 125 },
      { title: 'ECB President Lagarde Speaks', currency: 'EUR', impact: 'High', hhmm: '21:15', minutes_until: 170 },
    ],
    remote_command: 'RUNNING',
    last_message: '4-Sleeve Structural Desk • USDJPYc + EURJPYc Month-End Gotobi Short 2/4 • รอ EURUSDc London 16:00',
    algo_enabled: true,
  },
  botDecisions: [
    { timestamp: '2026-12-30 07:55', symbol: 'EURJPYc', price: 165.450, strategy: 'gotobi_eurjpy_me_short', regime: 'Gotobi', score: 90, news_status: 'CLEAR', action: 'OPEN_SELL', reason: 'Month-End Gotobi Post-Fix Short (07:55–09:30 น.) Auto-Exit' },
    { timestamp: '2026-12-30 07:55', symbol: 'USDJPYc', price: 154.520, strategy: 'gotobi_short', regime: 'Gotobi', score: 90, news_status: 'CLEAR', action: 'OPEN_SELL', reason: 'Gotobi Post-Fix Short (07:55–09:30 น.) Auto-Exit' },
    { timestamp: '2026-12-30 07:30', symbol: 'USDJPYc', price: 154.180, strategy: 'gotobi_me_long', regime: 'Gotobi', score: 90, news_status: 'CLEAR', action: 'OPEN_BUY', reason: 'Month-End Gotobi Pre-Fix Long (07:30–07:55 น.) Auto-Exit' },
  ],
  userMemories: [
    { memory_id: 'MEM_DEMO_1', category: 'health', fact: 'หลีกเลี่ยงคาเฟอีนหลัง 14:00 น. เพื่อให้หลับลึก', source: 'auto', status: 'Active', created_at: '2026-12-27 15:20' },
    { memory_id: 'MEM_DEMO_2', category: 'goal', fact: 'ตั้งเป้าออมเงินสำรองฉุกเฉินอย่างน้อย 15% ต่อรอบเงินเดือน', source: 'manual', status: 'Active', created_at: '2026-12-25 09:00' },
  ],
  crossDomainAlerts: [
    { code: 'BILL_DUE_SOON', domain: 'finance', severity: 'warn', message: 'บิล "ให้ครอบครัว" (฿2,000) ครบกำหนดในอีก 2 วัน' },
  ],
};

const APP_CACHE_VERSION = 'flower-dashboard-v23';
const STORAGE_STEALTH = 'flower_stealth_mode';

const state = {
  mode: 'demo',
  apiUrl: '',
  secret: '',
  detailsCacheVersion: null,
  period: '30',
  financeMonth: '',
  activeTab: 'overview',
  categoryFilter: 'all',
  hideInternalTransfers: true,
  searchQuery: '',
  taskFilter: 'all',
  quickTxType: 'รายจ่าย',
  quickTxCatManual: false,
  quickEvCat: 'work',
  quickEvPriority: 'normal',
  stealthMode: false,
  data: cloneJson(DEMO_DATA),
  charts: {},
  chartSigs: {},
  dirtyTabs: { overview: true, health: true, finance: true, autobot: true },
  renderCtx: null,
  filteredTxCache: [],
  botTickerTimer: null,
  botAutoRefreshTimer: null,
  botDecSymbolFilter: 'ALL',
  eqRange: '30',
  eqBarMode: 'pnl',
  swWaitingWorker: null,
  swUserRequestedReload: false,
  isLoading: false,
  isInitialLoading: false,
  modalStack: [],
  chatHistory: [],
  drawerQuickChips: [
    'สรุปภาพรวมวันนี้',
    'วันนี้มีนัดอะไรบ้าง',
    'สรุปรายจ่ายเดือนนี้',
    'สถานะบอททองตอนนี้',
    'ดูความจำที่บันทึกไว้',
  ],
  speechRec: null,
  isListening: false,
  cmdSelectedIdx: 0,
  cmdFiltered: [],
};

function cloneJson(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function safeGetStorage(key) {
  try { return localStorage.getItem(key) || ''; } catch (e) { return ''; }
}
function safeSetStorage(key, val) {
  try { localStorage.setItem(key, val); } catch (e) {}
}
function safeRemoveStorage(key) {
  try { localStorage.removeItem(key); } catch (e) {}
}

function hapticTap(ms = 10) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(ms);
    }
  } catch (e) {}
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ------------------------------------------------------------------------
   Theme Palette & Unified Obsidian Chart Styling
   ------------------------------------------------------------------------ */
function getThemePalette() {
  const cs = getComputedStyle(document.documentElement);
  const getVar = (name, fb) => (cs.getPropertyValue(name) || '').trim() || fb;
  const accent1 = getVar('--accent-1', '#e5c07b');
  const accent2 = getVar('--accent-2', '#d4a373');
  const accent3 = getVar('--accent-3', '#34d399');
  const accentRgb = getVar('--accent-rgb', '229, 192, 123');
  const accent2Rgb = getVar('--accent-2-rgb', '212, 163, 115');
  const accent3Rgb = getVar('--accent-3-rgb', '52, 211, 153');
  const tooltipBg = getVar('--tooltip-bg', 'rgba(11, 17, 32, 0.94)');
  return {
    accent1,
    accent2,
    accent3,
    accentRgb,
    accent2Rgb,
    accent3Rgb,
    tooltipBg,
    tooltipBorder: `rgba(${accentRgb}, 0.36)`,
    gridColor: 'rgba(148, 163, 184, 0.11)',
    tickColor: '#94a3b8',
    legendColor: '#cbd5e1',
  };
}

function getChartTooltipOptions(extraCallbacks = {}) {
  const pal = getThemePalette();
  return {
    backgroundColor: pal.tooltipBg,
    borderColor: pal.tooltipBorder,
    borderWidth: 1,
    titleColor: '#f8fafc',
    bodyColor: '#e2e8f0',
    padding: 10,
    cornerRadius: 10,
    displayColors: true,
    boxPadding: 4,
    callbacks: extraCallbacks,
  };
}

/* ------------------------------------------------------------------------
   Semantic Obsidian Glass Toast with Interactive Undo
   ------------------------------------------------------------------------ */
let toastTimer = null;
let toastActionCallback = null;

function hideToast() {
  const el = document.getElementById('toast');
  if (!el) return;
  el.classList.remove('toast-visible');
  el.classList.add('toast-hidden');
  toastActionCallback = null;
}

function showToast(msg, optsOrDuration = 3000) {
  const el = document.getElementById('toast');
  const iconEl = document.getElementById('toastIcon');
  const textEl = document.getElementById('toastText');
  const actionBtn = document.getElementById('toastActionBtn');
  if (!el || !textEl) return;

  const opts = typeof optsOrDuration === 'number'
    ? { duration: optsOrDuration, type: 'info' }
    : (optsOrDuration && typeof optsOrDuration === 'object' ? optsOrDuration : {});
  const type = opts.type || (/ไม่สำเร็จ|ผิดพลาด|ลบไม่/.test(String(msg)) ? 'error' : (/เรียบร้อย|สำเร็จ|✅/.test(String(msg)) ? 'success' : (/ออฟไลน์|เตือน|⚠️/.test(String(msg)) ? 'warn' : 'info')));
  const durationMs = Number(opts.duration) || (opts.actionLabel ? 5200 : 3000);

  el.classList.remove('toast-success', 'toast-info', 'toast-warn', 'toast-error', 'toast-hidden');
  el.classList.add('toast-' + type, 'toast-visible');

  const iconMap = {
    success: '<span class="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">✓</span>',
    info: '<span class="accent-icon-badge inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px]">✦</span>',
    warn: '<span class="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/20 text-amber-300">!</span>',
    error: '<span class="inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-500/20 text-rose-300">✕</span>',
  };
  if (iconEl) iconEl.innerHTML = iconMap[type] || iconMap.info;
  textEl.textContent = String(msg || '');

  toastActionCallback = typeof opts.onAction === 'function' ? opts.onAction : null;
  if (actionBtn) {
    if (opts.actionLabel && toastActionCallback) {
      actionBtn.textContent = opts.actionLabel;
      actionBtn.classList.remove('hidden');
    } else {
      actionBtn.classList.add('hidden');
    }
  }

  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, durationMs);
}
window.showToast = showToast;

/* ------------------------------------------------------------------------
   Glassmorphic Async Confirmation Modal (Replaces ALL native confirm())
   ------------------------------------------------------------------------ */
let confirmResolver = null;

function resolveConfirmModal(accepted) {
  closeModal('confirmModal');
  if (confirmResolver) {
    const fn = confirmResolver;
    confirmResolver = null;
    fn(Boolean(accepted));
  }
}

function showConfirmModal({ title = 'ยืนยันการดำเนินการ', message = '', confirmLabel = 'ยืนยัน', cancelLabel = 'ยกเลิก', danger = false } = {}) {
  return new Promise((resolve) => {
    if (confirmResolver) confirmResolver(false);
    confirmResolver = resolve;
    const titleEl = document.getElementById('confirmTitle');
    const msgEl = document.getElementById('confirmMessage');
    const okBtn = document.getElementById('confirmOkBtn');
    const cancelBtn = document.getElementById('confirmCancelBtn');
    const iconWrap = document.getElementById('confirmIconWrap');

    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;
    if (cancelBtn) cancelBtn.textContent = cancelLabel;
    if (okBtn) {
      okBtn.textContent = confirmLabel;
      okBtn.className = danger
        ? 'rounded-xl border border-rose-400/50 bg-rose-500 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-400 transition'
        : 'btn-theme-primary rounded-xl px-4 py-2 text-xs font-semibold';
    }
    if (iconWrap) {
      iconWrap.className = danger
        ? 'mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-500/40 bg-rose-500/15 text-rose-300'
        : 'accent-icon-badge mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl';
    }
    openModal('confirmModal');
    hapticTap(10);
    setTimeout(() => { if (okBtn) okBtn.focus(); }, 30);
  });
}

/* ------------------------------------------------------------------------
   Rich Empty State Helper
   ------------------------------------------------------------------------ */
function renderEmptyState({ icon = 'inbox', title = 'ยังไม่มีข้อมูล', subtitle = '', actionLabel = '', actionAttr = '' } = {}) {
  const btnHtml = actionLabel && actionAttr
    ? `<button type="button" ${actionAttr} class="btn-theme-soft mt-2.5 inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold">${escapeHtml(actionLabel)}</button>`
    : '';
  return `<div class="flex flex-col items-center justify-center px-3 py-5 text-center">
    <span class="mb-1.5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-400">
      <i data-lucide="${escapeHtml(icon)}" class="h-4 w-4"></i>
    </span>
    <p class="text-xs font-semibold text-slate-300">${escapeHtml(title)}</p>
    ${subtitle ? `<p class="mt-0.5 text-[11.5px] text-slate-500">${escapeHtml(subtitle)}</p>` : ''}
    ${btnHtml}
  </div>`;
}

/* ------------------------------------------------------------------------
   7-Day Mini Sparkline SVG Generator
   ------------------------------------------------------------------------ */
function renderMiniSparklineSvg(values, strokeColor, fillRgba, emptyLabel = 'รอข้อมูลครบ 2 วัน') {
  const nums = (Array.isArray(values) ? values : []).map((v) => Number(v)).filter((n) => Number.isFinite(n));
  if (nums.length < 2) {
    return `<div class="flex h-7 items-center justify-center text-[11px] text-slate-500">${escapeHtml(emptyLabel)}</div>`;
  }
  const w = 160;
  const h = 28;
  const padX = 4;
  const padY = 4;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const span = max - min || 1;
  const pts = nums.map((v, i) => {
    const x = padX + (i / (nums.length - 1)) * (w - padX * 2);
    const y = h - padY - ((v - min) / span) * (h - padY * 2);
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });
  const linePath = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  const areaPath = `${linePath} L${pts[pts.length - 1][0]},${h} L${pts[0][0]},${h} Z`;
  const last = pts[pts.length - 1];
  return `<svg class="h-7 w-full overflow-visible" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <path d="${areaPath}" fill="${fillRgba}"></path>
    <path d="${linePath}" fill="none" stroke="${strokeColor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
    <circle cx="${last[0]}" cy="${last[1]}" r="2.6" fill="${strokeColor}"></circle>
  </svg>`;
}

/* ------------------------------------------------------------------------
   Safe Lightweight Markdown Formatter (XSS-Escaped)
   ------------------------------------------------------------------------ */
function formatFlowerMarkdown(rawText) {
  const safe = escapeHtml(String(rawText || '').trim());
  if (!safe) return '';
  const applyInline = (s) => s
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  const lines = safe.split(/\r?\n/);
  let html = '';
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
      if (inList) { html += '</ul>'; inList = false; }
      continue;
    }
    const bulletMatch = line.match(/^(?:[-•*]|\d+\.)\s+(.*)$/);
    if (bulletMatch) {
      if (!inList) { html += '<ul>'; inList = true; }
      html += `<li>${applyInline(bulletMatch[1])}</li>`;
    } else {
      if (inList) { html += '</ul>'; inList = false; }
      html += `<p>${applyInline(line)}</p>`;
    }
  }
  if (inList) html += '</ul>';
  return html;
}

function formatBaht(num) {
  return Number(num || 0).toLocaleString('th-TH', { maximumFractionDigits: 0 }) + ' ฿';
}
function formatBahtExact(num) {
  return Number(num || 0).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ฿';
}
function formatUsd(num) {
  const n = Number(num || 0);
  const sign = n > 0 ? '+' : (n < 0 ? '-' : '');
  return sign + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function isCentPairOrRow(row) {
  if (!row) return false;
  if (row.is_cent === true || String(row.currency || '').toUpperCase() === 'USC') return true;
  const p = String(row.pair || row.symbol || '');
  return /c$/i.test(p.trim());
}
function formatTradePnlHtml(row) {
  const usdVal = Number(row.pnl_usd || 0);
  const isCent = isCentPairOrRow(row);
  const cls = usdVal >= 0 ? 'text-emerald-400' : 'text-rose-400';
  if (isCent) {
    const usc = usdVal * 100;
    const sign = usc > 0 ? '+' : (usc < 0 ? '-' : '');
    return `<span class="sensitive-val font-semibold ${cls}">${sign}${Math.abs(usc).toFixed(1)} USC</span>` +
           `<span class="sensitive-val block text-[11px] text-slate-400">(${formatUsd(usdVal)})</span>`;
  }
  return `<span class="sensitive-val font-semibold ${cls}">${formatUsd(usdVal)}</span>`;
}
function formatPairPrice(pair, val) {
  if (val === null || val === undefined || val === '' || isNaN(Number(val))) return '-';
  const up = String(pair || '').toUpperCase();
  const dec = (up.includes('XAU') || up.includes('GOLD')) ? 2 : (up.includes('JPY') ? 3 : 5);
  return Number(val).toFixed(dec);
}

function parseIsoOrThDate(raw) {
  if (!raw) return null;
  if (raw instanceof Date) return isNaN(raw.getTime()) ? null : raw;
  const s = String(raw).trim();
  if (!s) return null;
  if (/(Z|[+-]\d{2}:?\d{2})$/i.test(s)) {
    const dt = new Date(s.replace(' ', 'T'));
    return isNaN(dt.getTime()) ? null : dt;
  }
  if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?$/.test(s)) {
    const dt = new Date(s.replace(' ', 'T') + '+07:00');
    return isNaN(dt.getTime()) ? null : dt;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    const dt = new Date(s + 'T00:00:00+07:00');
    return isNaN(dt.getTime()) ? null : dt;
  }
  const fallback = new Date(s);
  return isNaN(fallback.getTime()) ? null : fallback;
}

function formatRelativeTh(raw) {
  const dt = parseIsoOrThDate(raw);
  if (!dt) return '-';
  const diffSec = Math.floor((Date.now() - dt.getTime()) / 1000);
  if (diffSec < 0) return 'กำลังจะถึง';
  if (diffSec < 60) return 'เมื่อสักครู่';
  const min = Math.floor(diffSec / 60);
  if (min < 60) return min + ' นาทีที่แล้ว';
  const hr = Math.floor(min / 60);
  if (hr < 24) return hr + ' ชม. ' + (min % 60) + ' น. ที่แล้ว';
  const d = Math.floor(hr / 24);
  return d + ' วันที่แล้ว';
}

function formatBangkokYmd(dateObj) {
  if (!dateObj) return '';
  const dt = dateObj instanceof Date ? dateObj : parseIsoOrThDate(dateObj);
  if (!dt || isNaN(dt.getTime())) return '';
  try {
    const formatted = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Bangkok',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(dt);
    if (/^\d{4}-\d{2}-\d{2}$/.test(formatted)) return formatted;
  } catch (e) {}
  const bkk = new Date(dt.getTime() + 7 * 3600 * 1000);
  const y = bkk.getUTCFullYear();
  const m = String(bkk.getUTCMonth() + 1).padStart(2, '0');
  const d = String(bkk.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatBangkokHm(dateObj) {
  if (!dateObj) return '';
  const dt = dateObj instanceof Date ? dateObj : parseIsoOrThDate(dateObj);
  if (!dt || isNaN(dt.getTime())) return '';
  try {
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Bangkok',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(dt).replace(/^24:/, '00:');
    if (/^\d{2}:\d{2}$/.test(formatted)) return formatted;
  } catch (e) {}
  const bkk = new Date(dt.getTime() + 7 * 3600 * 1000);
  return `${String(bkk.getUTCHours()).padStart(2, '0')}:${String(bkk.getUTCMinutes()).padStart(2, '0')}`;
}

function getBangkokHour() {
  const hm = formatBangkokHm(new Date());
  const h = Number((hm || '12:00').split(':')[0]);
  return Number.isFinite(h) ? h : 12;
}

function shortDate(iso) {
  if (!iso) return '-';
  const s = String(iso).slice(0, 10);
  const parts = s.split('-');
  return parts.length === 3 ? parts[2] + '/' + parts[1] : iso;
}

function getTodayIso() {
  return formatBangkokYmd(new Date());
}

function sortByDateAsc(items, key = 'date') {
  return [...(Array.isArray(items) ? items : [])].sort((a, b) =>
    String((a && a[key]) || '').localeCompare(String((b && b[key]) || ''))
  );
}

function isInternalTx(t) {
  const c = String((t && t.category) || '').trim();
  return c === 'โอนภายใน/พักเงิน' || c === 'ยอดยกมา' || c === 'ปรับยอดบัญชี';
}

const THAI_SHORT_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const OFFICIAL_CGD_PAYDAYS = {
  '2025-12': '2025-12-25',
  '2026-01': '2026-01-27', '2026-02': '2026-02-24', '2026-03': '2026-03-26', '2026-04': '2026-04-27',
  '2026-05': '2026-05-26', '2026-06': '2026-06-25', '2026-07': '2026-07-23', '2026-08': '2026-08-26',
  '2026-09': '2026-09-25', '2026-10': '2026-10-27', '2026-11': '2026-11-25', '2026-12': '2026-12-25',
  '2027-01': '2027-01-26', '2027-02': '2027-02-23', '2027-03': '2027-03-26', '2027-04': '2027-04-27',
  '2027-05': '2027-05-26', '2027-06': '2027-06-25', '2027-07': '2027-07-26', '2027-08': '2027-08-26',
  '2027-09': '2027-09-27', '2027-10': '2027-10-26', '2027-11': '2027-11-25', '2027-12': '2027-12-27',
};
const THAI_FIXED_HOLIDAYS_MD = new Set([
  '01-01', '04-06', '04-13', '04-14', '04-15', '05-01', '05-04',
  '06-03', '07-28', '08-12', '10-13', '10-23', '12-05', '12-10', '12-31',
]);

function pad2(n) { return String(Number(n) || 0).padStart(2, '0'); }
function shiftYearMonth(ym, delta) {
  const m = String(ym || '').trim().match(/^(\d{4})-(\d{2})$/);
  if (!m) return String(ym || '').trim();
  const dt = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1 + (Number(delta) || 0), 1));
  return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}`;
}
function addDaysYmd(ymd, delta) {
  const m = String(ymd || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return String(ymd || '').trim();
  const dt = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + (Number(delta) || 0)));
  return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
}
function diffDaysYmd(startYmd, endYmd) {
  const s = String(startYmd || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const e = String(endYmd || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!s || !e) return 0;
  const t1 = Date.UTC(Number(s[1]), Number(s[2]) - 1, Number(s[3]));
  const t2 = Date.UTC(Number(e[1]), Number(e[2]) - 1, Number(e[3]));
  return Math.round((t2 - t1) / 86400000);
}
function daysInCalMonth(ym) {
  const m = String(ym || '').trim().match(/^(\d{4})-(\d{2})$/);
  if (!m) return 30;
  return new Date(Date.UTC(Number(m[1]), Number(m[2]), 0)).getUTCDate() || 30;
}
function formatThaiDayMonth(ymd) {
  const m = String(ymd || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return String(ymd || '');
  return `${Number(m[3])} ${THAI_SHORT_MONTHS[Number(m[2]) - 1] || m[2]}`;
}
function formatThaiCycleShortTitle(cycleId) {
  const m = String(cycleId || '').trim().match(/^(\d{4})-(\d{2})$/);
  if (!m) return `รอบ ${cycleId || ''}`;
  const beShort = String((Number(m[1]) + 543) % 100).padStart(2, '0');
  return `รอบ ${THAI_SHORT_MONTHS[Number(m[2]) - 1] || m[2]} ${beShort}`;
}
function computeThaiCivilServantPayday(ym) {
  const m = String(ym || '').trim().match(/^(\d{4})-(\d{2})$/);
  if (!m) return '';
  const yr = Number(m[1]);
  const mo = Number(m[2]);
  const lastDay = daysInCalMonth(ym);
  let biz = 0;
  for (let d = lastDay; d >= 1; d--) {
    const dow = new Date(Date.UTC(yr, mo - 1, d)).getUTCDay();
    const md = `${pad2(mo)}-${pad2(d)}`;
    if (dow === 0 || dow === 6 || THAI_FIXED_HOLIDAYS_MD.has(md)) continue;
    biz++;
    if (biz === 4) return `${yr}-${pad2(mo)}-${pad2(d)}`;
  }
  return `${yr}-${pad2(mo)}-25`;
}
function detectSalaryPaydayFromTx(ym, allTxs) {
  const list = Array.isArray(allTxs) ? allTxs : (state.data && state.data.transactions) || [];
  const prefix = `${ym}-`;
  const nonSalaryRe = /(สหกรณ์|ปันผล|โบนัส|ตกเบิก|ค่าตอบแทนพิเศษ)/i;
  let best = null;
  for (let i = 0; i < list.length; i++) {
    const t = list[i];
    if (!t || t.type !== 'รายรับ') continue;
    if (String(t.category || '').trim() !== 'เงินเดือน') continue;
    const dStr = String(t.date || '').trim().slice(0, 10);
    if (!dStr.startsWith(prefix)) continue;
    const dayNum = Number(dStr.slice(8, 10));
    if (!Number.isFinite(dayNum) || dayNum < 20 || dayNum > 31) continue;
    const item = String(t.item || '').trim();
    const note = String(t.note || '').trim();
    if (nonSalaryRe.test(`${item} ${note}`) && !item.includes('เงินเดือน')) continue;
    const amt = Number(t.amount) || 0;
    if (amt <= 0) continue;
    if (!best || amt > best.amount || (amt === best.amount && dStr < best.date)) {
      best = { date: dStr, amount: amt };
    }
  }
  return best;
}
function resolvePaydayForCalMonth(ym, allTxs) {
  const pc = (state.data && state.data.payCycles) || {};
  const overrides = pc.manualOverrides || {};
  const serverMap = pc.paydays || {};
  if (overrides[ym]) {
    return { ym, payday: overrides[ym], source: 'manual', note: 'กำหนดเอง' };
  }
  if (serverMap[ym] && serverMap[ym].source === 'manual' && serverMap[ym].payday) {
    return { ym, payday: serverMap[ym].payday, source: 'manual', note: serverMap[ym].note || 'กำหนดเอง' };
  }
  const detected = detectSalaryPaydayFromTx(ym, allTxs);
  if (detected && detected.date) {
    return { ym, payday: detected.date, source: 'detected', note: 'ตรวจจับจากสลิปเงินเดือนจริง' };
  }
  if (serverMap[ym] && serverMap[ym].payday) {
    return { ym, payday: serverMap[ym].payday, source: serverMap[ym].source || 'official_cgd', note: serverMap[ym].note || 'ปฏิทินกรมบัญชีกลาง' };
  }
  if (OFFICIAL_CGD_PAYDAYS[ym]) {
    return { ym, payday: OFFICIAL_CGD_PAYDAYS[ym], source: 'official_cgd', note: `กรมบัญชีกลาง ${Number(ym.slice(0, 4)) + 543}` };
  }
  return { ym, payday: computeThaiCivilServantPayday(ym), source: 'computed_workday', note: 'คำนวณ 3 วันทำการก่อนสิ้นเดือน' };
}
function getCycleAnchorYmd() {
  return state.mode === 'demo' ? formatBangkokYmd(getSharedAnchorDate()) : getTodayIso();
}
function getPayCycleForDate(dateStr, allTxs) {
  const cleanDate = /^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || '').slice(0, 10))
    ? String(dateStr).slice(0, 10)
    : getCycleAnchorYmd();
  const calYm = cleanDate.slice(0, 7);
  const thisPayday = resolvePaydayForCalMonth(calYm, allTxs).payday;
  const cycleId = cleanDate >= thisPayday ? shiftYearMonth(calYm, 1) : calYm;
  return getPayCycleInfo(cycleId, allTxs);
}
function getCurrentPayCycleId(allTxs) {
  return getPayCycleForDate(getCycleAnchorYmd(), allTxs).cycle_id;
}
function getPayCycleInfo(cycleId, allTxs) {
  const todayStr = getCycleAnchorYmd();
  const cid = /^\d{4}-\d{2}$/.test(String(cycleId || '').trim())
    ? String(cycleId).trim()
    : getCurrentPayCycleId(allTxs);
  const prevYm = shiftYearMonth(cid, -1);
  const startRes = resolvePaydayForCalMonth(prevYm, allTxs);
  const endPayRes = resolvePaydayForCalMonth(cid, allTxs);
  const startDate = startRes.payday;
  const nextPayday = endPayRes.payday;
  const endDate = addDaysYmd(nextPayday, -1);
  const daysInCycle = Math.max(1, diffDaysYmd(startDate, endDate) + 1);
  let dayOfCycle;
  let isCurrent = false;
  let isPast = false;
  let isFuture = false;
  if (todayStr < startDate) {
    dayOfCycle = 0;
    isFuture = true;
  } else if (todayStr > endDate) {
    dayOfCycle = daysInCycle;
    isPast = true;
  } else {
    dayOfCycle = Math.max(1, diffDaysYmd(startDate, todayStr) + 1);
    isCurrent = true;
  }
  const remainingDays = isCurrent ? Math.max(0, daysInCycle - dayOfCycle) : (isFuture ? daysInCycle : 0);
  const progressPct = Math.min(100, Math.max(0, Math.round((dayOfCycle / daysInCycle) * 100)));
  const shortTitle = formatThaiCycleShortTitle(cid);
  const shortRange = `${formatThaiDayMonth(startDate)} – ${formatThaiDayMonth(endDate)}`;
  return {
    cycle_id: cid,
    start_date: startDate,
    end_date: endDate,
    next_payday: nextPayday,
    days_in_cycle: daysInCycle,
    day_of_cycle: dayOfCycle,
    remaining_days: remainingDays,
    progress_pct: progressPct,
    is_current: isCurrent,
    is_past: isPast,
    is_future: isFuture,
    start_ym: prevYm,
    start_source: startRes.source,
    end_source: endPayRes.source,
    short_title: shortTitle,
    short_range: shortRange,
    label: `${shortTitle} (${shortRange})`,
  };
}
function resolveBillDueDateInCycle(dueDay, cycle) {
  const day = Math.min(31, Math.max(1, Number(dueDay) || 1));
  if (!cycle || !cycle.start_date || !cycle.end_date) {
    const ym = getCurrentYearMonth();
    return `${ym}-${pad2(Math.min(day, daysInCalMonth(ym)))}`;
  }
  const startYm = cycle.start_date.slice(0, 7);
  const cand1 = `${startYm}-${pad2(Math.min(day, daysInCalMonth(startYm)))}`;
  if (cand1 >= cycle.start_date && cand1 <= cycle.end_date) return cand1;
  const endYm = cycle.end_date.slice(0, 7);
  const cand2 = `${endYm}-${pad2(Math.min(day, daysInCalMonth(endYm)))}`;
  if (cand2 >= cycle.start_date && cand2 <= cycle.end_date) return cand2;
  return day >= Number(cycle.start_date.slice(8, 10)) ? cycle.start_date : cycle.end_date;
}
function getPaydaySourceLabel(source) {
  if (source === 'manual') return { text: 'กำหนดเอง', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/35' };
  if (source === 'detected') return { text: 'ตรวจจับจากสลิปจริง', cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/35' };
  if (source === 'official_cgd') return { text: 'ปฏิทินกรมบัญชีกลาง', cls: 'bg-sky-500/15 text-sky-300 border-sky-500/30' };
  return { text: 'คำนวณวันทำการ', cls: 'bg-slate-800 text-slate-300 border-slate-700' };
}
function getCurrentYearMonth() {
  return formatBangkokYmd(new Date()).slice(0, 7);
}
function getPrevYearMonth(ym) {
  if (!ym || ym === 'all' || !/^\d{4}-\d{2}$/.test(ym)) return null;
  return shiftYearMonth(ym, -1);
}
function formatThaiMonth(ym) {
  if (!ym || ym === 'all') return 'ทุกรอบ (ทั้งหมด)';
  if (!/^\d{4}-\d{2}$/.test(String(ym))) return ym;
  return getPayCycleInfo(ym).label;
}

function getSharedAnchorDate() {
  if (state.mode === 'live') {
    const todayBkk = parseIsoOrThDate(formatBangkokYmd(new Date()));
    if (todayBkk) return todayBkk;
  }
  const allDates = []
    .concat((state.data.lifeLogs || []).map((x) => x.date))
    .concat((state.data.transactions || []).map((x) => x.date))
    .concat((state.data.trades || []).map((x) => x.date))
    .filter(Boolean)
    .sort();
  if (allDates.length) {
    const dt = parseIsoOrThDate(allDates[allDates.length - 1]);
    if (dt) return dt;
  }
  return new Date();
}

function filterByPeriod(items, anchorDate) {
  const sorted = sortByDateAsc(items, 'date');
  if (state.period === 'all' || !sorted.length) return sorted;
  const days = Number(state.period) || 30;
  const anchor = anchorDate && !isNaN(anchorDate.getTime()) ? anchorDate : getSharedAnchorDate();
  const cutoff = new Date(anchor.getTime() - (days - 1) * 86400000);
  return sorted.filter((it) => {
    const d = parseIsoOrThDate(it.date);
    return !d || d >= cutoff;
  });
}

function destroyChart(id) {
  if (state.charts[id]) {
    state.charts[id].destroy();
    delete state.charts[id];
    delete state.chartSigs[id];
  }
}

// In-place Chart.js updater (avoids destroy+recreate churn on theme/data refresh)
function upsertChart(id, canvasEl, config, signature = '') {
  if (!canvasEl || !window.Chart) return null;
  const existing = state.charts[id];
  const sig = `${config.type}|${signature}`;
  if (existing && existing.canvas === canvasEl && state.chartSigs[id] === sig) {
    existing.data.labels = config.data.labels;
    existing.data.datasets = config.data.datasets;
    existing.options = config.options;
    existing.update('none');
    return existing;
  }
  destroyChart(id);
  state.charts[id] = new Chart(canvasEl, config);
  state.chartSigs[id] = sig;
  return state.charts[id];
}

// Scoped Lucide Icon Hydration (scans only the updated subtree!)
function refreshIcons(rootEl) {
  if (!window.lucide) return;
  try {
    if (rootEl && rootEl instanceof Element) {
      if (!rootEl.querySelector('[data-lucide]')) return;
      lucide.createIcons({ root: rootEl });
    } else {
      lucide.createIcons();
    }
  } catch (e) {}
}

function debounce(fn, waitMs) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), waitMs);
  };
}

async function withSubmitLock(btnOrForm, asyncFn, loadingLabel) {
  if (!btnOrForm || typeof asyncFn !== 'function') return;
  if (btnOrForm.dataset && btnOrForm.dataset.submitLocked === '1') return;
  const isForm = btnOrForm.tagName === 'FORM';
  const btn = isForm
    ? (btnOrForm.querySelector('button[type="submit"], input[type="submit"]') || btnOrForm.querySelector('button:not([type="button"])'))
    : btnOrForm;
  if (btn && btn.disabled) return;

  if (btnOrForm.dataset) btnOrForm.dataset.submitLocked = '1';
  let prevHtml = null;
  let prevValue = null;
  if (btn) {
    btn.disabled = true;
    btn.classList.add('opacity-60', 'cursor-not-allowed');
    btn.setAttribute('aria-busy', 'true');
    const label = loadingLabel || 'กำลังบันทึก...';
    if (btn.tagName === 'INPUT') {
      prevValue = btn.value;
      btn.value = label;
    } else {
      prevHtml = btn.innerHTML;
      btn.textContent = label;
    }
  }
  try {
    return await asyncFn();
  } finally {
    if (btnOrForm.dataset) delete btnOrForm.dataset.submitLocked;
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('opacity-60', 'cursor-not-allowed');
      btn.removeAttribute('aria-busy');
      if (btn.tagName === 'INPUT' && prevValue !== null) {
        btn.value = prevValue;
      } else if (prevHtml !== null) {
        btn.innerHTML = prevHtml;
      }
    }
  }
}

// CSV Formula Injection Neutralization + RFC4180 quoting
function csvCellSafe(v) {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}
function downloadCsv(filename, headers, rows) {
  const csvLines = [headers.map(csvCellSafe).join(',')].concat(rows.map((r) => r.map(csvCellSafe).join(',')));
  const blob = new Blob(['\uFEFF' + csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ------------------------------------------------------------------------
   Privacy / Stealth Mode (1-Tap Financial Blur)
   ------------------------------------------------------------------------ */
function applyStealthMode(enabled, notify = false) {
  state.stealthMode = Boolean(enabled);
  document.body.classList.toggle('stealth-mode', state.stealthMode);
  safeSetStorage(STORAGE_STEALTH, state.stealthMode ? '1' : '0');

  const btn = document.getElementById('stealthToggleBtn');
  if (btn) {
    btn.classList.toggle('is-active', state.stealthMode);
    btn.setAttribute('aria-pressed', state.stealthMode ? 'true' : 'false');
    btn.title = state.stealthMode ? 'โหมดส่วนตัว: เปิดอยู่ — คลิกเพื่อแสดงตัวเลข (P)' : 'โหมดส่วนตัว: ซ่อนตัวเลขการเงิน (P)';
    btn.innerHTML = `<i id="stealthIcon" data-lucide="${state.stealthMode ? 'eye-off' : 'eye'}" class="h-4 w-4"></i>`;
    refreshIcons(btn);
  }
  if (notify) {
    hapticTap(10);
    showToast(state.stealthMode ? 'เปิดโหมดส่วนตัว (ซ่อนตัวเลขการเงิน) 🔒' : 'แสดงตัวเลขการเงินปกติแล้ว 👁️', { type: 'info', duration: 2000 });
  }
}

/* ------------------------------------------------------------------------
   Offline Queue UI & Inspector Modal
   ------------------------------------------------------------------------ */
const OFFLINE_ACTION_LABELS = {
  tx_add: 'บันทึกรายการเงิน',
  tx_update: 'แก้ไขรายการเงิน',
  tx_delete: 'ลบรายการเงิน',
  task_add: 'เพิ่มงานใหม่',
  task_update: 'แก้ไขงาน',
  task_toggle: 'เปลี่ยนสถานะงาน',
  task_delete: 'ลบงาน',
  event_add: 'สร้างนัดหมาย',
  event_delete: 'ลบนัดหมาย',
  budget_upsert: 'ตั้งงบประมาณ',
  recurring_upsert: 'บันทึกบิลประจำ',
  recurring_toggle: 'สลับสถานะบิลประจำ',
  recurring_pay: 'จ่ายบิลประจำ',
  recurring_delete: 'ลบบิลประจำ',
  memory_add: 'บันทึกความจำ AI',
  memory_delete: 'ลบความจำ AI',
};

function summarizeQueuedItem(item) {
  const p = (item && item.payload) || {};
  const parts = [];
  if (p.item) parts.push(p.item);
  if (p.title) parts.push(p.title);
  if (p.name) parts.push(p.name);
  if (p.category && !parts.length) parts.push(p.category);
  if (p.amount != null) parts.push(formatBahtExact(p.amount));
  if (p.monthly_limit != null) parts.push('งบ ' + formatBaht(p.monthly_limit));
  if (p.status) parts.push('→ ' + p.status);
  if (p.bill_id && !parts.length) parts.push(p.bill_id);
  if (p.task_id && !parts.length) parts.push(p.task_id);
  return parts.join(' • ') || JSON.stringify(p).slice(0, 60);
}

function renderOfflineQueueModal() {
  const listEl = document.getElementById('offlineQueueList');
  if (!listEl || !window.FlowerOfflineQueue) return;
  const items = window.FlowerOfflineQueue.loadQueue();
  if (!items.length) {
    listEl.innerHTML = renderEmptyState({ icon: 'check-circle-2', title: 'ไม่มีรายการรอซิงก์', subtitle: 'ข้อมูลทั้งหมดซิงก์เรียบร้อยแล้ว' });
    refreshIcons(listEl);
    return;
  }
  listEl.innerHTML = items.map((item) => {
    const label = OFFLINE_ACTION_LABELS[item.action] || item.action;
    const summary = summarizeQueuedItem(item);
    const ago = formatRelativeTh(item.queuedAt);
    return `<div class="flex items-center justify-between gap-2 py-2.5">
      <div class="min-w-0">
        <div class="flex items-center gap-1.5">
          <span class="rounded bg-amber-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-amber-200">${escapeHtml(label)}</span>
          <span class="text-[11px] text-slate-500">${escapeHtml(ago)}</span>
        </div>
        <p class="mt-1 truncate text-xs text-slate-200">${escapeHtml(summary)}</p>
      </div>
      <button type="button" data-oq-remove="${escapeHtml(item.id)}" title="ลบออกจากคิว" class="shrink-0 rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300">
        <i data-lucide="trash-2" class="h-4 w-4"></i>
      </button>
    </div>`;
  }).join('');
  listEl.querySelectorAll('[data-oq-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-oq-remove');
      if (window.FlowerOfflineQueue.removeById(id)) {
        updateOfflineQueueUI();
        renderOfflineQueueModal();
        showToast('ลบรายการออกจากคิวออฟไลน์แล้ว', { type: 'info' });
      }
    });
  });
  refreshIcons(listEl);
}

function updateOfflineQueueUI() {
  const btn = document.getElementById('offlineQueueBtn');
  const cntEl = document.getElementById('offlineQueueCount');
  if (!btn || !cntEl || !window.FlowerOfflineQueue) return;
  const cnt = window.FlowerOfflineQueue.getCount();
  btn.classList.toggle('hidden', cnt === 0);
  btn.classList.toggle('inline-flex', cnt > 0);
  cntEl.textContent = `รอซิงก์ ${cnt}`;
}

async function flushOfflineQueue(silent = false) {
  if (!window.FlowerOfflineQueue || state.mode === 'demo' || !state.apiUrl || !state.secret) return { flushed: 0, remaining: 0 };
  const before = window.FlowerOfflineQueue.getCount();
  if (!before) return { flushed: 0, remaining: 0 };
  const res = await window.FlowerOfflineQueue.flush(sendDashboardAction);
  updateOfflineQueueUI();
  if (res.flushed > 0) {
    if (!silent) showToast(`ซิงก์คิวออฟไลน์สำเร็จ ${res.flushed} รายการ ✅`, { type: 'success' });
    fetchLiveData(true);
  } else if (res.offline && !silent) {
    showToast('ยังออฟไลน์อยู่ — จะซิงก์อัตโนมัติเมื่อเน็ตกลับมา', { type: 'warn' });
  }
  return res;
}

/* ------------------------------------------------------------------------
   Canonical Contract #12 API Helper + True Optimistic UI
   ------------------------------------------------------------------------ */
async function sendDashboardAction(action, payload = {}, opts = {}) {
  const useLive = state.mode !== 'demo' && state.apiUrl && state.secret;
  if (!useLive && !opts.forceLive) {
    return simulateDemoAction(action, payload);
  }
  const canQueue = !opts.skipOfflineQueue && !opts.forceLive && window.FlowerOfflineQueue && window.FlowerOfflineQueue.isQueueable(action);
  if (canQueue && typeof navigator !== 'undefined' && navigator.onLine === false) {
    const q = window.FlowerOfflineQueue.enqueue(action, payload);
    if (!opts.skipLocalMutation) {
      applyLocalMutation(action, payload, { pendingSync: true, queueItemId: q.item && q.item.id });
    }
    updateOfflineQueueUI();
    return { status: 'ok', queued: true, queueCount: q.count, queueItemId: q.item && q.item.id };
  }
  const url = opts.apiUrl || state.apiUrl;
  const secret = opts.secret || state.secret;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), opts.timeoutMs || 20000);
  const t0 = performance.now();
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ source: 'dashboard_action', secret, action, payload }),
      signal: controller.signal,
    });
    const latencyMs = Math.round(performance.now() - t0);
    if (!res.ok) return { status: 'error', error: 'HTTP ' + res.status, latencyMs };
    const json = await res.json();
    json._latencyMs = latencyMs;
    return json;
  } catch (err) {
    if (canQueue) {
      const q = window.FlowerOfflineQueue.enqueue(action, payload);
      if (!opts.skipLocalMutation) {
        applyLocalMutation(action, payload, { pendingSync: true, queueItemId: q.item && q.item.id });
      }
      updateOfflineQueueUI();
      return { status: 'ok', queued: true, queueCount: q.count, queueItemId: q.item && q.item.id };
    }
    return { status: 'error', _networkError: true, error: err && err.name === 'AbortError' ? 'หมดเวลาเชื่อมต่อ' : 'ไม่สามารถเชื่อมต่อได้' };
  } finally {
    clearTimeout(timeoutId);
  }
}

// True 0ms Optimistic UI wrapper with rollback on server rejection
async function sendOptimisticAction(action, payload = {}, opts = {}) {
  const isLive = state.mode !== 'demo' && state.apiUrl && state.secret;
  if (!isLive) {
    const r = await sendDashboardAction(action, payload, opts);
    renderAll();
    return r;
  }
  const snapshot = cloneJson(state.data);
  applyLocalMutation(action, payload, { pendingSync: false });
  renderAll();

  const res = await sendDashboardAction(action, payload, Object.assign({}, opts, { skipLocalMutation: true }));
  if (res && res.status === 'ok') {
    if (res.queued) {
      // Restore snapshot and replay cleanly with pendingSync marker
      state.data = snapshot;
      applyLocalMutation(action, payload, { pendingSync: true, queueItemId: res.queueItemId });
      renderAll();
    } else {
      // Silently reconcile server state without jarring skeleton reload
      fetchLiveData(true);
    }
    return res;
  }
  // Roll back optimistic state on server error
  state.data = snapshot;
  renderAll();
  return res;
}

function applyLocalMutation(action, payload, opts = {}) {
  const d = state.data;
  if (!d || typeof d !== 'object') return null;
  const pendingSync = Boolean(opts.pendingSync);
  const queueItemId = opts.queueItemId || null;
  const act = String(action || '').trim().toLowerCase();

  if (act === 'tx_add') {
    d.transactions = d.transactions || [];
    const amt = Number(payload.amount || 0);
    const rowNum = pendingSync
      ? null
      : (d.transactions.reduce((m, t) => Math.max(m, Number(t.row_number || 0)), 1) + 1);
    const rec = { row_number: rowNum, ...payload, amount: amt };
    if (pendingSync) {
      rec._pendingSync = true;
      if (queueItemId) rec._queueId = queueItemId;
    }
    d.transactions.push(rec);
    if (d.estimatedBankBalance != null && d.estimatedBankBalance !== '' && Number.isFinite(Number(d.estimatedBankBalance))) {
      d.estimatedBankBalance = Number(d.estimatedBankBalance) + (payload.type === 'รายรับ' ? amt : -amt);
    }
    return { status: 'ok', demo: !pendingSync, row_number: rowNum };
  }
  if (act === 'tx_update') {
    const idx = (d.transactions || []).findIndex((t) => Number(t.row_number) === Number(payload.row_number));
    if (idx >= 0) {
      const prev = d.transactions[idx];
      const prevSigned = prev.type === 'รายรับ' ? Number(prev.amount || 0) : -Number(prev.amount || 0);
      const nextAmt = Number(payload.amount || 0);
      const nextType = payload.type || prev.type;
      const nextSigned = nextType === 'รายรับ' ? nextAmt : -nextAmt;
      const updated = { ...prev, ...payload, amount: nextAmt };
      if (pendingSync) {
        updated._pendingSync = true;
        if (queueItemId) updated._queueId = queueItemId;
      }
      d.transactions[idx] = updated;
      if (d.estimatedBankBalance != null && d.estimatedBankBalance !== '' && Number.isFinite(Number(d.estimatedBankBalance))) {
        d.estimatedBankBalance = Number(d.estimatedBankBalance) + (nextSigned - prevSigned);
      }
    }
    return { status: 'ok', demo: !pendingSync };
  }
  if (act === 'tx_delete') {
    const existing = (d.transactions || []).find((t) => Number(t.row_number) === Number(payload.row_number));
    if (existing && d.estimatedBankBalance != null && d.estimatedBankBalance !== '' && Number.isFinite(Number(d.estimatedBankBalance))) {
      const oldSigned = existing.type === 'รายรับ' ? Number(existing.amount || 0) : -Number(existing.amount || 0);
      d.estimatedBankBalance = Number(d.estimatedBankBalance) - oldSigned;
    }
    d.transactions = (d.transactions || []).filter((t) => Number(t.row_number) !== Number(payload.row_number));
    return { status: 'ok', demo: !pendingSync };
  }
  if (act === 'task_add') {
    const suffix = queueItemId ? String(queueItemId).slice(-6) : Date.now().toString().slice(-4);
    const id = payload.task_id || ((pendingSync ? 'TK_LOCAL_' : 'TK') + suffix);
    d.tasks = d.tasks || [];
    const rec = {
      task_id: id,
      title: payload.title,
      due_date: payload.due_date || '',
      due_time: payload.due_time || '',
      priority: payload.priority || 'Medium',
      category: payload.category || 'personal',
      status: payload.status || 'Open',
      notes: payload.notes || '',
    };
    if (pendingSync) {
      rec._pendingSync = true;
      if (queueItemId) rec._queueId = queueItemId;
    }
    d.tasks.unshift(rec);
    return { status: 'ok', demo: !pendingSync, task_id: id };
  }
  if (act === 'task_update') {
    const t = (d.tasks || []).find((x) => x.task_id === payload.task_id);
    if (t) {
      if (payload.title !== undefined) t.title = payload.title;
      if (payload.due_date !== undefined) t.due_date = payload.due_date;
      if (payload.due_time !== undefined) t.due_time = payload.due_time;
      if (payload.priority !== undefined) t.priority = payload.priority;
      if (payload.category !== undefined) t.category = payload.category;
      if (payload.status !== undefined) t.status = payload.status;
      if (payload.notes !== undefined) t.notes = payload.notes;
      if (pendingSync) t._pendingSync = true;
    }
    return { status: 'ok', demo: !pendingSync };
  }
  if (act === 'task_toggle') {
    const t = (d.tasks || []).find((x) => x.task_id === payload.task_id);
    if (t) {
      t.status = payload.status;
      if (pendingSync) t._pendingSync = true;
    }
    return { status: 'ok', demo: !pendingSync };
  }
  if (act === 'task_delete') {
    d.tasks = (d.tasks || []).filter((x) => x.task_id !== payload.task_id);
    return { status: 'ok', demo: !pendingSync };
  }
  if (act === 'event_add') {
    const suffix = queueItemId ? String(queueItemId).slice(-6) : Date.now().toString().slice(-4);
    const id = (pendingSync ? 'ev_local_' : 'ev') + suffix;
    d.calendarToday = d.calendarToday || [];
    const isUrg = String(payload.priority || '').toLowerCase() === 'high';
    const cleanT = String(payload.title || '').replace(/^\s*🚨\s*\[สำคัญมาก\]\s*/g, '').trim();
    const rec = {
      id,
      title: isUrg ? '🚨 [สำคัญมาก] ' + cleanT : cleanT,
      start: payload.start_time,
      end: payload.end_time || payload.start_time,
      allDay: false,
      category: payload.category || 'personal',
      color: payload.category === 'work' ? 'BLUE' : 'MAUVE',
      priority: isUrg ? 'high' : 'normal',
    };
    if (pendingSync) {
      rec._pendingSync = true;
      if (queueItemId) rec._queueId = queueItemId;
    }
    d.calendarToday.push(rec);
    return { status: 'ok', demo: !pendingSync, id };
  }
  if (act === 'event_delete') {
    d.calendarToday = (d.calendarToday || []).filter((e) => e.id !== payload.event_id);
    return { status: 'ok', demo: !pendingSync };
  }
  if (act === 'budget_upsert') {
    d.budgets = d.budgets || { month: getCurrentYearMonth(), total_limit: 0, total_spent: 0, items: [] };
    const items = d.budgets.items || [];
    const existing = items.find((i) => i.category === payload.category);
    if (existing) {
      existing.monthly_limit = Number(payload.monthly_limit);
      if (pendingSync) existing._pendingSync = true;
    } else {
      const rec = { category: payload.category, monthly_limit: Number(payload.monthly_limit), spent: 0, pct: 0 };
      if (pendingSync) rec._pendingSync = true;
      items.push(rec);
    }
    d.budgets.items = items;
    return { status: 'ok', demo: !pendingSync };
  }
  if (act === 'recurring_upsert') {
    d.recurringBills = d.recurringBills || [];
    const suffix = queueItemId ? String(queueItemId).slice(-6) : Date.now().toString().slice(-4);
    const id = payload.bill_id || ((pendingSync ? 'BILL_LOCAL_' : 'BILL_') + suffix);
    const idx = d.recurringBills.findIndex((b) => b.bill_id === id || b.name === payload.name);
    const rec = {
      bill_id: id,
      name: payload.name,
      category: payload.category || 'อื่นๆ',
      amount: Number(payload.amount || 0),
      due_day: Number(payload.due_day || 1),
      payment_method: payload.payment_method || 'โอนเงิน',
      enabled: true,
    };
    if (pendingSync) {
      rec._pendingSync = true;
      if (queueItemId) rec._queueId = queueItemId;
    }
    if (idx >= 0) d.recurringBills[idx] = { ...d.recurringBills[idx], ...rec };
    else d.recurringBills.push(rec);
    return { status: 'ok', demo: !pendingSync, bill_id: id };
  }
  if (act === 'recurring_toggle') {
    const b = (d.recurringBills || []).find((x) => x.bill_id === payload.bill_id);
    if (b) {
      b.enabled = Boolean(payload.enabled);
      if (pendingSync) b._pendingSync = true;
    }
    return { status: 'ok', demo: !pendingSync };
  }
  if (act === 'recurring_pay') {
    const bill = (d.recurringBills || []).find((x) => x.bill_id === payload.bill_id);
    const name = (bill && bill.name) || payload.name || 'บิลประจำ';
    const amount = Number((bill && bill.amount) || payload.amount || 0);
    const category = (bill && bill.category) || payload.category || 'อื่นๆ';
    const payment = (bill && bill.payment_method) || payload.payment_method || 'โอนเงิน';
    const payDate = payload.date || (state.financeMonth && /^\d{4}-\d{2}$/.test(state.financeMonth)
      ? resolveBillDueDateInCycle((bill && bill.due_day) || 15, getPayCycleInfo(state.financeMonth, d.transactions || []))
      : getTodayIso());
    d.transactions = d.transactions || [];
    const rowNum = pendingSync
      ? null
      : (d.transactions.reduce((m, t) => Math.max(m, Number(t.row_number || 0)), 1) + 1);
    const rec = {
      row_number: rowNum,
      date: payDate,
      type: 'รายจ่าย',
      category,
      item: name,
      amount,
      payment,
      note: `[Bill:${payload.bill_id}] จ่ายบิลประจำ`,
    };
    if (pendingSync) {
      rec._pendingSync = true;
      if (queueItemId) rec._queueId = queueItemId;
    }
    d.transactions.push(rec);
    if (d.estimatedBankBalance != null && d.estimatedBankBalance !== '' && Number.isFinite(Number(d.estimatedBankBalance))) {
      d.estimatedBankBalance = Number(d.estimatedBankBalance) - amount;
    }
    return { status: 'ok', demo: !pendingSync, row_number: rowNum };
  }
  if (act === 'recurring_delete') {
    d.recurringBills = (d.recurringBills || []).filter((x) => x.bill_id !== payload.bill_id);
    return { status: 'ok', demo: !pendingSync };
  }
  if (act === 'payday_upsert') {
    const ym = String(payload.month || payload.ym || '').slice(0, 7);
    const payday = String(payload.payday || payload.date || '').slice(0, 10);
    if (/^\d{4}-\d{2}$/.test(ym) && /^\d{4}-\d{2}-\d{2}$/.test(payday)) {
      d.payCycles = d.payCycles || { paydays: {}, manualOverrides: {} };
      d.payCycles.manualOverrides = d.payCycles.manualOverrides || {};
      d.payCycles.paydays = d.payCycles.paydays || {};
      d.payCycles.manualOverrides[ym] = payday;
      d.payCycles.paydays[ym] = { ym, payday, source: 'manual', note: payload.note || 'กำหนดเอง' };
    }
    return { status: 'ok', demo: !pendingSync, ym, payday };
  }
  if (act === 'payday_reset') {
    const ym = String(payload.month || payload.ym || '').slice(0, 7);
    if (/^\d{4}-\d{2}$/.test(ym) && d.payCycles) {
      if (d.payCycles.manualOverrides) delete d.payCycles.manualOverrides[ym];
      if (d.payCycles.paydays) delete d.payCycles.paydays[ym];
    }
    return { status: 'ok', demo: !pendingSync, ym };
  }
  if (act === 'memory_add') {
    const fact = String(payload.fact || '').trim();
    if (!fact) return null;
    d.userMemories = Array.isArray(d.userMemories) ? d.userMemories : [];
    const memId = 'MEM_LOC_' + Date.now();
    d.userMemories.push({
      memory_id: memId,
      category: String(payload.category || 'general').trim().toLowerCase(),
      fact,
      source: 'manual',
      status: 'Active',
      created_at: getTodayIso() + ' ' + formatBangkokHm(new Date()),
      _pendingSync: pendingSync,
    });
    return { status: 'ok', demo: !pendingSync, saved: true, memory_id: memId };
  }
  if (act === 'memory_delete') {
    const targetId = String(payload.memory_id || payload.id || '').trim().toUpperCase();
    d.userMemories = (d.userMemories || []).filter((m) => String(m.memory_id || '').toUpperCase() !== targetId);
    return { status: 'ok', demo: !pendingSync, deleted: true, memory_id: targetId };
  }
  return null;
}

function replayOfflineQueueLocally() {
  if (!window.FlowerOfflineQueue || state.mode === 'demo') return;
  const items = window.FlowerOfflineQueue.loadQueue();
  if (!items.length) return;
  items.forEach((item) => {
    if (item && item.action) {
      applyLocalMutation(item.action, item.payload || {}, { pendingSync: true, queueItemId: item.id });
    }
  });
}

function simulateDemoAction(action, payload) {
  const d = state.data;
  if (action === 'ping') {
    return { status: 'ok', serverTime: new Date().toISOString(), version: 'demo', sheetsConnected: true, _latencyMs: 12 };
  }
  const mutated = applyLocalMutation(action, payload, { pendingSync: false });
  if (mutated) return mutated;
  if (action === 'backup_now') {
    return { status: 'ok', demo: true, file_name: 'flower_backup_demo.json', tabs_count: 10 };
  }
  if (action === 'ask_flower') {
    return {
      status: 'ok',
      demo: true,
      reply: `รับทราบครับ (**โหมดตัวอย่าง**)\n\n- คำสั่งของคุณ: \`${payload.text}\`\n- เมื่อเชื่อมต่อ Google Apps Script จริง Flower จะประมวลผลด้วย Gemini และอัปเดต Sheets / Calendar / Tasks ให้ทันทีโดยไม่เสียโควตา LINE Push ครับ`,
      quick_actions: ['สรุปภาพรวมวันนี้', 'สรุปรายจ่ายเดือนนี้', 'สถานะบอททองตอนนี้'],
    };
  }
  if (action === 'bot_command') {
    if (!d.botRemoteControlEnabled) return { status: 'disabled', message: 'Remote Control ปิดอยู่' };
    d.botStatus.remote_command = payload.action === 'PAUSE' ? 'PAUSED' : (payload.action === 'RESUME' ? 'RUNNING' : d.botStatus.remote_command);
    return { status: 'ok', demo: true, remote_command: d.botStatus.remote_command, pending_commands: [] };
  }
  return { status: 'ok', demo: true };
}
