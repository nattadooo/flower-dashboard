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
    };

    const APP_CACHE_VERSION = 'flower-dashboard-v21';
    const STORAGE_STEALTH = 'flower_stealth_mode';

    const state = {
      mode: 'demo',
      apiUrl: '',
      secret: '',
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

    function computeClientHealthSummary(allLogs) {
      const sorted = sortByDateAsc((allLogs || []).filter((l) => l && l.date), 'date');
      if (!sorted.length) {
        return {
          readiness: { score: null, grade: 'Unknown', label: 'รอซิงก์ Garmin', breakdown: {} },
          baseline28d: {},
          deltas: {},
          sleepDebt7d: 0,
          anomalyLevel: 'NONE',
          anomalies: [],
          weeklyFitness: { intensityMin: 0, whoTargetMin: 150, progressPct: 0, activeDaysCount: 0 },
        };
      }
      const latest = sorted[sorted.length - 1];
      const prev = sorted.length >= 2 ? sorted[sorted.length - 2] : null;
      const baseSample = sorted.slice(0, -1).slice(-28);
      const mean = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
      const hrvBaseArr = baseSample.map((l) => Number(l.hrv_ms)).filter((v) => v > 0);
      const rhrBaseArr = baseSample.map((l) => Number(l.resting_hr)).filter((v) => v > 0);
      const hrvMean = mean(hrvBaseArr);
      const rhrMean = mean(rhrBaseArr);
      const recent7 = sorted.slice(-7);
      let sleepDebt7d = 0;
      recent7.forEach((l) => {
        const s = Number(l.sleep_hours);
        if (s > 0) sleepDebt7d += (7.0 - s) > 0 ? (7.0 - s) : (7.0 - s) * 0.5;
      });
      sleepDebt7d = Math.max(0, Number(sleepDebt7d.toFixed(1)));
      const intensityMin = Math.round(recent7.reduce((s, l) => s + (Number(l.intensity_min) > 0 ? Number(l.intensity_min) : 0), 0));
      const activeDaysCount = recent7.filter((l) => (l.exercise && l.exercise !== '-') || Number(l.intensity_min) >= 20).length;

      let wSum = 0, wTot = 0;
      const breakdown = {};
      if (Number(latest.hrv_ms) > 0) {
        const b = hrvBaseArr.length >= 5 ? hrvMean : 60;
        let sc = 80 + (((Number(latest.hrv_ms) - b) / b) * 100) * 1.8;
        if (latest.hrv_status === 'BALANCED') sc += 5;
        else if (latest.hrv_status === 'UNBALANCED') sc -= 10;
        else if (latest.hrv_status === 'LOW' || latest.hrv_status === 'POOR') sc -= 20;
        const clamped = Math.round(Math.max(15, Math.min(100, sc)));
        breakdown.hrv = clamped;
        wSum += clamped * 25; wTot += 25;
      }
      if (Number(latest.sleep_score) > 0 || Number(latest.sleep_hours) > 0) {
        let sc = Number(latest.sleep_score) > 0 ? Number(latest.sleep_score) : Math.max(20, Math.min(95, (Number(latest.sleep_hours) / 7.5) * 85));
        if (sleepDebt7d > 2) sc -= Math.min(20, (sleepDebt7d - 2) * 4);
        const clamped = Math.round(Math.max(15, Math.min(100, sc)));
        breakdown.sleep = clamped;
        wSum += clamped * 25; wTot += 25;
      }
      if (latest.body_battery != null && latest.body_battery !== '') {
        const clamped = Math.round(Math.max(0, Math.min(100, Number(latest.body_battery))));
        breakdown.bb = clamped;
        wSum += clamped * 20; wTot += 20;
      }
      if (Number(latest.resting_hr) > 0) {
        const b = rhrBaseArr.length >= 5 ? rhrMean : 60;
        const clamped = Math.round(Math.max(15, Math.min(95, 92 - Math.max(0, Number(latest.resting_hr) - b) * 12)));
        breakdown.rhr = clamped;
        wSum += clamped * 15; wTot += 15;
      }
      const stVal = prev && prev.stress_avg != null ? Number(prev.stress_avg) : (latest.stress_avg != null ? Number(latest.stress_avg) : null);
      if (stVal != null && stVal >= 0) {
        const clamped = stVal < 25 ? 92 : (stVal <= 40 ? 76 : (stVal <= 55 ? 54 : 28));
        breakdown.stress = clamped;
        wSum += clamped * 15; wTot += 15;
      }
      const score = wTot ? Math.round(wSum / wTot) : null;
      const grade = score === null ? 'Unknown' : (score >= 80 ? 'Peak' : (score >= 65 ? 'Ready' : (score >= 50 ? 'Moderate' : 'Recovery')));
      const label = score === null ? 'รอซิงก์ Garmin' : (score >= 80 ? 'พร้อมเต็มร้อย / ลุยหนักได้' : (score >= 65 ? 'พร้อมปกติ / ซ้อมตามแผนได้' : (score >= 50 ? 'ค่อนข้างล้า / ลดความหนักลง' : 'ต้องพักฟื้น / งดหักโหม')));
      return {
        readiness: { score, grade, label, breakdown },
        baseline28d: {
          hrv: { mean: hrvMean !== null ? Number(hrvMean.toFixed(1)) : null, count: hrvBaseArr.length },
          rhr: { mean: rhrMean !== null ? Number(rhrMean.toFixed(1)) : null, count: rhrBaseArr.length },
        },
        deltas: {
          hrvPct: Number(latest.hrv_ms) > 0 && hrvBaseArr.length >= 5 ? Number((((Number(latest.hrv_ms) - hrvMean) / hrvMean) * 100).toFixed(1)) : null,
          rhrBpm: Number(latest.resting_hr) > 0 && rhrBaseArr.length >= 5 ? Number((Number(latest.resting_hr) - rhrMean).toFixed(1)) : null,
        },
        sleepDebt7d,
        anomalyLevel: sleepDebt7d >= 5 ? 'WATCH' : 'NONE',
        anomalies: sleepDebt7d >= 5 ? ['หนี้นอนสะสม 7 วันอยู่ที่ ' + sleepDebt7d.toFixed(1) + ' ชม. ควรนอนชดเชยเพิ่ม'] : [],
        weeklyFitness: { intensityMin, whoTargetMin: 150, progressPct: Math.min(100, Math.round((intensityMin / 150) * 100)), activeDaysCount },
      };
    }

    function getActiveHealthSummary() {
      const clientSum = computeClientHealthSummary(state.data.lifeLogs || []);
      if (state.data && state.data.healthSummary && state.data.healthSummary.readiness) {
        const srv = state.data.healthSummary;
        if (!srv.readiness.breakdown) {
          srv.readiness.breakdown = clientSum.readiness.breakdown;
        }
        return srv;
      }
      return clientSum;
    }

    function updateStatusUI() {
      const badge = document.getElementById('statusBadge');
      const upd = document.getElementById('lastUpdatedText');
      const qBadge = document.getElementById('quotaBadge');
      if (state.mode === 'live') {
        badge.className = 'inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 sm:text-xs';
        badge.innerHTML = '<span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>สด';
      } else if (state.mode === 'cached') {
        badge.className = 'inline-flex shrink-0 items-center gap-1 rounded-full pill-theme-active px-2 py-0.5 text-[11px] font-semibold sm:text-xs';
        badge.innerHTML = '<span class="h-1.5 w-1.5 rounded-full" style="background: var(--accent-1)"></span>แคช';
      } else {
        badge.className = 'inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-300 sm:text-xs';
        badge.innerHTML = '<span class="h-1.5 w-1.5 rounded-full bg-amber-400"></span>ตัวอย่าง';
      }
      if (upd) upd.textContent = 'อัปเดต: ' + (state.data.updatedAt || '-');
      const q = state.data && state.data.linePushQuota;
      if (qBadge) {
        if (q && q.limit) {
          const used = Number(q.used || 0);
          const limit = Number(q.limit || 200);
          const pct = used / limit;
          qBadge.classList.remove('hidden');
          qBadge.textContent = `Push ${used}/${limit}`;
          qBadge.className = 'num-display shrink-0 rounded-md px-1.5 py-0.5 font-semibold ' + (pct >= 0.85 ? 'bg-rose-500/20 text-rose-300' : (pct >= 0.65 ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800/90 accent-text'));
        } else {
          qBadge.classList.add('hidden');
        }
      }
    }

    function syncPeriodSelectVisibility() {
      const sel = document.getElementById('periodSelect');
      if (!sel) return;
      const show = state.activeTab === 'overview' || state.activeTab === 'health';
      sel.classList.toggle('hidden', !show);
    }

    function renderSyncHealthStrip() {
      const el = document.getElementById('syncHealthStrip');
      if (!el) return;
      const sh = state.data.syncHealth || {
        garmin_last_sync: (state.data.lifeLogs && state.data.lifeLogs.length) ? state.data.lifeLogs[state.data.lifeLogs.length - 1].date : null,
        bot_last_heartbeat: state.data.botStatus && state.data.botStatus.updated_at,
        last_backup_at: null,
        gemini_last_model: null,
      };
      const items = [
        { label: 'Garmin', raw: sh.garmin_last_sync, warnMin: 1800 },
        { label: 'Auto-Bot', raw: sh.bot_last_heartbeat, warnMin: 15 },
        { label: 'Drive Backup', raw: sh.last_backup_at, warnMin: 11520 },
      ];
      const modelChip = `<div class="glass-card flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs">
        <span class="h-2 w-2 shrink-0 rounded-full" style="background: var(--accent-1); box-shadow: 0 0 8px var(--accent-1);"></span>
        <div class="min-w-0">
          <p class="truncate font-semibold text-slate-200">Gemini AI</p>
          <p class="truncate text-[11px] text-slate-400">${escapeHtml(sh.gemini_last_model || 'ready')}</p>
        </div>
      </div>`;
      el.innerHTML = items.map((it) => {
        const dt = parseIsoOrThDate(it.raw);
        const ageMin = dt ? Math.floor((Date.now() - dt.getTime()) / 60000) : null;
        const ok = ageMin !== null && ageMin < it.warnMin;
        const dotCls = !dt ? 'bg-slate-600' : (ok ? 'bg-emerald-400' : 'bg-amber-400');
        return `<div class="glass-card flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs">
          <span class="h-2 w-2 shrink-0 rounded-full ${dotCls}"></span>
          <div class="min-w-0">
            <p class="truncate font-semibold text-slate-200">${escapeHtml(it.label)}</p>
            <p class="truncate text-[11px] text-slate-400">${escapeHtml(dt ? formatRelativeTh(it.raw) : 'รอซิงก์')}</p>
          </div>
        </div>`;
      }).join('') + modelChip;
    }

    function renderOverviewSparklines(logs, allTxs, bot) {
      const pal = getThemePalette();
      // 1. Health 7-day Sleep sparkline
      const hEl = document.getElementById('ovHealthSparkline');
      const hLbl = document.getElementById('ovHealthSparkLabel');
      if (hEl) {
        const last7Logs = sortByDateAsc(logs || [], 'date').slice(-7);
        const sleepPts = last7Logs.map((l) => Number(l.sleep_hours || 0)).filter((v) => v > 0);
        if (hLbl) hLbl.textContent = sleepPts.length ? `${sleepPts[sleepPts.length - 1].toFixed(1)} ชม. ล่าสุด` : '--';
        hEl.innerHTML = renderMiniSparklineSvg(sleepPts, pal.accent3, `rgba(${pal.accent3Rgb}, 0.14)`);
      }

      // 2. Finance 7-day Daily Spend sparkline
      const fEl = document.getElementById('ovFinanceSparkline');
      const fLbl = document.getElementById('ovFinanceSparkLabel');
      if (fEl) {
        const expTxs = (allTxs || []).filter((t) => t.type !== 'รายรับ' && (!state.hideInternalTransfers || !isInternalTx(t)));
        const anchor = formatBangkokYmd(getSharedAnchorDate());
        const spendByDate = {};
        expTxs.forEach((t) => {
          const d = String(t.date || '').slice(0, 10);
          if (d) spendByDate[d] = (spendByDate[d] || 0) + (Number(t.amount) || 0);
        });
        const days7 = [];
        for (let i = 6; i >= 0; i--) {
          const d = addDaysIso(anchor, -i);
          days7.push(spendByDate[d] || 0);
        }
        const sum7 = days7.reduce((s, v) => s + v, 0);
        if (fLbl) fLbl.textContent = `${formatBaht(sum7)} / 7 วัน`;
        fEl.innerHTML = renderMiniSparklineSvg(days7, '#fb7185', 'rgba(251, 113, 133, 0.14)');
      }

      // 3. Auto-Bot 7-day Equity sparkline
      const bEl = document.getElementById('ovBotSparkline');
      const bLbl = document.getElementById('ovBotSparkLabel');
      if (bEl) {
        const analytics = buildAccountEquityAnalytics(bot, state.data && state.data.trades, state.data && state.data.botEquityHistory);
        const last7Eq = (analytics.series || []).slice(-7).map((p) => Number(p.equity || 0)).filter((v) => v > 0);
        if (bLbl) {
          if (last7Eq.length >= 2) {
            const delta = last7Eq[last7Eq.length - 1] - last7Eq[0];
            bLbl.textContent = `${delta >= 0 ? '+' : ''}${delta.toFixed(1)} ${analytics.cur}`;
          } else {
            bLbl.textContent = '--';
          }
        }
        bEl.innerHTML = renderMiniSparklineSvg(last7Eq, pal.accent1, `rgba(${pal.accentRgb}, 0.16)`);
      }
    }

    function renderOverviewBotAndSchedules() {
      const bot = state.data && state.data.botStatus;
      const badgeEl = document.getElementById('ovBotBadge');
      const subEl = document.getElementById('ovBotSub');
      const balEl = document.getElementById('ovBotBalance');
      const dailyEl = document.getElementById('ovBotDaily');
      const pairsEl = document.getElementById('ovBotPairs');
      const footEl = document.getElementById('ovBotFooter');
      const autoTrades = (Array.isArray(state.data.trades) ? state.data.trades : [])
        .filter((t) => /\[AUTOBOT\]/i.test((t.setup || '') + ' ' + (t.notes || '')));
      const closedPnl = autoTrades.reduce((s, t) => s + (Number(t.pnl_usd) || 0), 0);

      if (!bot) {
        if (badgeEl) { badgeEl.className = 'rounded-full bg-slate-800 px-2.5 py-0.5 text-[11.5px] font-semibold text-slate-400'; badgeEl.textContent = '● OFFLINE'; }
        if (subEl) subEl.textContent = 'ยังไม่มีข้อมูลจากบอท';
        if (balEl) balEl.textContent = '--';
        if (dailyEl) dailyEl.textContent = '--';
        if (pairsEl) pairsEl.innerHTML = '<div class="col-span-full py-2 text-center text-slate-500">รอซิงก์ข้อมูล 4 คู่เงิน Structural Desk</div>';
        if (footEl) footEl.innerHTML = `<span>ประวัติปิดไม้: ${autoTrades.length} ไม้</span>`;
      } else {
        const dt = parseIsoOrThDate(bot.updated_at);
        const stInfo = getBotLiveStatusMeta(bot);
        if (badgeEl) {
          badgeEl.className = 'rounded-full px-2.5 py-0.5 text-[11.5px] font-bold ' + stInfo.badgeCls;
          badgeEl.textContent = stInfo.label;
        }
        if (subEl) subEl.textContent = `4-SLEEVE 24H • ${bot.account_type || 'REAL'} • ${dt ? formatRelativeTh(bot.updated_at) : '-'}`;
        const cur = bot.currency || 'USC';
        if (balEl) balEl.textContent = `${Number(bot.balance || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${cur}`;
        const dPct = Number(bot.daily_pnl_pct || 0);
        if (dailyEl) {
          dailyEl.textContent = `${dPct >= 0 ? '+' : ''}${dPct.toFixed(2)}%`;
          dailyEl.className = 'num-display sensitive-val text-base font-bold sm:text-lg ' + (dPct >= 0 ? 'text-emerald-400' : 'text-rose-400');
        }
        const sd = (bot.structural_desk && typeof bot.structural_desk === 'object') ? bot.structural_desk : {};
        const quotes = (sd.quotes && typeof sd.quotes === 'object') ? sd.quotes : {};
        const sdRules = Array.isArray(sd.rules) ? sd.rules : [];
        const snaps = Array.isArray(bot.symbol_snapshots) ? bot.symbol_snapshots : [];
        const ops = Array.isArray(bot.open_positions) ? bot.open_positions : [];
        const xauSnap = snaps.find((x) => pairSymbolMatches(x && x.symbol, 'XAUUSDc')) || {};
        const eurSnap = snaps.find((x) => pairSymbolMatches(x && x.symbol, 'EURUSDc')) || {};
        const jpySnap = snaps.find((x) => pairSymbolMatches(x && x.symbol, 'USDJPYc')) || {};
        const ejSnap = snaps.find((x) => pairSymbolMatches(x && x.symbol, 'EURJPYc')) || {};
        const findPosExact = (sym) => ops.find((p) => pairSymbolMatches(p && p.symbol, sym));

        const xauQ = quotes.XAUUSDc || quotes.XAUUSD || {};
        const eurQ = quotes.EURUSDc || quotes.EURUSD || {};
        const jpyQ = quotes.USDJPYc || quotes.USDJPY || {};
        const ejQ = quotes.EURJPYc || quotes.EURJPY || {};
        const isXauTom = Boolean(sd.xau_tom_enabled) || sdRules.some((r) => r && r.rule_id === 'xau_tom_long');
        const todayTom = String(sd.today_xau_tom || 'NONE').toUpperCase();
        const xauSub = isXauTom
          ? (todayTom && todayTom !== 'NONE'
            ? `TOM ${todayTom} (09:00)`
            : (sd.next_xau_tom_date ? `Next ${shortDate(sd.next_xau_tom_date)} ${sd.next_xau_tom_label || 'T+1'}` : 'TOM T+1..T+3'))
          : (sd.is_tom_active ? `TOM +${Number(sd.xau_tom_boost_points || 5)} • Sc ${Number(xauSnap.score ?? bot.confluence_score ?? 0)}` : `Score ${Number(xauSnap.score ?? bot.confluence_score ?? 0)}`);
        const winOv = detectLondonBstWindow(bot);

        const pairSummaries = [
          {
            symbol: 'XAUUSDc',
            digits: Number(xauQ.digits || xauSnap.digits || 2),
            price: Number(xauQ.price || xauSnap.price || bot.price || 0),
            colorCls: 'text-amber-300',
            pos: findPosExact('XAUUSDc'),
            sub: xauSub,
          },
          {
            symbol: 'EURUSDc',
            digits: Number(eurQ.digits || eurSnap.digits || 5),
            price: Number(eurQ.price || eurSnap.price || 0),
            colorCls: 'accent-text',
            pos: findPosExact('EURUSDc'),
            sub: `London ${winOv.xauEurLabel.slice(0, 2)}–${winOv.eurExitLabel.slice(0, 2)} น.`,
          },
          {
            symbol: 'USDJPYc',
            digits: Number(jpyQ.digits || jpySnap.digits || 3),
            price: Number(jpyQ.price || jpySnap.price || 0),
            colorCls: 'text-violet-300',
            pos: findPosExact('USDJPYc'),
            sub: sd.today_gotobi && sd.today_gotobi !== 'NONE' ? 'Gotobi วันนี้' : (sd.next_gotobi_date ? `Next ${shortDate(sd.next_gotobi_date)}` : 'Gotobi 07:30'),
          },
          {
            symbol: 'EURJPYc',
            digits: Number(ejQ.digits || ejSnap.digits || 3),
            price: Number(ejQ.price || ejSnap.price || 0),
            colorCls: 'text-teal-300',
            pos: findPosExact('EURJPYc'),
            sub: sd.is_month_end_gotobi_today ? 'Gotobi ME วันนี้' : (sd.next_month_end_gotobi_date ? `Next ${shortDate(sd.next_month_end_gotobi_date)} ME` : 'Gotobi ME 07:55'),
          },
        ];

        if (pairsEl) {
          pairsEl.innerHTML = pairSummaries.map((ps) => {
            const hasPos = Boolean(ps.pos);
            const isBuy = hasPos && String(ps.pos.side || '').toLowerCase() === 'buy';
            const borderCls = hasPos
              ? (isBuy ? 'border-emerald-500/60 bg-emerald-950/25' : 'border-rose-500/60 bg-rose-950/25')
              : 'border-slate-800/90 bg-slate-950/60';
            const slotTxt = hasPos
              ? `<span class="font-bold ${isBuy ? 'text-emerald-300' : 'text-rose-300'}">● ${isBuy ? 'BUY' : 'SELL'} 1/1</span>`
              : '<span class="text-slate-400">0/1</span>';
            return `<div class="rounded-xl border ${borderCls} px-2.5 py-2">
              <div class="flex items-center justify-between gap-1">
                <span class="font-bold ${ps.colorCls}">${escapeHtml(ps.symbol)}</span>
                <span class="num-display font-semibold text-white">${ps.price > 0 ? ps.price.toFixed(ps.digits) : '-'}</span>
              </div>
              <div class="mt-0.5 flex items-center justify-between gap-1 text-[11px] text-slate-400">
                <span class="truncate">${escapeHtml(ps.sub)}</span>
                <span class="shrink-0">${slotTxt}</span>
              </div>
            </div>`;
          }).join('');
        }
        if (footEl) {
          const opsCnt = ops.length || Number(bot.open_positions_count || 0);
          const maxOps = Math.max(4, Number(bot.max_open_positions || 4));
          const newsStat = String(bot.news_status || 'CLEAR');
          const newsCls = newsStat === 'BLACKOUT_ACTIVE' ? 'text-rose-300' : (newsStat === 'CLEAR' ? 'text-emerald-300' : 'text-amber-300');
          footEl.innerHTML = `
            <span>เปิดอยู่ <strong class="num-display text-white">${opsCnt}/${maxOps}</strong> ไม้ • ปิดแล้ว <strong class="num-display sensitive-val ${closedPnl >= 0 ? 'text-emerald-300' : 'text-rose-300'}">${autoTrades.length} ไม้ (${closedPnl >= 0 ? '+' : ''}$${closedPnl.toFixed(2)})</strong></span>
            <span>ข่าว: <strong class="${newsCls}">${escapeHtml(newsStat)}</strong></span>`;
        }
      }

      const schedEl = document.getElementById('ovSchedulesStrip');
      if (schedEl) {
        const activeScheds = (Array.isArray(state.data.schedules) ? state.data.schedules : []).filter((s) => s.enabled !== false);
        if (!activeScheds.length) {
          schedEl.innerHTML = '<span>⏰ ไม่มีตารางรายงานอัตโนมัติ</span>';
        } else {
          const tags = activeScheds.map((s) => {
            const tm = s.time_hhmm || s.time || '-';
            const dayTag = s.frequency === 'weekly' && s.day && s.day !== '*' ? `${s.day} ` : '';
            return `<span class="rounded bg-slate-800/90 px-2 py-0.5 text-[11px] text-slate-200">${escapeHtml(s.name)} <strong class="accent-text">${escapeHtml(dayTag + tm)}</strong></span>`;
          }).join('');
          schedEl.innerHTML = `<span class="font-medium text-slate-400">⏰ รายงานอัตโนมัติ:</span><div class="flex flex-wrap gap-1">${tags}</div>`;
        }
      }
    }

    function openEditTaskModal(task) {
      if (!task) return;
      document.getElementById('eTaskId').value = task.task_id || '';
      document.getElementById('eTaskTitle').value = task.title || '';
      document.getElementById('eTaskDate').value = String(task.due_date || '').slice(0, 10);
      document.getElementById('eTaskTime').value = task.due_time || '';
      document.getElementById('eTaskPriority').value = task.priority || 'Medium';
      document.getElementById('eTaskCategory').value = task.category || 'personal';
      document.getElementById('eTaskStatus').value = String(task.status || 'Open').toLowerCase() === 'done' ? 'Done' : 'Open';
      document.getElementById('eTaskNotes').value = task.notes || '';
      openModal('editTaskModal');
    }

    function renderOverviewCalendarAndTasks() {
      const calEl = document.getElementById('ovCalendarList');
      const events = Array.isArray(state.data.calendarToday) ? state.data.calendarToday : [];
      if (calEl) {
        if (!events.length) {
          calEl.innerHTML = renderEmptyState({
            icon: 'calendar-plus',
            title: 'ไม่มีนัดหมายวันนี้ / พรุ่งนี้',
            subtitle: 'สามารถพิมพ์สั่ง Flower สร้างนัดหมายได้ทันที',
          });
        } else {
          calEl.innerHTML = events.map((ev) => {
            const isWork = String(ev.category || '').toLowerCase() === 'work' || ['BLUE', 'RED'].includes(String(ev.color || '').toUpperCase());
            const isUrgent = String(ev.priority || '').toLowerCase() === 'high' || /🚨|\[สำคัญมาก\]/i.test(ev.title || '');
            const cleanTitle = String(ev.title || '-').replace(/^\s*🚨\s*\[สำคัญมาก\]\s*/g, '').replace(/^\s*\[สำคัญมาก\]\s*/g, '').trim() || '-';
            const borderCls = isWork ? 'border-l-blue-500' : 'border-l-purple-500';
            const tagCls = isWork ? 'bg-blue-500/15 text-blue-300' : 'bg-purple-500/15 text-purple-300';
            const dt = parseIsoOrThDate(ev.start);
            const dateStr = dt ? shortDate(formatBangkokYmd(dt)) : '';
            const timeStr = ev.allDay ? 'ทั้งวัน' : (dt ? formatBangkokHm(dt) + ' น.' : '-');
            const isLocalOnly = String(ev.id || '').startsWith('ev_local_');
            const pendingTag = ev._pendingSync ? '<span class="rounded bg-amber-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-amber-300">รอซิงก์</span>' : '';
            const delBtnUrgent = isLocalOnly ? '' : `<button type="button" data-del-ev="${escapeHtml(ev.id || '')}" title="ลบนัด" aria-label="ลบนัดหมาย" class="relative z-10 shrink-0 rounded-lg p-2 text-amber-200/70 hover:bg-rose-500/20 hover:text-rose-200">
                  <i data-lucide="trash-2" class="h-3.5 w-3.5"></i>
                </button>`;
            const delBtnNorm = isLocalOnly ? '' : `<button type="button" data-del-ev="${escapeHtml(ev.id || '')}" title="ลบนัด" aria-label="ลบนัดหมาย" class="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300">
                <i data-lucide="trash-2" class="h-3.5 w-3.5"></i>
              </button>`;
            if (isUrgent) {
              return `<div class="cal-item-urgent my-1.5 flex items-center justify-between gap-2 ${borderCls} px-3 py-2.5">
                <div class="min-w-0">
                  <div class="flex items-center gap-2">
                    <span class="cal-urgent-beacon" aria-hidden="true"></span>
                    <p class="truncate font-bold text-amber-100">${escapeHtml(cleanTitle)}</p>
                  </div>
                  <div class="mt-1 flex flex-wrap items-center gap-1.5 text-[11.5px] text-amber-200/80">
                    <span>${escapeHtml(dateStr)} ${escapeHtml(timeStr)}</span>
                    <span class="cal-urgent-badge rounded-full px-2 py-0.5 text-[11px] font-bold">🔥 สำคัญมาก</span>
                    <span class="rounded px-1.5 py-0.5 text-[11px] font-medium ${tagCls}">${isWork ? 'งาน' : 'ส่วนตัว'}</span>
                    ${pendingTag}
                  </div>
                </div>
                ${delBtnUrgent}
              </div>`;
            }
            return `<div class="flex items-center justify-between gap-2 border-l-2 ${borderCls} pl-3 py-2.5 first:pt-1 last:pb-1">
              <div class="min-w-0">
                <p class="truncate font-semibold text-white">${escapeHtml(cleanTitle)}</p>
                <div class="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11.5px] text-slate-400">
                  <span>${escapeHtml(dateStr)} ${escapeHtml(timeStr)}</span>
                  <span class="rounded px-1.5 py-0.5 text-[11px] font-medium ${tagCls}">${isWork ? 'งาน' : 'ส่วนตัว'}</span>
                  ${pendingTag}
                </div>
              </div>
              ${delBtnNorm}
            </div>`;
          }).join('');
          calEl.querySelectorAll('[data-del-ev]').forEach((btn) => {
            btn.addEventListener('click', async () => {
              const id = btn.getAttribute('data-del-ev');
              if (!id) return;
              const ok = await showConfirmModal({
                title: 'ลบนัดหมายนี้?',
                message: 'นัดหมายจะถูกลบออกจาก Google Calendar ของคุณ',
                confirmLabel: 'ลบนัดหมาย',
                danger: true,
              });
              if (!ok) return;
              const r = await sendDashboardAction('event_delete', { event_id: id });
              if (r.status === 'ok') {
                showToast(r.queued ? `เก็บคำสั่งลบนัดเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : ('ลบนัดหมายเรียบร้อย' + (r.demo ? ' (ตัวอย่าง)' : '')), { type: r.queued ? 'warn' : 'success' });
                if (!r.demo && !r.queued) fetchLiveData(true);
                else renderOverviewCalendarAndTasks();
              } else showToast('ลบไม่สำเร็จ: ' + (r.error || r.status), { type: 'error' });
            });
          });
        }
        refreshIcons(calEl);
      }

      // Tasks with Filter Pills + Overdue Highlight + Edit Modal
      const filterWrap = document.getElementById('taskFilterPills');
      if (filterWrap) {
        filterWrap.querySelectorAll('[data-task-filter]').forEach((btn) => {
          const active = btn.getAttribute('data-task-filter') === state.taskFilter;
          btn.className = 'rounded-md px-2 py-0.5 transition ' + (active ? 'pill-theme-active font-semibold' : 'font-medium text-slate-400 hover:text-white');
        });
      }

      const taskEl = document.getElementById('ovTasksList');
      const taskCnt = document.getElementById('ovTasksCount');
      const allTasks = Array.isArray(state.data.tasks) ? state.data.tasks : [];
      const todayIso = getTodayIso();
      const isOverdue = (t) => String(t.status || 'Open').toLowerCase() !== 'done' && t.due_date && String(t.due_date).slice(0, 10) < todayIso;
      const openCount = allTasks.filter((t) => String(t.status || 'Open').toLowerCase() !== 'done').length;
      if (taskCnt) taskCnt.textContent = String(openCount);

      const filteredTasks = allTasks.filter((t) => {
        const done = String(t.status || 'Open').toLowerCase() === 'done';
        if (state.taskFilter === 'open') return !done;
        if (state.taskFilter === 'done') return done;
        if (state.taskFilter === 'overdue') return isOverdue(t);
        return true;
      });

      if (taskEl) {
        if (!filteredTasks.length) {
          taskEl.innerHTML = renderEmptyState({
            icon: 'check-circle-2',
            title: state.taskFilter === 'overdue' ? 'ไม่มีงานเกินกำหนด 🎉' : (state.taskFilter === 'done' ? 'ยังไม่มีงานที่ทำเสร็จ' : 'ไม่มีงานค้าง 🎉'),
            subtitle: state.taskFilter === 'all' ? 'พิมพ์เพิ่มงานด่วนด้านบนได้เลย' : 'สลับตัวกรองเพื่อดูงานอื่น',
          });
        } else {
          taskEl.innerHTML = filteredTasks.slice(0, 20).map((t) => {
            const done = String(t.status || 'Open').toLowerCase() === 'done';
            const overdue = isOverdue(t);
            const pri = String(t.priority || 'Medium');
            const priCls = pri === 'High' ? 'bg-rose-500/15 text-rose-300' : (pri === 'Low' ? 'bg-slate-700 text-slate-300' : 'bg-amber-500/15 text-amber-300');
            const isLocalOnly = String(t.task_id || '').startsWith('TK_LOCAL_');
            const pendingTag = t._pendingSync ? '<span class="rounded bg-amber-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-amber-300">รอซิงก์</span>' : '';
            const overdueTag = overdue ? '<span class="rounded bg-rose-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-rose-300">เกินกำหนด</span>' : '';
            return `<div class="flex items-start justify-between gap-2 py-2.5 first:pt-1 last:pb-1 ${overdue ? 'rounded-lg border-l-2 border-l-rose-500 bg-rose-950/20 pl-2' : ''}">
              <div class="flex min-w-0 flex-1 items-start gap-2.5">
                <input type="checkbox" ${done ? 'checked' : ''} ${isLocalOnly ? 'disabled' : ''} data-toggle-task="${escapeHtml(t.task_id || '')}" aria-label="เปลี่ยนสถานะงาน" class="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-emerald-500" />
                <div class="min-w-0 flex-1">
                  <button type="button" data-edit-task="${escapeHtml(t.task_id || '')}" class="block max-w-full text-left text-xs font-medium transition hover:underline ${done ? 'line-through text-slate-500' : (overdue ? 'text-rose-100' : 'text-white')} sm:text-sm">${escapeHtml(t.title || '-')}</button>
                  <div class="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                    ${t.due_date ? `<span class="${overdue ? 'font-semibold text-rose-300' : ''}">${escapeHtml(shortDate(t.due_date))}${t.due_time ? ' ' + escapeHtml(t.due_time) : ''}</span>` : ''}
                    <span class="rounded px-1.5 py-0.5 font-semibold ${priCls}">${escapeHtml(pri)}</span>
                    ${overdueTag}
                    ${pendingTag}
                  </div>
                </div>
              </div>
              ${isLocalOnly ? '' : `<div class="flex shrink-0 items-center gap-0.5">
                <button type="button" data-edit-task="${escapeHtml(t.task_id || '')}" title="แก้ไขงาน" aria-label="แก้ไขงาน" class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white">
                  <i data-lucide="pencil" class="h-3.5 w-3.5"></i>
                </button>
                <button type="button" data-del-task="${escapeHtml(t.task_id || '')}" title="ลบงาน" aria-label="ลบงาน" class="rounded-lg p-1.5 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300">
                  <i data-lucide="x" class="h-3.5 w-3.5"></i>
                </button>
              </div>`}
            </div>`;
          }).join('');

          taskEl.querySelectorAll('[data-edit-task]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const id = btn.getAttribute('data-edit-task');
              const task = (state.data.tasks || []).find((x) => x.task_id === id);
              if (task && !String(task.task_id || '').startsWith('TK_LOCAL_')) {
                openEditTaskModal(task);
              }
            });
          });

          taskEl.querySelectorAll('[data-toggle-task]').forEach((cb) => {
            cb.addEventListener('change', async () => {
              const id = cb.getAttribute('data-toggle-task');
              const nextStatus = cb.checked ? 'Done' : 'Open';
              const prevStatus = cb.checked ? 'Open' : 'Done';
              hapticTap(10);
              const r = await sendOptimisticAction('task_toggle', { task_id: id, status: nextStatus });
              if (r && r.status === 'ok') {
                showToast(r.queued ? `เก็บสถานะงานเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : (nextStatus === 'Done' ? 'ปิดงานแล้ว ✅' : 'เปิดงานกลับแล้ว'), {
                  type: r.queued ? 'warn' : 'success',
                  actionLabel: r.queued ? '' : 'เลิกทำ',
                  onAction: r.queued ? null : async () => {
                    await sendOptimisticAction('task_toggle', { task_id: id, status: prevStatus });
                    showToast('คืนสถานะงานเดิมแล้ว', { type: 'info' });
                  },
                });
              } else {
                showToast('อัปเดตไม่สำเร็จ: ' + ((r && (r.error || r.status)) || 'error'), { type: 'error' });
              }
            });
          });

          taskEl.querySelectorAll('[data-del-task]').forEach((btn) => {
            btn.addEventListener('click', async () => {
              const id = btn.getAttribute('data-del-task');
              const removedTask = cloneJson((state.data.tasks || []).find((x) => x.task_id === id) || null);
              hapticTap(10);
              const r = await sendOptimisticAction('task_delete', { task_id: id });
              if (r && r.status === 'ok') {
                showToast(r.queued ? `เก็บคำสั่งลบงานเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : 'ลบงานแล้ว', {
                  type: r.queued ? 'warn' : 'info',
                  actionLabel: (!r.queued && removedTask) ? 'เลิกทำ' : '',
                  onAction: (!r.queued && removedTask) ? async () => {
                    await sendOptimisticAction('task_add', {
                      title: removedTask.title,
                      due_date: removedTask.due_date,
                      due_time: removedTask.due_time,
                      priority: removedTask.priority,
                      category: removedTask.category,
                      notes: removedTask.notes,
                    });
                    showToast('กู้คืนงานกลับมาแล้ว ✅', { type: 'success' });
                  } : null,
                });
              } else showToast('ลบไม่สำเร็จ', { type: 'error' });
            });
          });
        }
        refreshIcons(taskEl);
      }
    }

    function computeMonthBudgetView(monthTxs) {
      const b = state.data.budgets || {};
      const spentMap = {};
      monthTxs.filter((t) => t.type !== 'รายรับ').forEach((t) => {
        const c = t.category || 'อื่นๆ';
        spentMap[c] = (spentMap[c] || 0) + (Number(t.amount) || 0);
      });
      const rawItems = Array.isArray(b.items) ? b.items : [];
      const items = rawItems.map((it) => {
        const limit = Number(it.monthly_limit || 0);
        const spent = spentMap[it.category] != null ? spentMap[it.category] : 0;
        const pct = limit > 0 ? (spent / limit) * 100 : 0;
        return { category: it.category, monthly_limit: limit, spent, pct, _pendingSync: Boolean(it._pendingSync) };
      }).sort((a, c) => c.pct - a.pct);
      const totalLimit = items.reduce((s, i) => s + i.monthly_limit, 0) || Number(b.total_limit || 0);
      const totalSpent = Object.values(spentMap).reduce((s, v) => s + v, 0);
      const allTxs = (state.data && state.data.transactions) || [];
      const activeCycle = state.financeMonth && state.financeMonth !== 'all'
        ? getPayCycleInfo(state.financeMonth, allTxs)
        : getPayCycleInfo(getCurrentPayCycleId(allTxs), allTxs);
      const daysInCycle = activeCycle.days_in_cycle || 30;
      const dayOfCycle = activeCycle.is_future ? 1 : Math.max(1, activeCycle.day_of_cycle || 1);
      const monthElapsedPct = Math.max(3, Math.min(98, Number(activeCycle.progress_pct || Math.round((dayOfCycle / daysInCycle) * 100))));
      const dailyAvg = totalSpent / dayOfCycle;
      const projected = dailyAvg * daysInCycle;
      return { items, totalLimit, totalSpent, projected, dailyAvg, monthElapsedPct, cycle: activeCycle };
    }

    function renderBudgetsWidgets(monthTxs) {
      const view = computeMonthBudgetView(monthTxs);
      const ovBox = document.getElementById('ovBudgetsBox');
      const finBox = document.getElementById('fBudgetsList');
      const burnSub = document.getElementById('fBudgetBurnSub');
      if (burnSub) {
        const c = view.cycle;
        const paceNote = ` • ผ่านรอบ ${c ? c.progress_pct : view.monthElapsedPct}% (${formatBaht(view.dailyAvg)}/วัน)`;
        burnSub.textContent = `ใช้ไปแล้ว ${formatBahtExact(view.totalSpent)} • คาดการณ์สิ้นรอบ ~${formatBaht(view.projected)}` +
          (view.totalLimit > 0 ? ` (งบรวม ${formatBaht(view.totalLimit)})` : '') + paceNote;
      }
      const serverBudgetMap = {};
      if (state.data && state.data.budgets && state.data.budgets.month === state.financeMonth) {
        (state.data.budgets.items || []).forEach((b) => {
          serverBudgetMap[b.category] = b;
        });
      }
      const makeHtml = (list) => {
        if (!list.length) {
          return renderEmptyState({
            icon: 'pie-chart',
            title: 'ยังไม่ได้ตั้งงบประมาณหมวดหมู่',
            subtitle: 'ตั้งงบต่อรอบเงินเดือนเพื่อดูจุดเทียบเวลา (Cycle-Pace) แบบเรียลไทม์',
            actionLabel: '+ ตั้งงบรอบนี้',
            actionAttr: 'data-trigger-click="openBudgetModalBtn"',
          });
        }
        const pacePct = view.monthElapsedPct;
        return list.map((it) => {
          const sb = serverBudgetMap[it.category];
          const isOverPace = (sb && sb.pace_status === 'OVER_PACE') || (view.cycle && view.cycle.is_current && it.pct > pacePct + 8 && it.pct < 100);
          const barW = Math.min(100, Math.round(it.pct));
          const cls = it.pct >= 100 ? 'bg-rose-500' : ((isOverPace || it.pct >= 80) ? 'bg-amber-400' : 'bg-emerald-400');
          const txtCls = it.pct >= 100 ? 'text-rose-300' : ((isOverPace || it.pct >= 80) ? 'text-amber-300' : 'text-slate-300');
          const paceTag = it.pct >= 100
            ? '<span class="ml-1.5 rounded bg-rose-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-rose-300">เกินงบ</span>'
            : (isOverPace ? '<span class="ml-1.5 rounded bg-amber-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-amber-300">⚡เร็วกว่าเวลา</span>' : '');
          const pendingTag = it._pendingSync ? '<span class="ml-1.5 rounded bg-amber-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-amber-300">รอซิงก์</span>' : '';
          return `<div>
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-semibold text-white">${escapeHtml(it.category)}${paceTag}${pendingTag}</span>
              <span class="num-display sensitive-val ${txtCls}">${formatBaht(it.spent)} / ${formatBaht(it.monthly_limit)} (${it.pct.toFixed(0)}%)</span>
            </div>
            <div class="budget-bar-wrap mt-1.5">
              <div class="budget-bar-fill ${cls}" style="width:${barW}%"></div>
              <div class="budget-pace-marker" style="left:${pacePct}%" title="ผ่านรอบเงินเดือนแล้ว ${pacePct}%"></div>
            </div>
          </div>`;
        }).join('');
      };
      if (ovBox) {
        if (view.items.length) {
          ovBox.innerHTML = '<div class="space-y-2.5">' + makeHtml(view.items.slice(0, 2)) + '</div>';
        } else {
          const bills = (Array.isArray(state.data.recurringBills) ? state.data.recurringBills : []).filter((b) => b.enabled !== false);
          const billSum = bills.reduce((s, b) => s + (Number(b.amount) || 0), 0);
          const fc = state.data && state.data.financeForecast;
          const upCnt = fc && Array.isArray(fc.upcoming_bills_7d) ? fc.upcoming_bills_7d.length : 0;
          ovBox.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-1.5 text-slate-400">
            <span>คาดการณ์สิ้นรอบ: <strong class="num-display sensitive-val text-amber-300">~${formatBaht(view.projected)}</strong></span>
            <span>บิลประจำ: <strong class="num-display sensitive-val text-slate-200">${bills.length} บิล (${formatBaht(billSum)}/รอบ)</strong>${upCnt ? ` • ใกล้ครบ ${upCnt}` : ''}</span>
          </div>`;
        }
      }
      if (finBox) {
        finBox.innerHTML = makeHtml(view.items);
        refreshIcons(finBox);
      }
      renderRecurringBillsWidget(monthTxs);
    }

    function isBillPaidThisMonth(bill, monthTxs) {
      if (!bill || !Array.isArray(monthTxs)) return false;
      const idTag = `[bill:${String(bill.bill_id || '').toLowerCase()}]`;
      const billName = String(bill.name || '').trim().toLowerCase();
      const billAmt = Number(bill.amount || 0);
      return monthTxs.some((t) => {
        if (t.type === 'รายรับ') return false;
        const note = String(t.note || '').toLowerCase();
        const item = String(t.item || '').trim().toLowerCase();
        if (bill.bill_id && (note.includes(idTag) || item.includes(idTag))) return true;
        if (billName && item === billName && Math.abs(Number(t.amount || 0) - billAmt) <= Math.max(5, billAmt * 0.05)) return true;
        return false;
      });
    }

    function renderRecurringBillsWidget(monthTxs) {
      const box = document.getElementById('fRecurringBillsList');
      const sub = document.getElementById('fRecurringSub');
      if (!box) return;
      const bills = Array.isArray(state.data.recurringBills) ? state.data.recurringBills : [];
      const activeTotal = bills.filter((b) => b.enabled !== false).reduce((s, b) => s + (Number(b.amount) || 0), 0);
      const allTxs = (state.data && state.data.transactions) || [];
      const activeCycle = state.financeMonth && state.financeMonth !== 'all'
        ? getPayCycleInfo(state.financeMonth, allTxs)
        : getPayCycleInfo(getCurrentPayCycleId(allTxs), allTxs);
      const todayIso = getCycleAnchorYmd();
      const txsToCheck = Array.isArray(monthTxs) ? monthTxs : getFinanceMonthTransactions(allTxs);
      const paidCount = bills.filter((b) => b.enabled !== false && isBillPaidThisMonth(b, txsToCheck)).length;
      const upcomingCnt = bills.filter((b) => {
        if (b.enabled === false || isBillPaidThisMonth(b, txsToCheck)) return false;
        const dd = resolveBillDueDateInCycle(b.due_day, activeCycle);
        const diff = diffDaysYmd(todayIso, dd);
        return diff >= 0 && diff <= 7;
      }).length;

      if (sub) {
        sub.textContent = `ยอดประจำรวม: ${formatBahtExact(activeTotal)}/รอบ • จ่ายแล้ว ${paidCount}/${bills.filter((b) => b.enabled !== false).length}` + (upcomingCnt ? ` • ใกล้ครบกำหนด: ${upcomingCnt}` : '');
      }
      if (!bills.length) {
        box.innerHTML = renderEmptyState({
          icon: 'repeat',
          title: 'ยังไม่มีบิลประจำต่อรอบเงินเดือน',
          subtitle: 'เพิ่มค่าเน็ต, ค่าเช่า หรือ Subscription เพื่อกดจ่ายได้ใน 1 แตะ',
          actionLabel: '+ เพิ่มบิลประจำ',
          actionAttr: 'data-trigger-click="openRecurringModalBtn"',
        });
        refreshIcons(box);
        return;
      }
      box.innerHTML = bills.map((b) => {
        const active = b.enabled !== false;
        const paid = active && isBillPaidThisMonth(b, txsToCheck);
        const dueDay = Number(b.due_day || 1);
        const dueDate = resolveBillDueDateInCycle(dueDay, activeCycle);
        const diffDays = diffDaysYmd(todayIso, dueDate);
        const isOverdue = active && !paid && diffDays < 0;
        const isDueSoon = active && !paid && diffDays >= 0 && diffDays <= 3;
        const isLocalOnly = String(b.bill_id || '').startsWith('BILL_LOCAL_');
        const pendingTag = b._pendingSync ? '<span class="rounded bg-amber-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-amber-300">รอซิงก์</span>' : '';

        let statusBadge = '';
        if (paid) {
          statusBadge = '<span class="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">✓ จ่ายแล้วรอบนี้</span>';
        } else if (isOverdue) {
          statusBadge = `<span class="rounded-full bg-rose-500/20 px-2 py-0.5 text-[11px] font-semibold text-rose-300">เลยกำหนด (${formatThaiDayMonth(dueDate)})</span>`;
        } else if (isDueSoon) {
          statusBadge = `<span class="rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-semibold text-amber-300">ครบกำหนดใน ${diffDays === 0 ? 'วันนี้' : diffDays + ' วัน'}</span>`;
        }

        const payBtn = (active && !paid && !isLocalOnly)
          ? `<button type="button" data-rec-pay="${escapeHtml(b.bill_id)}" class="btn-theme-soft rounded-lg px-2.5 py-1 text-[11.5px] font-semibold">จ่ายแล้ว</button>`
          : '';

        return `<div class="flex flex-wrap items-center justify-between gap-2 py-2.5">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="font-semibold ${active ? 'text-white' : 'text-slate-500 line-through'}">${escapeHtml(b.name)}</span>
              <span class="rounded bg-slate-800 px-1.5 py-0.5 text-[11px] text-slate-300">${escapeHtml(b.category || 'อื่นๆ')}</span>
              ${statusBadge}
              ${pendingTag}
            </div>
            <p class="mt-0.5 text-[11.5px] text-slate-400">รอบนี้ครบ ${formatThaiDayMonth(dueDate)} (ทุกวันที่ ${dueDay}) • ${escapeHtml(b.payment_method || 'โอนเงิน')}</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="num-display sensitive-val font-bold ${active ? (paid ? 'text-emerald-300' : 'text-rose-300') : 'text-slate-500'}">${formatBahtExact(b.amount)}</span>
            ${payBtn}
            ${isLocalOnly ? '' : `<button type="button" data-rec-toggle="${escapeHtml(b.bill_id)}" data-rec-next="${active ? '0' : '1'}" class="rounded-lg border border-slate-700 px-2 py-1 text-[11px] font-semibold ${active ? 'text-emerald-300' : 'text-slate-400'}">${active ? 'เปิด' : 'พัก'}</button>
            <button type="button" data-rec-del="${escapeHtml(b.bill_id)}" aria-label="ลบบิลประจำ" class="rounded-lg p-1.5 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300"><i data-lucide="trash-2" class="h-3.5 w-3.5"></i></button>`}
          </div>
        </div>`;
      }).join('');

      box.querySelectorAll('[data-rec-pay]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const bill_id = btn.getAttribute('data-rec-pay');
          const bill = (state.data.recurringBills || []).find((x) => x.bill_id === bill_id);
          if (!bill) return;
          hapticTap(12);
          const curCid = getCurrentPayCycleId(allTxs);
          const payDate = (state.financeMonth && /^\d{4}-\d{2}$/.test(state.financeMonth) && state.financeMonth !== curCid)
            ? resolveBillDueDateInCycle(bill.due_day || 15, getPayCycleInfo(state.financeMonth, allTxs))
            : getTodayIso();
          const r = await sendOptimisticAction('recurring_pay', {
            bill_id,
            date: payDate,
            name: bill.name,
            amount: Number(bill.amount || 0),
            category: bill.category || 'อื่นๆ',
            payment_method: bill.payment_method || 'โอนเงิน',
          });
          if (r && r.status === 'ok') {
            showToast(r.queued ? `เก็บการจ่ายบิลเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : `บันทึกจ่ายบิล "${bill.name}" เรียบร้อย ✅`, { type: r.queued ? 'warn' : 'success' });
          } else {
            showToast('บันทึกจ่ายบิลไม่สำเร็จ: ' + ((r && (r.error || r.status)) || 'error'), { type: 'error' });
          }
        });
      });

      box.querySelectorAll('[data-rec-toggle]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const bill_id = btn.getAttribute('data-rec-toggle');
          const enabled = btn.getAttribute('data-rec-next') === '1';
          hapticTap(10);
          const r = await sendOptimisticAction('recurring_toggle', { bill_id, enabled });
          if (r && r.status === 'ok') {
            showToast(r.queued ? `เก็บเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : (enabled ? 'เปิดบิลประจำแล้ว' : 'พักบิลประจำแล้ว'), {
              type: r.queued ? 'warn' : 'info',
              actionLabel: r.queued ? '' : 'เลิกทำ',
              onAction: r.queued ? null : async () => {
                await sendOptimisticAction('recurring_toggle', { bill_id, enabled: !enabled });
              },
            });
          }
        });
      });

      box.querySelectorAll('[data-rec-del]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const bill_id = btn.getAttribute('data-rec-del');
          if (!bill_id) return;
          const ok = await showConfirmModal({
            title: 'ลบบิลประจำรายการนี้?',
            message: 'รายการบิลประจำจะถูกลบออก (ประวัติรายจ่ายที่บันทึกไว้ก่อนหน้าจะยังอยู่)',
            confirmLabel: 'ลบบิลประจำ',
            danger: true,
          });
          if (!ok) return;
          const r = await sendDashboardAction('recurring_delete', { bill_id });
          if (r.status === 'ok') {
            showToast(r.queued ? `เก็บเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : 'ลบบิลประจำแล้ว', { type: r.queued ? 'warn' : 'success' });
            if (!r.demo && !r.queued) fetchLiveData(true); else renderAll();
          }
        });
      });
      refreshIcons(box);
    }

    function syncFinanceMonthOptions(allTxs) {
      const sel = document.getElementById('financeMonthSelect');
      const cycleSet = new Set();
      (allTxs || []).forEach((t) => {
        const d = String((t && t.date) || '').slice(0, 10);
        if (/^\d{4}-\d{2}-\d{2}$/.test(d)) {
          cycleSet.add(getPayCycleForDate(d, allTxs).cycle_id);
        }
      });
      const curCycleId = getCurrentPayCycleId(allTxs);
      cycleSet.add(curCycleId);
      const cycles = Array.from(cycleSet).sort((a, b) => b.localeCompare(a));
      if (!state.financeMonth || (state.financeMonth !== 'all' && !cycles.includes(state.financeMonth))) {
        state.financeMonth = cycles.includes(curCycleId) ? curCycleId : (cycles[0] || 'all');
      }
      if (sel) {
        sel.innerHTML = cycles.map((cid) => {
          const info = getPayCycleInfo(cid, allTxs);
          return `<option value="${escapeHtml(cid)}">${escapeHtml(info.label)}</option>`;
        }).join('') + '<option value="all">ทุกรอบ (ทั้งหมด)</option>';
        sel.value = state.financeMonth;
      }
    }

    function getFinanceMonthTransactions(allTxs) {
      const sorted = sortByDateAsc(allTxs, 'date');
      let byCycle = sorted;
      if (state.financeMonth && state.financeMonth !== 'all') {
        const cycle = getPayCycleInfo(state.financeMonth, allTxs);
        byCycle = sorted.filter((t) => {
          const d = String((t && t.date) || '').slice(0, 10);
          return d >= cycle.start_date && d <= cycle.end_date;
        });
      }
      return state.hideInternalTransfers ? byCycle.filter((t) => !isInternalTx(t)) : byCycle;
    }

    function renderPaydayModal() {
      const listEl = document.getElementById('paydayScheduleList');
      const moInp = document.getElementById('pPaydayMonth');
      const dtInp = document.getElementById('pPaydayDate');
      const allTxs = (state.data && state.data.transactions) || [];
      const curCycle = getPayCycleInfo(getCurrentPayCycleId(allTxs), allTxs);
      if (moInp && !moInp.value) {
        moInp.value = curCycle.start_ym;
      }
      if (dtInp && moInp && moInp.value && (!dtInp.value || !dtInp.value.startsWith(moInp.value))) {
        dtInp.value = resolvePaydayForCalMonth(moInp.value, allTxs).payday;
      }
      if (!listEl) return;
      const rows = [];
      for (let d = -2; d <= 4; d++) {
        const cid = shiftYearMonth(curCycle.cycle_id, d);
        const cInfo = getPayCycleInfo(cid, allTxs);
        const startPay = resolvePaydayForCalMonth(cInfo.start_ym, allTxs);
        const srcBadge = getPaydaySourceLabel(startPay.source);
        const isCurrent = cid === curCycle.cycle_id;
        rows.push(`<div class="flex flex-wrap items-center justify-between gap-2 py-2.5 ${isCurrent ? 'rounded-lg bg-slate-900/80 px-2' : ''}">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="font-semibold text-white">${escapeHtml(cInfo.short_title)}</span>
              ${isCurrent ? '<span class="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10.5px] font-semibold text-emerald-300">รอบปัจจุบัน</span>' : ''}
              <span class="rounded-full border px-1.5 py-0.5 text-[10.5px] font-medium ${srcBadge.cls}">${escapeHtml(srcBadge.text)}</span>
            </div>
            <p class="mt-0.5 text-[11px] text-slate-400">ช่วงรอบ: ${escapeHtml(cInfo.short_range)} (${cInfo.days_in_cycle} วัน) • เงินเดือนออก ${escapeHtml(formatThaiDayMonth(startPay.payday))}</p>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-pick-payday-ym="${escapeHtml(cInfo.start_ym)}" data-pick-payday-date="${escapeHtml(startPay.payday)}" class="rounded-lg border border-slate-700 px-2 py-1 text-[11px] font-semibold text-slate-300 hover:bg-slate-800 hover:text-white">แก้</button>
            ${startPay.source === 'manual' ? `<button type="button" data-reset-payday-ym="${escapeHtml(cInfo.start_ym)}" class="rounded-lg border border-rose-500/35 bg-rose-500/10 px-2 py-1 text-[11px] font-semibold text-rose-300 hover:bg-rose-500/20">รีเซ็ต</button>` : ''}
          </div>
        </div>`);
      }
      listEl.innerHTML = rows.join('');
      listEl.querySelectorAll('[data-pick-payday-ym]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (moInp) moInp.value = btn.getAttribute('data-pick-payday-ym') || '';
          if (dtInp) dtInp.value = btn.getAttribute('data-pick-payday-date') || '';
          if (dtInp) dtInp.focus();
        });
      });
      listEl.querySelectorAll('[data-reset-payday-ym]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const ym = btn.getAttribute('data-reset-payday-ym');
          if (!ym) return;
          hapticTap(10);
          const r = await sendOptimisticAction('payday_reset', { month: ym });
          if (r && r.status === 'ok') {
            showToast(`รีเซ็ตวันเงินเดือน ${ym} กลับเป็นอัตโนมัติแล้ว ✅`, { type: 'success' });
            renderPaydayModal();
          } else {
            showToast('รีเซ็ตไม่สำเร็จ', { type: 'error' });
          }
        });
      });
    }

    function computeCatStats(txs) {
      const expenseItems = txs.filter((t) => t.type !== 'รายรับ');
      const totalExpense = expenseItems.reduce((a, b) => a + (Number(b.amount) || 0), 0);
      const map = {};
      expenseItems.forEach((t) => {
        const c = t.category || 'อื่นๆ';
        if (!map[c]) map[c] = { amount: 0, count: 0 };
        map[c].amount += (Number(t.amount) || 0);
        map[c].count += 1;
      });
      const catStats = Object.entries(map)
        .map(([category, info]) => ({ category, count: info.count, amount: info.amount, pct: totalExpense > 0 ? (info.amount / totalExpense) * 100 : 0 }))
        .sort((a, b) => b.amount - a.amount);
      return { catStats, totalExpense };
    }

    function renderFinanceCatStats(catStats, totalExpense, monthLabel) {
      const monthEl = document.getElementById('fCatStatsMonth');
      const totalEl = document.getElementById('fCatStatsTotal');
      const box = document.getElementById('financeCatStatsList');
      const totalCount = catStats.reduce((s, c) => s + c.count, 0);
      if (monthEl) monthEl.textContent = (monthLabel === 'ทุกรอบ (ทั้งหมด)' ? 'รวมทุกรอบเงินเดือน' : monthLabel) + ' • คลิกหมวดเพื่อกรองรายการด้านล่าง';
      if (totalEl) totalEl.textContent = `${totalCount} รายการ • ${formatBahtExact(totalExpense)}`;
      if (!box) return;
      if (!catStats.length) {
        box.innerHTML = renderEmptyState({ icon: 'bar-chart-3', title: 'ไม่มีรายจ่ายในเดือนที่เลือก', subtitle: 'สามารถพิมพ์บันทึกรายจ่ายผ่านแชต Flower ได้เลย' });
        refreshIcons(box);
        return;
      }
      const maxAmt = catStats[0].amount || 1;
      box.innerHTML = catStats.map((c, idx) => {
        const color = CAT_COLORS[c.category] || '#94a3b8';
        const barPct = Math.max(3, Math.round((c.amount / maxAmt) * 100));
        const isActive = state.categoryFilter === c.category;
        return `<button type="button" data-cat-pick="${escapeHtml(c.category)}" class="w-full py-2.5 text-left transition hover:bg-slate-900/60 ${isActive ? 'pill-theme-active rounded-lg px-2' : ''}">
          <div class="flex items-center justify-between gap-2 text-xs sm:text-sm">
            <div class="flex min-w-0 items-center gap-2">
              <span class="num-display w-6 shrink-0 text-xs font-bold text-slate-400">#${idx + 1}</span>
              <span class="h-2.5 w-2.5 shrink-0 rounded-full" style="background:${color}"></span>
              <span class="truncate font-semibold text-white">${escapeHtml(c.category)}</span>
              <span class="num-display shrink-0 rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">${c.count}</span>
            </div>
            <div class="shrink-0 text-right">
              <span class="num-display sensitive-val font-bold text-rose-300">${formatBahtExact(c.amount)}</span>
              <span class="ml-1 text-[11.5px] text-slate-400">(${c.pct.toFixed(1)}%)</span>
            </div>
          </div>
          <div class="mt-1.5 ml-8 h-1.5 overflow-hidden rounded-full bg-slate-800/90">
            <div class="h-full rounded-full transition-all" style="width:${barPct}%;background:${color}"></div>
          </div>
        </button>`;
      }).join('');
      box.querySelectorAll('[data-cat-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = btn.getAttribute('data-cat-pick');
          state.categoryFilter = state.categoryFilter === picked ? 'all' : picked;
          const sel = document.getElementById('catFilter');
          if (sel) sel.value = state.categoryFilter;
          const txsNow = getFinanceMonthTransactions(state.data.transactions || []);
          renderTxTable(txsNow);
          renderFinanceCatStats(catStats, totalExpense, monthLabel);
        });
      });
    }

    function renderPaymentBreakdown(txs) {
      const el = document.getElementById('fPaymentBreakdown');
      if (!el) return;
      const map = {};
      txs.filter((t) => t.type !== 'รายรับ').forEach((t) => {
        const p = t.payment || 'ไม่ระบุ';
        map[p] = (map[p] || 0) + (Number(t.amount) || 0);
      });
      const rows = Object.entries(map).sort((a, b) => b[1] - a[1]);
      if (!rows.length) {
        el.innerHTML = renderEmptyState({ icon: 'credit-card', title: 'ไม่มีรายจ่ายในช่วงนี้' });
        refreshIcons(el);
        return;
      }
      const total = rows.reduce((s, r) => s + r[1], 0) || 1;
      el.innerHTML = rows.map(([name, amt]) => `<div class="flex items-center justify-between rounded-xl bg-slate-900/75 px-3 py-2">
        <span class="font-medium text-slate-200">${escapeHtml(name)}</span>
        <span class="num-display sensitive-val accent-text font-semibold">${formatBaht(amt)} <span class="text-[11px] text-slate-400">(${((amt / total) * 100).toFixed(0)}%)</span></span>
      </div>`).join('');
    }

    function renderTxTable(txs) {
      const tbody = document.getElementById('txTableBody');
      if (!tbody) return;
      const q = state.searchQuery.trim().toLowerCase();
      const filtered = [...txs].reverse().filter((t) => {
        if (state.categoryFilter !== 'all' && (t.category || 'อื่นๆ') !== state.categoryFilter) return false;
        if (q && !String(t.item || '').toLowerCase().includes(q) && !String(t.category || '').toLowerCase().includes(q) && !String(t.note || '').toLowerCase().includes(q)) return false;
        return true;
      });
      state.filteredTxCache = filtered;
      if (!filtered.length) {
        tbody.innerHTML = `<tr class="empty-row"><td colspan="6" class="px-4 py-4">${renderEmptyState({
          icon: 'receipt',
          title: 'ไม่พบรายการที่ตรงกับตัวกรอง',
          subtitle: 'ลองเปลี่ยนคำค้นหา หรือพิมพ์บันทึกรายการใหม่ผ่านแชต Flower',
        })}</td></tr>`;
        refreshIcons(tbody);
        return;
      }
      tbody.innerHTML = filtered.map((t, idx) => {
        const isInc = t.type === 'รายรับ';
        const canEdit = t.row_number != null && !t._pendingSync;
        const pendingBadge = t._pendingSync ? '<span class="ml-1.5 inline-block rounded bg-amber-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-amber-300">รอซิงก์</span>' : '';
        return `<tr class="hover:bg-slate-900/50">
          <td data-label="วันที่" class="whitespace-nowrap px-4 py-3 text-slate-400">${escapeHtml(t.date)}</td>
          <td data-label="หมวดหมู่" class="px-3 py-3"><span class="inline-block rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-200">${escapeHtml(t.category || 'อื่นๆ')}</span></td>
          <td data-label="รายการ" class="px-3 py-3 font-medium text-slate-200"><span>${escapeHtml(t.item || '-')}${pendingBadge}${t.note ? `<span class="block text-[11px] text-slate-500">${escapeHtml(t.note)}</span>` : ''}</span></td>
          <td data-label="ช่องทาง" class="px-3 py-3 text-slate-400">${escapeHtml(t.payment || '-')}</td>
          <td data-label="จำนวนเงิน" class="num-display sensitive-val whitespace-nowrap px-3 py-3 text-right font-semibold ${isInc ? 'text-emerald-400' : 'text-rose-400'}">${isInc ? '+' : '-'}${formatBahtExact(t.amount)}</td>
          <td data-label="จัดการ" class="whitespace-nowrap px-3 py-3 text-right">${canEdit ? `<button type="button" data-edit-tx="${idx}" class="btn-theme-soft rounded-lg px-2.5 py-1 text-xs font-medium">แก้</button>` : (t._pendingSync ? '<span class="text-[11px] text-amber-300/80">รอซิงก์</span>' : '<span class="text-[11px] text-slate-600">-</span>')}</td>
        </tr>`;
      }).join('');
      tbody.querySelectorAll('[data-edit-tx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tx = state.filteredTxCache[Number(btn.getAttribute('data-edit-tx'))];
          if (tx) openEditTxModal(tx);
        });
      });
    }

    function renderHealthTable(logs) {
      const tbody = document.getElementById('healthTableBody');
      if (!tbody) return;
      const rev = [...logs].reverse();
      if (!rev.length) {
        tbody.innerHTML = `<tr class="empty-row"><td colspan="8" class="px-4 py-4">${renderEmptyState({ icon: 'activity', title: 'ยังไม่มีข้อมูลสุขภาพในช่วงเวลานี้', subtitle: 'ซิงก์ Garmin LifeLog เพื่อดูสถิติรายวัน' })}</td></tr>`;
        refreshIcons(tbody);
        return;
      }
      tbody.innerHTML = rev.map((l) => {
        const sleepStr = l.sleep_hours ? (Number(l.sleep_hours).toFixed(1) + ' ชม.') : '-';
        const stageStr = (l.deep_min != null && l.rem_min != null) ? `<div class="text-[11px] text-slate-400">D${Number(l.deep_min)}/R${Number(l.rem_min)}m</div>` : '';
        const hrvBadge = l.hrv_status ? `<div class="text-[11px] text-slate-400">${escapeHtml(l.hrv_status)}</div>` : '';
        const bbHigh = l.body_battery != null && l.body_battery !== '' ? Number(l.body_battery) : null;
        const bbLow = l.bb_lowest != null && l.bb_lowest !== '' ? Number(l.bb_lowest) : null;
        const bbStr = bbHigh !== null ? (bbHigh + (bbLow !== null ? ' / ' + bbLow : '')) : '-';
        const intStr = l.intensity_min != null && l.intensity_min !== '' ? `<div class="text-[11px] font-semibold text-teal-300">${Number(l.intensity_min)} น. WHO</div>` : '';
        return `<tr class="hover:bg-slate-900/50">
          <td data-label="วันที่" class="whitespace-nowrap px-4 py-3 font-medium text-slate-200">${escapeHtml(l.date)}</td>
          <td data-label="นอน" class="px-3 py-3 text-center font-semibold text-indigo-300"><div>${sleepStr}${stageStr}</div></td>
          <td data-label="HRV" class="accent-text px-3 py-3 text-center"><div>${l.hrv_ms != null && l.hrv_ms !== '' ? Number(l.hrv_ms) + ' ms' : '-'}${hrvBadge}</div></td>
          <td data-label="ชีพจรพัก" class="px-3 py-3 text-center text-rose-300">${l.resting_hr ? Number(l.resting_hr) + ' bpm' : '-'}</td>
          <td data-label="BB (สูง/ต่ำ)" class="px-3 py-3 text-center text-teal-300">${bbStr}</td>
          <td data-label="ความเครียด" class="px-3 py-3 text-center text-amber-300">${l.stress_avg != null && l.stress_avg !== '' ? Number(l.stress_avg) : '-'}</td>
          <td data-label="ก้าว / WHO" class="px-3 py-3 text-right text-slate-300"><div>${l.steps ? Number(l.steps).toLocaleString('th-TH') : '-'}${intStr}</div></td>
          <td data-label="ออกกำลังกาย" class="px-4 py-3 text-slate-300">${escapeHtml(l.exercise || '-')}</td>
        </tr>`;
      }).join('');
    }

    function getBotLiveStatusMeta(bot) {
      if (!bot) {
        return { label: '● OFFLINE', badgeCls: 'bg-slate-800 border border-slate-700 text-slate-400', isStale: true, ageTxt: '' };
      }
      const st = String(bot.state || 'OFFLINE').toUpperCase();
      const rc = String(bot.remote_command || 'RUNNING').toUpperCase();
      const modeUp = String(bot.mode || '').toUpperCase();
      const acctUp = String(bot.account_type || '').toUpperCase();
      const parsed = parseIsoOrThDate(bot.updated_at);
      let isStale = false;
      let ageTxt = '';
      if (parsed) {
        const diffMin = Math.floor((Date.now() - parsed.getTime()) / 60000);
        ageTxt = formatRelativeTh(bot.updated_at);
        if (state.mode !== 'demo' && diffMin >= 10) isStale = true;
      }

      // Red ONLY for Kill-Switch or MT5 Algo Off
      if (st.includes('KILL')) {
        return { label: '● KILL-SWITCH', badgeCls: 'bg-rose-500/20 border border-rose-500/50 text-rose-300', isStale, ageTxt };
      }
      if (bot.algo_enabled === false) {
        return { label: '● ALGO OFF', badgeCls: 'bg-rose-500/20 border border-rose-500/50 text-rose-300', isStale, ageTxt };
      }
      // Gray when stopped / offline / paused
      if (isStale || st === 'OFFLINE' || st === 'STOPPED') {
        return { label: isStale && ageTxt ? `● STOPPED (${ageTxt})` : '● STOPPED', badgeCls: 'bg-slate-800 border border-slate-700 text-slate-400', isStale: true, ageTxt };
      }
      if (st.includes('PAUSED') || rc === 'PAUSED') {
        return { label: '● PAUSED', badgeCls: 'bg-slate-800 border border-slate-600 text-slate-300', isStale: false, ageTxt };
      }
      // Emerald REAL LIVE when online
      const isDry = modeUp.includes('DRY');
      const isDemo = !isDry && (acctUp === 'DEMO' || modeUp.includes('DEMO'));
      const liveLabel = isDry ? '● DRY RUN' : (isDemo ? '● DEMO LIVE' : '● REAL LIVE');
      return { label: liveLabel, badgeCls: 'live-emerald-badge', isStale: false, ageTxt };
    }

    function normPairSymbol(s) {
      return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    }

    function pairSymbolMatches(sym, target) {
      const a = normPairSymbol(sym);
      const b = normPairSymbol(target);
      if (!a || !b) return false;
      return a === b || a.replace(/C$/, '') === b.replace(/C$/, '');
    }

    function detectLondonBstWindow(bot) {
      const sd = (bot && bot.structural_desk && typeof bot.structural_desk === 'object') ? bot.structural_desk : {};
      const rules = Array.isArray(sd.rules) ? sd.rules : [];
      const eurRule = rules.find((r) => r && (r.rule_id === 'eur_london_short' || pairSymbolMatches(r.symbol, 'EURUSDc')));
      const winStr = String((eurRule && eurRule.window_th) || '');
      if (winStr.startsWith('15:')) return { isBst: true, xauEurStartMin: 15 * 60, xauEurLabel: '15:00', eurExitMin: winStr.includes('19:00') ? 19 * 60 : 20 * 60, eurExitLabel: winStr.includes('19:00') ? '19:00' : '20:00' };
      if (winStr.startsWith('16:')) return { isBst: false, xauEurStartMin: 16 * 60, xauEurLabel: '16:00', eurExitMin: 20 * 60, eurExitLabel: '20:00' };
      let isBst = false;
      try {
        const tzPart = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', timeZoneName: 'short' }).format(new Date());
        isBst = /\bBST\b/i.test(tzPart);
      } catch (e) {}
      return {
        isBst,
        xauEurStartMin: isBst ? 15 * 60 : 16 * 60,
        xauEurLabel: isBst ? '15:00' : '16:00',
        eurExitMin: isBst ? 19 * 60 : 20 * 60,
        eurExitLabel: isBst ? '19:00' : '20:00',
      };
    }

    function render24hTimeline(bot) {
      const bannerEl = document.getElementById('botTimelineActiveBanner');
      const clockEl = document.getElementById('botTimelineClock');
      const seasonEl = document.getElementById('botTimelineSeasonTag');
      const barEl = document.getElementById('botTimelineBar');
      const milesEl = document.getElementById('botTimelineMilestones');
      if (!barEl || !milesEl) return;

      const hm = formatBangkokHm(new Date()) || '12:00';
      const [hNum, mNum] = hm.split(':').map(Number);
      const bkkMin = (Number.isFinite(hNum) ? hNum : 12) * 60 + (Number.isFinite(mNum) ? mNum : 0);
      // Minutes elapsed since 06:00 TH (0..1439)
      const relMin = (bkkMin - 360 + 1440) % 1440;
      const nowPct = Math.max(0.5, Math.min(99.5, (relMin / 1440) * 100));

      const win = detectLondonBstWindow(bot);
      const toRel = (clockMin) => (clockMin - 360 + 1440) % 1440;
      const toPct = (clockMin) => (toRel(clockMin) / 1440) * 100;

      const sd = (bot && bot.structural_desk && typeof bot.structural_desk === 'object') ? bot.structural_desk : {};
      const sdRules = Array.isArray(sd.rules) ? sd.rules : [];
      const isStructuralMode = !bot || Boolean(sd.xau_tom_enabled) || sdRules.some((r) => r && r.rule_id === 'xau_tom_long') || bot.xau_technical_enabled === false;

      if (clockEl) clockEl.textContent = `${hm} น.`;
      if (seasonEl) seasonEl.textContent = win.isBst ? 'BST (London 15:00 น.)' : 'GMT (London 16:00 น.)';

      if (isStructuralMode) {
        const tStart = 0;                       // 06:00
        const tGotobiStart = toRel(7 * 60 + 30); // 07:30
        const tXauStart = toRel(9 * 60);         // 09:00
        const tGotobiExit = toRel(9 * 60 + 30);  // 09:30
        const tEurStart = toRel(win.xauEurStartMin); // 16:00 / 15:00
        const tEurExit = toRel(win.eurExitMin);      // 20:00 / 19:00
        const tXauExit = toRel(3 * 60);          // 03:00

        let activeText = 'รอบ 24 ชม. 4-Sleeve Structural Desk (06:00 → 06:00 น.)';
        let activeIdx = 0;
        if (relMin < tGotobiStart) {
          activeIdx = 0;
          activeText = '🌅 เปิดรอบวันใหม่ — รอ USDJPYc / EURJPYc Gotobi เวลา 07:30 น.';
        } else if (relMin < tXauStart) {
          activeIdx = 1;
          activeText = '🟢 ช่วง Gotobi Tokyo (USDJPYc 07:30 • EURJPYc ME 07:55) — ปิด 09:30 น.';
        } else if (relMin < tGotobiExit) {
          activeIdx = 2;
          activeText = '🟢 ช่วง Gotobi + XAUUSDc TOM (09:00 น. เฉพาะ T+1..T+3) — ปิด Gotobi 09:30 น.';
        } else if (relMin < tEurStart) {
          activeIdx = 3;
          activeText = `⏸️ ปิดรอบ Gotobi แล้ว — รอเปิด EURUSDc London เวลา ${win.xauEurLabel} น. (ดูแล XAU TOM ถ้ามี)`;
        } else if (relMin < tEurExit) {
          activeIdx = 4;
          activeText = `🟢 กำลังทำงาน: EURUSDc London Short (${win.xauEurLabel}–${win.eurExitLabel} น.) + XAU TOM`;
        } else if (relMin < tXauExit) {
          activeIdx = 5;
          activeText = `🟡 ปิดรอบ EURUSDc แล้ว — ดูแลไม้ XAUUSDc TOM จนถึงเวลาปิดอัตโนมัติ 03:00 น.`;
        } else {
          activeIdx = 6;
          activeText = '🛡️ จบรอบเทรด 4-Sleeve แล้ว — เตรียมสรุปรายวัน + ตารางพรุ่งนี้ทาง LINE 06:11 น.';
        }

        if (bannerEl) bannerEl.textContent = activeText;

        const segGotobiLeft = toPct(7 * 60 + 30);
        const segGotobiW = toPct(9 * 60 + 30) - segGotobiLeft;
        const segXauLeft = toPct(9 * 60);
        const segXauW = toPct(3 * 60) - segXauLeft;
        const segEurLeft = toPct(win.xauEurStartMin);
        const segEurW = toPct(win.eurExitMin) - segEurLeft;
        const segRestLeft = toPct(3 * 60);
        const segRestW = 100 - segRestLeft;

        barEl.innerHTML = `
          <div class="timeline-24h-seg" style="left:${segXauLeft.toFixed(2)}%;width:${segXauW.toFixed(2)}%;background:rgba(245,158,11,0.24);" title="09:00–03:00 XAUUSDc TOM Long (T+1..T+3 จ.–พฤ.)"></div>
          <div class="timeline-24h-seg" style="left:${segGotobiLeft.toFixed(2)}%;width:${segGotobiW.toFixed(2)}%;background:linear-gradient(90deg,rgba(139,92,246,0.65),rgba(45,212,191,0.65));" title="07:30–09:30 USDJPYc + EURJPYc Gotobi"></div>
          <div class="timeline-24h-seg" style="left:${segEurLeft.toFixed(2)}%;width:${segEurW.toFixed(2)}%;background:linear-gradient(90deg,rgba(16,185,129,0.62),rgba(56,189,248,0.62));" title="${win.xauEurLabel}–${win.eurExitLabel} EURUSDc London Short"></div>
          <div class="timeline-24h-seg" style="left:${segRestLeft.toFixed(2)}%;width:${segRestW.toFixed(2)}%;background:rgba(100,116,139,0.28);" title="03:00–06:00 Standby & Summary"></div>
          <div class="timeline-24h-elapsed" style="width:${nowPct.toFixed(2)}%;"></div>
          <div class="timeline-24h-needle" style="left:${nowPct.toFixed(2)}%;" title="เวลาไทยปัจจุบัน ${hm} น."></div>
        `;

        const milestones = [
          { time: '06:00', label: 'START', rel: tStart, tone: 'text-slate-300' },
          { time: '07:30', label: 'GOTOBI', rel: tGotobiStart, tone: 'text-violet-300' },
          { time: '09:00', label: 'XAU TOM', rel: tXauStart, tone: 'text-amber-300' },
          { time: '09:30', label: 'GOTOBI EXIT', rel: tGotobiExit, tone: 'text-teal-300' },
          { time: win.xauEurLabel, label: 'EUR LONDON', rel: tEurStart, tone: 'text-emerald-300' },
          { time: win.eurExitLabel, label: 'EUR EXIT', rel: tEurExit, tone: 'accent-text' },
          { time: '03:00', label: 'XAU EXIT', rel: tXauExit, tone: 'text-amber-300' },
          { time: '06:00', label: 'SUMMARY', rel: 1440, tone: 'text-slate-300' },
        ];

        milesEl.innerHTML = milestones.map((ms, idx) => {
          const isActive = idx === activeIdx;
          const isPassed = idx < activeIdx;
          const cls = isActive ? 'is-active' : (isPassed ? 'is-passed' : '');
          return `<div class="timeline-milestone-chip ${cls}">
            <span class="num-display text-[11px] font-bold ${isActive ? 'text-emerald-300' : 'text-white'}">${escapeHtml(ms.time)}</span>
            <span class="mt-0.5 truncate w-full text-[10px] font-semibold tracking-tight ${isActive ? 'text-emerald-200' : ms.tone}">${escapeHtml(ms.label)}</span>
          </div>`;
        }).join('');
        return;
      }

      const tStart = 0; // 06:00
      const tJpyStart = toRel(7 * 60 + 30);   // 07:30 -> 90
      const tJpyExit = toRel(9 * 60 + 30);    // 09:30 -> 210
      const tXauEur = toRel(win.xauEurStartMin); // 16:00 -> 600 (15:00 BST -> 540)
      const tEurExit = toRel(win.eurExitMin); // 20:00 -> 840
      const tXauCut = toRel(1 * 60);          // 01:00 -> 1140
      const tGuard = toRel(3 * 60 + 45);      // 03:45 -> 1305

      let activeText = 'รอบ 24 ชม. (06:00 → 06:00 น.)';
      let activeIdx = 0;
      if (relMin < tJpyStart) {
        activeIdx = 0;
        activeText = '🌅 เปิดรอบวันใหม่ — รอ USDJPYc Gotobi เริ่มทำงาน 07:30 น.';
      } else if (relMin < tJpyExit) {
        activeIdx = 1;
        activeText = '🟢 กำลังทำงาน: USDJPYc Gotobi (07:30–09:30 น.)';
      } else if (relMin < tXauEur) {
        activeIdx = 2;
        activeText = `⏸️ ปิดรอบ JPY แล้ว — รอเปิด XAUUSDc + EURUSDc เวลา ${win.xauEurLabel} น.`;
      } else if (relMin < tEurExit) {
        activeIdx = 3;
        activeText = `🟢 กำลังทำงาน: XAUUSDc + EURUSDc พร้อมกัน (${win.xauEurLabel}–${win.eurExitLabel} น.)`;
      } else if (relMin < tXauCut) {
        activeIdx = 4;
        activeText = `🟢 กำลังทำงาน: XAUUSDc รอบค่ำ–NY (EURUSDc จบรอบ ${win.eurExitLabel} น.)`;
      } else if (relMin < tGuard) {
        activeIdx = 5;
        activeText = '🟡 XAUUSDc งดเปิดไม้ใหม่ (XAU CUT) — ดูแลไม้เปิดอยู่ถึง 03:45 น.';
      } else {
        activeIdx = 6;
        activeText = '🛡️ Guard Mode ดูแลพอร์ตข้ามคืน — เตรียมสรุปรายวัน 06:00 น.';
      }

      if (bannerEl) bannerEl.textContent = activeText;

      const segJpyLeft = toPct(7 * 60 + 30);
      const segJpyW = toPct(9 * 60 + 30) - segJpyLeft;
      const segBothLeft = toPct(win.xauEurStartMin);
      const segBothW = toPct(win.eurExitMin) - segBothLeft;
      const segXauLeft = toPct(win.eurExitMin);
      const segXauW = toPct(1 * 60) - segXauLeft;
      const segGuardLeft = toPct(1 * 60);
      const segGuardW = 100 - segGuardLeft;

      barEl.innerHTML = `
        <div class="timeline-24h-seg" style="left:${segJpyLeft.toFixed(2)}%;width:${segJpyW.toFixed(2)}%;background:linear-gradient(90deg,rgba(139,92,246,0.55),rgba(56,189,248,0.55));" title="07:30–09:30 USDJPYc Gotobi"></div>
        <div class="timeline-24h-seg" style="left:${segBothLeft.toFixed(2)}%;width:${segBothW.toFixed(2)}%;background:linear-gradient(90deg,rgba(16,185,129,0.55),rgba(229,192,123,0.62));" title="${win.xauEurLabel}–${win.eurExitLabel} XAUUSDc + EURUSDc"></div>
        <div class="timeline-24h-seg" style="left:${segXauLeft.toFixed(2)}%;width:${segXauW.toFixed(2)}%;background:rgba(245,158,11,0.45);" title="${win.eurExitLabel}–01:00 XAUUSDc"></div>
        <div class="timeline-24h-seg" style="left:${segGuardLeft.toFixed(2)}%;width:${segGuardW.toFixed(2)}%;background:rgba(100,116,139,0.34);" title="01:00–06:00 XAU Cut & Guard"></div>
        <div class="timeline-24h-elapsed" style="width:${nowPct.toFixed(2)}%;"></div>
        <div class="timeline-24h-needle" style="left:${nowPct.toFixed(2)}%;" title="เวลาไทยปัจจุบัน ${hm} น."></div>
      `;

      const milestones = [
        { time: '06:00', label: 'START', rel: tStart, tone: 'text-slate-300' },
        { time: '07:30', label: 'JPY GOTOBI', rel: tJpyStart, tone: 'text-violet-300' },
        { time: '09:30', label: 'JPY EXIT', rel: tJpyExit, tone: 'text-sky-300' },
        { time: win.xauEurLabel, label: 'XAU+EUR', rel: tXauEur, tone: 'text-emerald-300' },
        { time: win.eurExitLabel, label: 'EUR EXIT', rel: tEurExit, tone: 'accent-text' },
        { time: '01:00', label: 'XAU CUT', rel: tXauCut, tone: 'text-amber-300' },
        { time: '03:45', label: 'GUARD', rel: tGuard, tone: 'text-indigo-300' },
        { time: '06:00', label: 'SUMMARY', rel: 1440, tone: 'text-slate-300' },
      ];

      milesEl.innerHTML = milestones.map((ms, idx) => {
        const isActive = idx === activeIdx;
        const isPassed = idx < activeIdx;
        const cls = isActive ? 'is-active' : (isPassed ? 'is-passed' : '');
        return `<div class="timeline-milestone-chip ${cls}">
          <span class="num-display text-[11px] font-bold ${isActive ? 'text-emerald-300' : 'text-white'}">${escapeHtml(ms.time)}</span>
          <span class="mt-0.5 truncate w-full text-[10px] font-semibold tracking-tight ${isActive ? 'text-emerald-200' : ms.tone}">${escapeHtml(ms.label)}</span>
        </div>`;
      }).join('');
    }

    function updateBotHeartbeatBanner(bot) {
      const badge = document.getElementById('botLiveBadge');
      const modeBadge = document.getElementById('botModeBadge');
      const hbText = document.getElementById('botHeartbeatText');
      if (!bot || !badge || !hbText) return;
      const meta = getBotLiveStatusMeta(bot);
      badge.className = 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ' + meta.badgeCls;
      badge.textContent = meta.label;

      const sd = (bot.structural_desk && typeof bot.structural_desk === 'object') ? bot.structural_desk : null;
      if (modeBadge) {
        if (sd && sd.exit_mode) {
          modeBadge.textContent = `24H • ${sd.exit_mode}`;
          modeBadge.classList.remove('hidden');
        } else {
          modeBadge.classList.add('hidden');
        }
      }
      hbText.textContent = `อัปเดตล่าสุด: ${bot.updated_at || '-'} (${meta.ageTxt || 'สด'}) • รอบ 24 ชม. 06:00–06:00 น. • สรุป LINE 06:11 น.`;
      render24hTimeline(bot);
    }

    function inferTradingSessionDate(updatedAtStr) {
      const m = String(updatedAtStr || '').trim().match(/^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}):(\d{2}))?/);
      if (!m) return formatBangkokYmd(new Date());
      const d = m[1];
      const hr = m[2] !== undefined ? Number(m[2]) : 16;
      if (!isNaN(hr) && hr < 16) {
        const dt = new Date(d + 'T12:00:00Z');
        dt.setUTCDate(dt.getUTCDate() - 1);
        return dt.toISOString().slice(0, 10);
      }
      return d;
    }

    function addDaysIso(dateStr, days) {
      const dt = new Date(String(dateStr).slice(0, 10) + 'T12:00:00Z');
      dt.setUTCDate(dt.getUTCDate() + days);
      return dt.toISOString().slice(0, 10);
    }

    function buildAccountEquityAnalytics(bot, trades, rawHistory) {
      const hist = Array.isArray(rawHistory) ? rawHistory.filter((h) => h && h.date && (Number(h.equity) > 0 || Number(h.balance) > 0)) : [];
      const cur = String((bot && bot.currency) || (hist.length && hist[hist.length - 1].currency) || 'USC').toUpperCase();
      const accountType = String((bot && bot.account_type) || (hist.length && hist[hist.length - 1].account_type) || 'REAL').toUpperCase();
      const isCent = cur === 'USC';
      const usdToAcct = isCent ? 100 : 1;

      const autoTrades = (Array.isArray(trades) ? trades : [])
        .filter((t) => /\[AUTOBOT\]/i.test((t.setup || '') + ' ' + (t.notes || '')))
        .map((t) => ({
          date: String(t.date || '').trim().slice(0, 10),
          pair: String(t.pair || 'XAUUSD').trim() + (t.is_cent && !/c$/i.test(String(t.pair || '')) ? 'c' : ''),
          side: String(t.side || ''),
          lot: Number(t.lot) || 0,
          pnl_usd: Number(t.pnl_usd) || 0,
          pnl_acct: Number(((Number(t.pnl_usd) || 0) * usdToAcct).toFixed(2)),
          outcome: String(t.outcome || ''),
        }))
        .filter((t) => /^\d{4}-\d{2}-\d{2}$/.test(t.date));

      const tradesByDate = {};
      autoTrades.forEach((t) => {
        if (!tradesByDate[t.date]) {
          tradesByDate[t.date] = { trades_count: 0, wins: 0, losses: 0, realized_pnl: 0 };
        }
        const bucket = tradesByDate[t.date];
        bucket.trades_count += 1;
        if (t.pnl_acct > 0) bucket.wins += 1;
        else if (t.pnl_acct < 0) bucket.losses += 1;
        bucket.realized_pnl = Number((bucket.realized_pnl + t.pnl_acct).toFixed(2));
      });

      const byDate = {};
      const hasSnapshots = hist.length > 0;

      if (hasSnapshots) {
        hist.forEach((h) => {
          const d = String(h.date || '').trim().slice(0, 10);
          if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return;
          const td = tradesByDate[d];
          const eqVal = Number(h.equity) || Number(h.balance) || 0;
          const balVal = Number(h.balance) || eqVal;
          const dPnl = Number(h.daily_pnl) || 0;
          const startEq = Number(h.start_equity) > 0 ? Number(h.start_equity) : Number((eqVal - dPnl).toFixed(2));
          byDate[d] = {
            date: d,
            start_equity: startEq,
            balance: balVal,
            equity: eqVal,
            floating_pnl: Number(h.floating_pnl) || Number((eqVal - balVal).toFixed(2)),
            daily_pnl: dPnl,
            daily_pnl_pct: Number(h.daily_pnl_pct) || (startEq > 0 ? Number(((dPnl / startEq) * 100).toFixed(2)) : 0),
            trades_count: Math.max(Number(h.trades_count) || 0, td ? td.trades_count : 0),
            wins: (Number(h.wins) || 0) > 0 ? Number(h.wins) : (td ? td.wins : 0),
            losses: (Number(h.losses) || 0) > 0 ? Number(h.losses) : (td ? td.losses : 0),
            realized_pnl: (Number(h.realized_pnl) || 0) !== 0 ? Number(h.realized_pnl) : (td ? td.realized_pnl : Number((dPnl - (Number(h.floating_pnl) || 0)).toFixed(2))),
            source: 'snapshot',
          };
        });

        if (bot && (Number(bot.equity) > 0 || Number(bot.balance) > 0)) {
          const liveDate = (bot.session_date && /^\d{4}-\d{2}-\d{2}$/.test(String(bot.session_date)))
            ? String(bot.session_date)
            : inferTradingSessionDate(bot.updated_at);
          const prev = byDate[liveDate];
          const td = tradesByDate[liveDate];
          const eqVal = Number(bot.equity) || Number(bot.balance) || 0;
          const balVal = Number(bot.balance) || eqVal;
          const dPnl = Number(bot.daily_pnl) || 0;
          const flt = Number(bot.floating_pnl) || Number((eqVal - balVal).toFixed(2));
          const startEq = Number(bot.session_start_equity) > 0
            ? Number(bot.session_start_equity)
            : (prev && prev.start_equity > 0 ? prev.start_equity : Number((eqVal - dPnl).toFixed(2)));
          const dPct = Number(bot.daily_pnl_pct) || (startEq > 0 ? Number(((dPnl / startEq) * 100).toFixed(2)) : 0);
          const liveTrades = Math.max(Number(bot.trades_today) || 0, prev ? prev.trades_count : 0, td ? td.trades_count : 0);
          const liveWins = (Number(bot.wins_today) || 0) > 0 ? Number(bot.wins_today) : Math.max(prev ? prev.wins : 0, td ? td.wins : 0);
          const liveLosses = (Number(bot.losses_today) || 0) > 0 ? Number(bot.losses_today) : Math.max(prev ? prev.losses : 0, td ? td.losses : 0);
          const liveRealized = bot.realized_pnl_today != null && bot.realized_pnl_today !== ''
            ? Number(bot.realized_pnl_today)
            : (td ? td.realized_pnl : Number((dPnl - flt).toFixed(2)));
          byDate[liveDate] = {
            date: liveDate,
            start_equity: startEq,
            balance: balVal,
            equity: eqVal,
            floating_pnl: flt,
            daily_pnl: dPnl,
            daily_pnl_pct: dPct,
            trades_count: liveTrades,
            wins: liveWins,
            losses: liveLosses,
            realized_pnl: liveRealized,
            source: 'live',
          };
        }

        const existingDates = Object.keys(byDate).sort();
        const earliestKnownDate = existingDates.length ? existingDates[0] : '9999-12-31';
        const earlierTradeDates = Object.keys(tradesByDate).filter((d) => d < earliestKnownDate).sort().reverse();
        if (earlierTradeDates.length) {
          let runningBal = byDate[earliestKnownDate].start_equity > 0
            ? byDate[earliestKnownDate].start_equity
            : byDate[earliestKnownDate].balance;
          earlierTradeDates.forEach((d) => {
            const td = tradesByDate[d];
            const endBal = Number(runningBal.toFixed(2));
            const startBal = Number((endBal - td.realized_pnl).toFixed(2));
            const pct = startBal > 0 ? Number(((td.realized_pnl / startBal) * 100).toFixed(2)) : 0;
            byDate[d] = {
              date: d,
              start_equity: startBal,
              balance: endBal,
              equity: endBal,
              floating_pnl: 0,
              daily_pnl: td.realized_pnl,
              daily_pnl_pct: pct,
              trades_count: td.trades_count,
              wins: td.wins,
              losses: td.losses,
              realized_pnl: td.realized_pnl,
              source: 'reconstructed',
            };
            runningBal = startBal;
          });
        }
      } else {
        const tradeDatesDesc = Object.keys(tradesByDate).sort().reverse();
        const liveCalDate = (bot && bot.updated_at && /^\d{4}-\d{2}-\d{2}/.test(String(bot.updated_at)))
          ? String(bot.updated_at).slice(0, 10)
          : formatBangkokYmd(new Date());
        const liveBal = bot && Number(bot.balance) > 0 ? Number(bot.balance) : 0;
        const liveEq = bot && Number(bot.equity) > 0 ? Number(bot.equity) : liveBal;
        const liveFlt = bot ? (Number(bot.floating_pnl) || Number((liveEq - liveBal).toFixed(2))) : 0;

        if (tradeDatesDesc.length) {
          let runningBal = liveBal > 0 ? liveBal : 1000;
          tradeDatesDesc.forEach((d, idx) => {
            const td = tradesByDate[d];
            const isLatestToday = idx === 0 && d === liveCalDate && liveBal > 0;
            const endBal = Number(runningBal.toFixed(2));
            const startBal = Number((endBal - td.realized_pnl).toFixed(2));
            const eqVal = isLatestToday ? Number(liveEq.toFixed(2)) : endBal;
            const fltVal = isLatestToday ? Number(liveFlt.toFixed(2)) : 0;
            const dPnl = Number((td.realized_pnl + fltVal).toFixed(2));
            const pct = startBal > 0 ? Number(((dPnl / startBal) * 100).toFixed(2)) : 0;
            byDate[d] = {
              date: d,
              start_equity: startBal,
              balance: endBal,
              equity: eqVal,
              floating_pnl: fltVal,
              daily_pnl: dPnl,
              daily_pnl_pct: pct,
              trades_count: td.trades_count + (isLatestToday ? Number(bot.open_positions_count || 0) : 0),
              wins: td.wins,
              losses: td.losses,
              realized_pnl: td.realized_pnl,
              source: isLatestToday ? 'live' : 'reconstructed',
            };
            runningBal = startBal;
          });
          if (liveBal > 0 && !byDate[liveCalDate] && (Math.abs(liveFlt) > 0.001 || Number(bot.open_positions_count || 0) > 0)) {
            const pct = liveBal > 0 ? Number(((liveFlt / liveBal) * 100).toFixed(2)) : 0;
            byDate[liveCalDate] = {
              date: liveCalDate,
              start_equity: liveBal,
              balance: liveBal,
              equity: liveEq,
              floating_pnl: liveFlt,
              daily_pnl: liveFlt,
              daily_pnl_pct: pct,
              trades_count: Number(bot.open_positions_count || 0),
              wins: 0,
              losses: 0,
              realized_pnl: 0,
              source: 'live',
            };
          }
        } else if (bot && (liveBal > 0 || liveEq > 0)) {
          const dPnl = Number(bot.daily_pnl) || 0;
          const startEq = Number(bot.session_start_equity) > 0 ? Number(bot.session_start_equity) : Number((liveEq - dPnl).toFixed(2));
          const dPct = Number(bot.daily_pnl_pct) || (startEq > 0 ? Number(((dPnl / startEq) * 100).toFixed(2)) : 0);
          byDate[liveCalDate] = {
            date: liveCalDate,
            start_equity: startEq,
            balance: liveBal,
            equity: liveEq,
            floating_pnl: liveFlt,
            daily_pnl: dPnl,
            daily_pnl_pct: dPct,
            trades_count: Number(bot.trades_today) || Number(bot.open_positions_count) || 0,
            wins: Number(bot.wins_today) || 0,
            losses: Number(bot.losses_today) || 0,
            realized_pnl: Number((dPnl - liveFlt).toFixed(2)),
            source: 'live',
          };
        }
      }

      const fullSeries = Object.keys(byDate).sort().map((d) => byDate[d]);
      const range = state.eqRange || '30';
      let series = fullSeries;
      if (range !== 'all' && fullSeries.length) {
        const daysNum = Number(range) || 30;
        const cutoffStr = addDaysIso(fullSeries[fullSeries.length - 1].date, -(daysNum - 1));
        series = fullSeries.filter((p) => p.date >= cutoffStr);
        if (!series.length) series = fullSeries.slice(-daysNum);
      }

      let peakEq = series.length ? Math.max(series[0].start_equity || 0, series[0].equity || 0) : 0;
      let maxDdPct = 0;
      series = series.map((p) => {
        if (p.equity > peakEq) peakEq = p.equity;
        const ddPct = peakEq > 0 ? Number((((peakEq - p.equity) / peakEq) * 100).toFixed(2)) : 0;
        if (ddPct > maxDdPct) maxDdPct = ddPct;
        return Object.assign({}, p, { dd_pct: ddPct });
      });

      const minDate = series.length ? series[0].date : '';
      const maxDate = series.length ? series[series.length - 1].date : '';
      const maxTradeDate = maxDate ? (hasSnapshots ? addDaysIso(maxDate, 1) : maxDate) : '';
      const rangeTrades = autoTrades.filter((t) => (!minDate || t.date >= minDate) && (!maxTradeDate || t.date <= maxTradeDate));

      const startEq = series.length
        ? (series[0].start_equity > 0 ? series[0].start_equity : Number((series[0].equity - series[0].daily_pnl).toFixed(2)))
        : 0;
      const endEq = series.length ? series[series.length - 1].equity : 0;
      const netPnl = series.length ? Number((endEq - startEq).toFixed(2)) : 0;
      const netReturnPct = startEq > 0 ? Number(((netPnl / startEq) * 100).toFixed(2)) : 0;

      const sumDailyTrades = series.reduce((s, p) => s + (Number(p.trades_count) || 0), 0);
      const sumDailyWins = series.reduce((s, p) => s + (Number(p.wins) || 0), 0);
      const sumDailyLosses = series.reduce((s, p) => s + (Number(p.losses) || 0), 0);
      const trWins = rangeTrades.filter((t) => t.pnl_acct > 0);
      const trLosses = rangeTrades.filter((t) => t.pnl_acct < 0);

      const useDailyWl = (sumDailyWins + sumDailyLosses) > (trWins.length + trLosses.length);
      const totalWins = useDailyWl ? sumDailyWins : trWins.length;
      const totalLosses = useDailyWl ? sumDailyLosses : trLosses.length;
      const totalTrades = Math.max(sumDailyTrades, rangeTrades.length, totalWins + totalLosses);
      const closedWl = totalWins + totalLosses;
      const winRatePct = closedWl > 0 ? Number(((totalWins / closedWl) * 100).toFixed(1)) : 0;

      const useTradeLevelStats = rangeTrades.length >= 2;
      const posVals = useTradeLevelStats
        ? trWins.map((t) => t.pnl_acct)
        : series.map((p) => p.daily_pnl).filter((v) => v > 0);
      const negVals = useTradeLevelStats
        ? trLosses.map((t) => Math.abs(t.pnl_acct))
        : series.map((p) => p.daily_pnl).filter((v) => v < 0).map((v) => Math.abs(v));
      const grossProfit = Number(posVals.reduce((s, v) => s + v, 0).toFixed(2));
      const grossLoss = Number(negVals.reduce((s, v) => s + v, 0).toFixed(2));
      const profitFactor = grossLoss > 0 ? Number((grossProfit / grossLoss).toFixed(2)) : (grossProfit > 0 ? 9.99 : 0);
      const avgWin = posVals.length ? Number((grossProfit / posVals.length).toFixed(2)) : 0;
      const avgLoss = negVals.length ? Number((grossLoss / negVals.length).toFixed(2)) : 0;
      const expectancy = useTradeLevelStats
        ? Number((rangeTrades.reduce((s, t) => s + t.pnl_acct, 0) / rangeTrades.length).toFixed(2))
        : (series.length ? Number((series.reduce((s, p) => s + p.daily_pnl, 0) / series.length).toFixed(2)) : 0);

      let maxWinStreak = 0, maxLossStreak = 0, curW = 0, curL = 0;
      const streakSeq = useTradeLevelStats ? rangeTrades.map((t) => t.pnl_acct) : series.map((p) => p.daily_pnl);
      streakSeq.forEach((v) => {
        if (v > 0) { curW += 1; curL = 0; if (curW > maxWinStreak) maxWinStreak = curW; }
        else if (v < 0) { curL += 1; curW = 0; if (curL > maxLossStreak) maxLossStreak = curL; }
      });

      let bestDay = null;
      let worstDay = null;
      series.forEach((p) => {
        if (!bestDay || p.daily_pnl > bestDay.daily_pnl) bestDay = p;
        if (!worstDay || p.daily_pnl < worstDay.daily_pnl) worstDay = p;
      });

      const pairMap = {};
      rangeTrades.forEach((t) => {
        const key = t.pair || 'XAUUSDc';
        if (!pairMap[key]) pairMap[key] = { pair: key, trades: 0, wins: 0, losses: 0, gp: 0, gl: 0, net: 0, floating: 0 };
        const pm = pairMap[key];
        pm.trades += 1;
        if (t.pnl_acct > 0) { pm.wins += 1; pm.gp += t.pnl_acct; }
        else if (t.pnl_acct < 0) { pm.losses += 1; pm.gl += Math.abs(t.pnl_acct); }
        pm.net = Number((pm.net + t.pnl_acct).toFixed(2));
      });
      if (bot && Array.isArray(bot.open_positions)) {
        bot.open_positions.forEach((op) => {
          const key = String(op.symbol || bot.symbol || 'XAUUSDc');
          if (!pairMap[key]) pairMap[key] = { pair: key, trades: 0, wins: 0, losses: 0, gp: 0, gl: 0, net: 0, floating: 0 };
          pairMap[key].floating = Number((pairMap[key].floating + (Number(op.floating_pnl) || 0)).toFixed(2));
        });
      }
      const pairStats = Object.keys(pairMap)
        .map((k) => {
          const pm = pairMap[k];
          const wr = pm.trades > 0 ? Number(((pm.wins / pm.trades) * 100).toFixed(1)) : 0;
          const pf = pm.gl > 0 ? Number((pm.gp / pm.gl).toFixed(2)) : (pm.gp > 0 ? 9.99 : 0);
          return Object.assign({}, pm, { win_rate_pct: wr, profit_factor: pf });
        })
        .sort((a, b) => b.net - a.net);

      const hasReconstructed = series.some((p) => p.source === 'reconstructed');
      const sourceLabel = hasSnapshots
        ? (hasReconstructed ? 'MT5 Snapshots + TradeJournal' : 'ข้อมูลจริง MT5 Snapshots')
        : (rangeTrades.length ? 'คำนวณจากยอด MT5 + TradeJournal' : 'ยอดเรียลไทม์ MT5 วันนี้');

      return {
        cur, accountType, isCent, series, startEq, endEq, peakEq, netPnl, netReturnPct, maxDdPct,
        totalTrades, totalWins, totalLosses, winRatePct, grossProfit, grossLoss, profitFactor,
        avgWin, avgLoss, expectancy, useTradeLevelStats, maxWinStreak, maxLossStreak,
        bestDay, worstDay,
        avgTradesPerDay: series.length ? Number((totalTrades / series.length).toFixed(1)) : 0,
        todayTrades: series.length ? series[series.length - 1].trades_count : 0,
        pairStats, sourceLabel,
      };
    }

    function renderDailyPnlHeatmap(analytics) {
      const box = document.getElementById('eqPnlHeatmapBox');
      const grid = document.getElementById('eqPnlHeatmapGrid');
      const hint = document.getElementById('eqPnlHeatmapHint');
      if (!box || !grid) return;
      const series = (analytics && Array.isArray(analytics.series) ? analytics.series : []).slice(-28);
      if (!series.length) {
        box.classList.add('hidden');
        return;
      }
      box.classList.remove('hidden');
      const cur = analytics.cur || 'USC';
      const maxAbs = Math.max(...series.map((p) => Math.abs(Number(p.daily_pnl) || 0)), 1);

      grid.innerHTML = series.map((p, idx) => {
        const val = Number(p.daily_pnl || 0);
        const intensity = Math.min(1, Math.abs(val) / maxAbs);
        let bg = 'rgba(30, 41, 59, 0.72)';
        let txt = 'text-slate-300';
        if (val > 0) {
          bg = `rgba(16, 185, 129, ${(0.14 + intensity * 0.36).toFixed(2)})`;
          txt = 'text-emerald-200';
        } else if (val < 0) {
          bg = `rgba(244, 63, 94, ${(0.14 + intensity * 0.38).toFixed(2)})`;
          txt = 'text-rose-200';
        }
        const signed = `${val > 0 ? '+' : ''}${val.toFixed(1)}`;
        const tip = `${p.date}: ${signed} ${cur} (${p.daily_pnl_pct >= 0 ? '+' : ''}${Number(p.daily_pnl_pct || 0).toFixed(2)}%) • ${p.trades_count || 0} ไม้`;
        return `<button type="button" data-heat-idx="${idx}" title="${escapeHtml(tip)}" style="background:${bg}" class="pnl-heat-tile">
          <span class="text-[10.5px] text-slate-300/85">${escapeHtml(shortDate(p.date))}</span>
          <span class="num-display sensitive-val text-[11.5px] font-bold ${txt}">${escapeHtml(signed)}</span>
        </button>`;
      }).join('');

      grid.querySelectorAll('[data-heat-idx]').forEach((tile) => {
        const showDetail = () => {
          const pt = series[Number(tile.getAttribute('data-heat-idx'))];
          if (!pt || !hint) return;
          const sign = pt.daily_pnl > 0 ? '+' : '';
          hint.innerHTML = `<span class="num-display text-white">${escapeHtml(pt.date)}</span>: <strong class="num-display sensitive-val ${pt.daily_pnl >= 0 ? 'text-emerald-300' : 'text-rose-300'}">${sign}${Number(pt.daily_pnl || 0).toFixed(2)} ${escapeHtml(cur)} (${pt.daily_pnl_pct >= 0 ? '+' : ''}${Number(pt.daily_pnl_pct || 0).toFixed(2)}%)</strong> • ${pt.trades_count || 0} ไม้ (${pt.wins || 0}W/${pt.losses || 0}L)`;
        };
        tile.addEventListener('mouseenter', showDetail);
        tile.addEventListener('click', showDetail);
      });
    }

    function renderAccountEquitySection(bot) {
      const analytics = buildAccountEquityAnalytics(
        bot,
        state.data && state.data.trades,
        state.data && state.data.botEquityHistory
      );
      state.lastEquityAnalytics = analytics;

      const rangeWrap = document.getElementById('eqRangeTabs');
      if (rangeWrap) {
        const activeRange = state.eqRange || '30';
        rangeWrap.querySelectorAll('[data-eq-range]').forEach((btn) => {
          const active = btn.getAttribute('data-eq-range') === activeRange;
          btn.className = 'rounded-lg px-2 py-1 font-semibold transition ' + (active ? 'pill-theme-active' : 'text-slate-400 hover:text-white');
        });
      }
      const barWrap = document.getElementById('eqBarModeTabs');
      if (barWrap) {
        const activeMode = state.eqBarMode || 'pnl';
        barWrap.querySelectorAll('[data-eq-bar]').forEach((btn) => {
          const active = btn.getAttribute('data-eq-bar') === activeMode;
          const activeCls = activeMode === 'trades' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300';
          btn.className = 'rounded-lg px-2 py-1 font-semibold transition ' + (active ? activeCls : 'text-slate-400 hover:text-white');
        });
      }

      const metaEl = document.getElementById('eqMetaText');
      const badgeEl = document.getElementById('eqNetReturnBadge');
      const kpiEl = document.getElementById('eqKpiStrip');
      const dailyBody = document.getElementById('eqDailyBody');
      const dailyCntBadge = document.getElementById('eqDailyCountBadge');
      const pairBody = document.getElementById('eqPairBody');
      const extraEl = document.getElementById('eqExtraStats');
      const pairScopeEl = document.getElementById('eqPairScopeText');

      const cur = analytics.cur;
      const fmtVal = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const fmtSigned = (v) => `${Number(v || 0) >= 0 ? '+' : ''}${fmtVal(v)}`;
      const fmtUsdEq = (v) => analytics.isCent ? ` (≈${Number(v) >= 0 ? '+' : ''}$${(Number(v || 0) / 100).toFixed(2)} USD)` : '';

      renderDailyPnlHeatmap(analytics);

      if (!analytics.series.length) {
        if (metaEl) metaEl.textContent = 'ยังไม่มีข้อมูลบัญชีเทรด — รอการซิงก์จาก Auto-Bot';
        if (badgeEl) { badgeEl.textContent = '--'; badgeEl.className = 'num-display sensitive-val rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-400'; }
        if (kpiEl) kpiEl.innerHTML = '';
        if (dailyCntBadge) dailyCntBadge.textContent = '0 วัน';
        if (dailyBody) dailyBody.innerHTML = '<tr><td colspan="5" class="px-3 py-6 text-center text-slate-500">ยังไม่มีข้อมูลรายวัน</td></tr>';
        if (pairBody) pairBody.innerHTML = '<tr><td colspan="5" class="px-3 py-5 text-center text-slate-500">ยังไม่มีข้อมูลรายคู่เงิน</td></tr>';
        if (extraEl) extraEl.innerHTML = '';
        destroyChart('botAccountEquityChart');
        return;
      }

      const firstD = analytics.series[0].date;
      const lastD = analytics.series[analytics.series.length - 1].date;
      if (metaEl) {
        metaEl.textContent = `บัญชี ${analytics.accountType} (${cur}) • ${firstD} → ${lastD} (${analytics.series.length} วัน) • ${analytics.sourceLabel}`;
      }
      if (badgeEl) {
        const pos = analytics.netPnl >= 0;
        badgeEl.textContent = `${pos ? '+' : ''}${analytics.netReturnPct.toFixed(2)}% (${fmtSigned(analytics.netPnl)} ${cur})`;
        badgeEl.className = 'num-display sensitive-val rounded-full px-3 py-1 text-xs font-semibold ' + (pos ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/20 text-rose-300');
      }

      if (kpiEl) {
        const netCls = analytics.netPnl >= 0 ? 'text-emerald-400' : 'text-rose-400';
        const pfCls = analytics.profitFactor >= 1.5 ? 'text-emerald-400' : (analytics.profitFactor >= 1.0 ? 'text-amber-300' : 'text-rose-400');
        const ddCls = analytics.maxDdPct > 15 ? 'text-rose-400' : (analytics.maxDdPct > 8 ? 'text-amber-300' : 'accent-text');
        const bestStr = analytics.bestDay ? `${fmtSigned(analytics.bestDay.daily_pnl)}` : '-';
        const worstStr = analytics.worstDay ? `${fmtSigned(analytics.worstDay.daily_pnl)}` : '-';
        kpiEl.innerHTML = `
          <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p class="text-[11px] text-slate-400">กำไร/ขาดทุนสุทธิ</p>
            <p class="num-display sensitive-val mt-0.5 text-sm font-bold ${netCls}">${fmtSigned(analytics.netPnl)} <span class="text-[11px] font-normal">${escapeHtml(cur)}</span></p>
            <p class="sensitive-val mt-0.5 text-[11px] text-slate-400">${analytics.netReturnPct >= 0 ? '+' : ''}${analytics.netReturnPct.toFixed(2)}%${escapeHtml(fmtUsdEq(analytics.netPnl))}</p>
          </div>
          <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p class="text-[11px] text-slate-400">Win Rate</p>
            <p class="num-display accent-text mt-0.5 text-sm font-bold">${analytics.winRatePct.toFixed(1)}%</p>
            <p class="mt-0.5 text-[11px] text-slate-400"><span class="text-emerald-400">${analytics.totalWins} ชนะ</span> / <span class="text-rose-400">${analytics.totalLosses} แพ้</span></p>
          </div>
          <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p class="text-[11px] text-slate-400">Profit Factor</p>
            <p class="num-display mt-0.5 text-sm font-bold ${pfCls}">${analytics.profitFactor >= 9.99 ? '∞' : analytics.profitFactor.toFixed(2)}</p>
            <p class="sensitive-val mt-0.5 text-[11px] text-slate-400">+${fmtVal(analytics.grossProfit)} / -${fmtVal(analytics.grossLoss)}</p>
          </div>
          <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p class="text-[11px] text-slate-400">จำนวนไม้เข้า</p>
            <p class="num-display mt-0.5 text-sm font-bold text-white">${analytics.totalTrades} ไม้</p>
            <p class="mt-0.5 text-[11px] text-slate-400">เฉลี่ย ${analytics.avgTradesPerDay}/วัน • วันนี้ ${analytics.todayTrades} ไม้</p>
          </div>
          <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p class="text-[11px] text-slate-400">Max Drawdown</p>
            <p class="num-display mt-0.5 text-sm font-bold ${ddCls}">-${analytics.maxDdPct.toFixed(2)}%</p>
            <p class="sensitive-val mt-0.5 text-[11px] text-slate-400">Peak ${fmtVal(analytics.peakEq)} ${escapeHtml(cur)}</p>
          </div>
          <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p class="text-[11px] text-slate-400">วันดีสุด / แย่สุด</p>
            <p class="num-display sensitive-val mt-0.5 text-xs font-bold"><span class="text-emerald-400">${bestStr}</span> <span class="text-slate-500">/</span> <span class="text-rose-400">${worstStr}</span></p>
            <p class="mt-0.5 text-[11px] text-slate-400">${analytics.bestDay ? shortDate(analytics.bestDay.date) : '-'} / ${analytics.worstDay ? shortDate(analytics.worstDay.date) : '-'}</p>
          </div>
        `;
      }

      if (dailyCntBadge) dailyCntBadge.textContent = `${analytics.series.length} วัน`;
      if (dailyBody) {
        const rowsDesc = analytics.series.slice().reverse();
        dailyBody.innerHTML = rowsDesc.map((p) => {
          const pnlCls = p.daily_pnl > 0 ? 'text-emerald-400' : (p.daily_pnl < 0 ? 'text-rose-400' : 'text-slate-400');
          const wlHtml = (p.wins > 0 || p.losses > 0)
            ? `<span class="ml-1 text-[11px] text-slate-400">(${p.wins}W/${p.losses}L)</span>`
            : '';
          const liveDot = p.source === 'live'
            ? '<span class="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" title="Live วันนี้"></span>'
            : '';
          return `<tr class="hover:bg-slate-900/60">
            <td class="whitespace-nowrap px-3 py-2 font-medium text-slate-200">${escapeHtml(shortDate(p.date))}${liveDot}</td>
            <td class="whitespace-nowrap px-2 py-2 text-center"><span class="num-display rounded bg-slate-800 px-1.5 py-0.5 font-semibold text-white">${Number(p.trades_count || 0)}</span>${wlHtml}</td>
            <td class="num-display sensitive-val whitespace-nowrap px-2 py-2 text-right font-semibold ${pnlCls}">
              <div>${fmtSigned(p.daily_pnl)}</div>
              <div class="text-[11px] font-normal opacity-80">${p.daily_pnl_pct >= 0 ? '+' : ''}${Number(p.daily_pnl_pct || 0).toFixed(2)}%</div>
            </td>
            <td class="num-display sensitive-val whitespace-nowrap px-2 py-2 text-right text-slate-300">${fmtVal(p.balance)}</td>
            <td class="num-display sensitive-val whitespace-nowrap px-3 py-2 text-right font-semibold text-white">${fmtVal(p.equity)}</td>
          </tr>`;
        }).join('');
      }

      if (pairScopeEl) {
        pairScopeEl.textContent = state.eqRange === 'all' ? 'ทั้งหมด' : `${state.eqRange} วันล่าสุด`;
      }
      if (pairBody) {
        pairBody.innerHTML = !analytics.pairStats.length
          ? '<tr><td colspan="5" class="px-3 py-5 text-center text-slate-500">ยังไม่มีประวัติปิดไม้ในช่วงที่เลือก</td></tr>'
          : analytics.pairStats.map((pm) => {
              const pairUp = pm.pair.toUpperCase();
              const isEur = pairUp.includes('EUR');
              const isJpy = pairUp.includes('JPY');
              const badgeCls = isJpy ? 'bg-violet-500/20 text-violet-300' : (isEur ? 'pill-theme-active' : 'bg-amber-500/15 text-amber-300');
              const netCls = pm.net >= 0 ? 'text-emerald-400' : 'text-rose-400';
              const pfCls = pm.profit_factor >= 1.2 ? 'text-emerald-400' : (pm.profit_factor >= 1.0 ? 'text-amber-300' : 'text-rose-400');
              const fltSub = pm.floating !== 0
                ? `<div class="text-[11px] ${pm.floating >= 0 ? 'accent-text' : 'text-amber-300'}">Float ${fmtSigned(pm.floating)}</div>`
                : '';
              return `<tr class="hover:bg-slate-900/60">
                <td class="px-3 py-2"><span class="rounded px-1.5 py-0.5 text-[11px] font-bold ${badgeCls}">${escapeHtml(pm.pair)}</span></td>
                <td class="num-display px-2 py-2 text-right text-slate-200">${pm.trades} <span class="text-[11px] text-slate-400">(${pm.wins}W/${pm.losses}L)</span></td>
                <td class="num-display accent-text px-2 py-2 text-right">${pm.win_rate_pct.toFixed(1)}%</td>
                <td class="num-display px-2 py-2 text-right font-semibold ${pfCls}">${pm.profit_factor >= 9.99 ? '∞' : pm.profit_factor.toFixed(2)}</td>
                <td class="num-display sensitive-val px-3 py-2 text-right font-semibold ${netCls}"><div>${fmtSigned(pm.net)} ${escapeHtml(cur)}</div>${fltSub}</td>
              </tr>`;
            }).join('');
      }

      if (extraEl) {
        const unitLabel = analytics.useTradeLevelStats ? 'ไม้' : 'วัน';
        const expCls = analytics.expectancy >= 0 ? 'text-emerald-400' : 'text-rose-400';
        extraEl.innerHTML = `
          <div>
            <p class="text-[11px] text-slate-400">เฉลี่ยกำไร / ${unitLabel}ชนะ</p>
            <p class="num-display sensitive-val mt-0.5 font-bold text-emerald-400">+${fmtVal(analytics.avgWin)} ${escapeHtml(cur)}</p>
          </div>
          <div>
            <p class="text-[11px] text-slate-400">เฉลี่ยขาดทุน / ${unitLabel}แพ้</p>
            <p class="num-display sensitive-val mt-0.5 font-bold text-rose-400">-${fmtVal(analytics.avgLoss)} ${escapeHtml(cur)}</p>
          </div>
          <div>
            <p class="text-[11px] text-slate-400">Expectancy / ${unitLabel}</p>
            <p class="num-display sensitive-val mt-0.5 font-bold ${expCls}">${fmtSigned(analytics.expectancy)} ${escapeHtml(cur)}</p>
          </div>
          <div>
            <p class="text-[11px] text-slate-400">สถิติต่อเนื่องสูงสุด (${unitLabel})</p>
            <p class="num-display mt-0.5 font-bold"><span class="text-emerald-400">${analytics.maxWinStreak} ชนะติด</span> <span class="text-slate-500">/</span> <span class="text-rose-400">${analytics.maxLossStreak} แพ้ติด</span></p>
          </div>
        `;
      }
    }

    function renderBotDecisionsTable(decisions) {
      const decBody = document.getElementById('botDecisionsBody');
      const filt = state.botDecSymbolFilter || 'ALL';
      const list = Array.isArray(decisions) ? decisions : [];
      const filtered = filt === 'ALL'
        ? list
        : list.filter((d) => String(d.symbol || 'XAUUSD').toUpperCase().includes(filt));
      document.getElementById('botDecCount').textContent = `${filtered.length} รายการ`;

      const btnWrap = document.getElementById('botDecFilterBtns');
      if (btnWrap) {
        btnWrap.querySelectorAll('button[data-dec-sym]').forEach((btn) => {
          const active = btn.getAttribute('data-dec-sym') === filt;
          btn.className = 'rounded-lg px-2.5 py-1 font-semibold transition ' + (active ? 'pill-theme-active' : 'text-slate-400 hover:text-white');
        });
      }

      if (decBody) {
        if (!filtered.length) {
          decBody.innerHTML = `<tr class="empty-row"><td colspan="7" class="px-4 py-4">${renderEmptyState({ icon: 'radar', title: 'ยังไม่มีบันทึกการวิเคราะห์ในคู่เงินที่เลือก' })}</td></tr>`;
          refreshIcons(decBody);
          return;
        }
        decBody.innerHTML = filtered.map((d) => {
          const act = String(d.action || 'WAIT');
          const sym = String(d.symbol || 'XAUUSDc');
          const symUp = sym.toUpperCase();
          const isEur = symUp.includes('EUR');
          const isJpy = symUp.includes('JPY');
          const pxNum = Number(d.price || 0);
          const pxDigits = isJpy ? 3 : ((isEur || (pxNum > 0 && pxNum < 20)) ? 5 : 2);
          let actCls = 'bg-slate-800 text-slate-300';
          if (act.includes('OPEN') || act.includes('DRY_RUN')) actCls = 'bg-emerald-500/20 text-emerald-300';
          else if (act.includes('BLOCKED') || act.includes('ERROR') || act.includes('FAIL')) actCls = 'bg-rose-500/20 text-rose-300';
          else if (act.includes('BE') || act.includes('TRAIL') || act.includes('PARTIAL') || act.includes('TIME_STOP')) actCls = 'pill-theme-active';
          const symBadgeCls = isJpy ? 'bg-violet-500/20 text-violet-300' : (isEur ? 'pill-theme-active' : 'bg-amber-500/15 text-amber-300');
          return `<tr class="hover:bg-slate-900/60">
            <td data-label="เวลา" class="whitespace-nowrap px-3 py-2 text-slate-400">${escapeHtml(d.timestamp || '-')}</td>
            <td data-label="คู่เงิน" class="whitespace-nowrap px-2 py-2"><span class="rounded px-1.5 py-0.5 text-[11px] font-bold ${symBadgeCls}">${escapeHtml(sym)}</span></td>
            <td data-label="ราคา" class="num-display whitespace-nowrap px-2 py-2 text-right text-slate-200">${pxNum.toFixed(pxDigits)}</td>
            <td data-label="กลยุทธ์" class="whitespace-nowrap px-2 py-2 text-slate-300">${escapeHtml(d.strategy || '-')}</td>
            <td data-label="Score" class="num-display accent-text px-2 py-2 text-center font-semibold">${Number(d.score || 0)}</td>
            <td data-label="Action" class="whitespace-nowrap px-2 py-2 text-center"><span class="rounded-full px-2 py-0.5 text-[11px] font-semibold ${actCls}">${escapeHtml(act)}</span></td>
            <td data-label="เหตุผล" class="px-3 py-2 text-slate-300">${escapeHtml(d.reason || '-')}</td>
          </tr>`;
        }).join('');
      }
    }

    function renderOpenPositionTrackHtml(p, livePx, pxDigits) {
      const entry = Number(p.entry || 0);
      const sl = Number(p.sl || 0);
      const tp = Number(p.tp || 0);
      const isBuy = String(p.side || '').toLowerCase() === 'buy';
      if (!entry || !sl || !tp || sl === tp) return '';

      // Directional scale: 0% = SL, 100% = TP (so moving right is always toward profit!)
      const totalSpan = Math.abs(tp - sl);
      const toPct = (val) => {
        const raw = isBuy ? ((val - sl) / totalSpan) * 100 : ((sl - val) / totalSpan) * 100;
        return Math.max(2, Math.min(98, raw));
      };

      const entryPct = toPct(entry);
      let currentPx = Number(livePx);
      if (!Number.isFinite(currentPx) || currentPx <= 0) {
        const r = Number(p.r_multiple || 0);
        const riskDist = Math.abs(entry - sl);
        currentPx = isBuy ? entry + r * riskDist : entry - r * riskDist;
      }
      const livePct = toPct(currentPx);
      const inProfit = livePct >= entryPct;
      const fillLeft = Math.min(entryPct, livePct);
      const fillWidth = Math.max(1.5, Math.abs(livePct - entryPct));
      const fillBg = inProfit ? '#34d399' : '#fb7185';
      const dotBg = inProfit ? '#34d399' : '#fb7185';

      return `<div class="pos-track-wrap mt-2">
        <div class="mb-1 flex items-center justify-between text-[11px]">
          <span class="num-display text-rose-300">SL ${sl.toFixed(pxDigits)}</span>
          <span class="num-display text-slate-300">Entry ${entry.toFixed(pxDigits)} • <strong class="${inProfit ? 'text-emerald-300' : 'text-rose-300'}">Live ${currentPx.toFixed(pxDigits)}</strong></span>
          <span class="num-display text-emerald-300">TP ${tp.toFixed(pxDigits)}</span>
        </div>
        <div class="pos-track-rail">
          <div class="pos-track-fill" style="left:${fillLeft.toFixed(1)}%;width:${fillWidth.toFixed(1)}%;background:${fillBg};"></div>
          <div class="pos-tick-entry" style="left:${entryPct.toFixed(1)}%" title="Entry ${entry.toFixed(pxDigits)}"></div>
          <div class="pos-dot-live" style="left:${livePct.toFixed(1)}%;background:${dotBg};" title="Live ${currentPx.toFixed(pxDigits)}"></div>
        </div>
      </div>`;
    }

    function formatGotobiLabel(code) {
      const c = String(code || 'NONE').toUpperCase();
      if (c === 'MONTH_END_FRIDAY_GOTOBI') return 'MONTH-END FRIDAY GOTOBI';
      if (c === 'MONTH_END_GOTOBI') return 'MONTH-END GOTOBI';
      if (c === 'FRIDAY_GOTOBI') return 'FRIDAY GOTOBI';
      if (c === 'REGULAR_GOTOBI') return 'REGULAR GOTOBI';
      return 'NONE';
    }

    function formatRuleStatusPill(status, shadowPaused) {
      const st = shadowPaused ? 'SHADOW_PAUSED' : String(status || 'WAITING').toUpperCase();
      if (st === 'OPEN') return { text: 'OPEN', cls: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' };
      if (st === 'SHADOW_PAUSED') return { text: 'SHADOW PAUSED', cls: 'bg-rose-500/20 text-rose-300 border border-rose-500/40' };
      if (st === 'WAITING') return { text: 'WAITING', cls: 'bg-sky-500/15 text-sky-300 border border-sky-500/30' };
      if (st === 'DONE') return { text: 'DONE', cls: 'bg-emerald-500/15 text-emerald-300' };
      if (st === 'PASSED') return { text: 'PASSED', cls: 'bg-slate-800 text-slate-400' };
      if (st === 'OFF_DAY') return { text: 'OFF DAY', cls: 'bg-slate-800/90 text-slate-400' };
      return { text: st, cls: 'bg-slate-800 text-slate-300' };
    }

    function renderInlineCardPositionBox(pos, cur, pxDigits) {
      if (!pos) return '';
      const isBuy = String(pos.side || '').toLowerCase() === 'buy';
      const fp = Number(pos.floating_pnl || 0);
      const rMult = pos.r_multiple != null && pos.r_multiple !== '' ? Number(pos.r_multiple) : null;
      const boxCls = isBuy
        ? 'border-emerald-500/40 bg-emerald-950/40'
        : 'border-rose-500/40 bg-rose-950/40';
      const pillCls = isBuy
        ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/50'
        : 'bg-rose-500/25 text-rose-200 border border-rose-400/50';
      return `<div class="rounded-xl border ${boxCls} p-2.5 space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <span class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${pillCls}">${isBuy ? '● IN BUY' : '● IN SELL'}</span>
          <span class="num-display text-[11px] font-semibold text-slate-200">#${escapeHtml(pos.ticket || '-')} • ${Number(pos.lot || 0).toFixed(2)} Lot</span>
        </div>
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="num-display text-[11px] text-slate-300">@ ${Number(pos.entry || 0).toFixed(pxDigits)}</span>
          <div class="flex items-center gap-1.5">
            <span class="num-display sensitive-val font-bold ${fp >= 0 ? 'text-emerald-300' : 'text-rose-300'}">${fp >= 0 ? '+' : ''}${fp.toFixed(2)} ${escapeHtml(cur)}</span>
            ${rMult !== null ? `<span class="num-display rounded px-1.5 py-0.5 text-[11px] font-bold ${rMult >= 0 ? 'bg-emerald-500/20 text-emerald-200' : 'bg-rose-500/20 text-rose-200'}">${rMult >= 0 ? '+' : ''}${rMult.toFixed(2)}R</span>` : ''}
          </div>
        </div>
      </div>`;
    }

    function renderThreePairCards(bot, decisions) {
      const symWrap = document.getElementById('botSymbolCards');
      if (!symWrap || !bot) return {};
      const cur = bot.currency || 'USC';
      const snaps = Array.isArray(bot.symbol_snapshots) ? bot.symbol_snapshots : [];
      const sd = (bot.structural_desk && typeof bot.structural_desk === 'object') ? bot.structural_desk : {};
      const quotes = (sd.quotes && typeof sd.quotes === 'object') ? sd.quotes : {};
      const rules = Array.isArray(sd.rules) ? sd.rules : [];
      const ops = Array.isArray(bot.open_positions) ? bot.open_positions : [];
      const win = detectLondonBstWindow(bot);

      const xauSnap = snaps.find((s) => pairSymbolMatches(s && s.symbol, 'XAUUSDc')) || {};
      const eurSnap = snaps.find((s) => pairSymbolMatches(s && s.symbol, 'EURUSDc')) || {};
      const jpySnap = snaps.find((s) => pairSymbolMatches(s && s.symbol, 'USDJPYc')) || {};
      const ejSnap = snaps.find((s) => pairSymbolMatches(s && s.symbol, 'EURJPYc')) || {};

      const xauQuote = quotes.XAUUSDc || quotes.XAUUSD || {};
      const eurQuote = quotes.EURUSDc || quotes.EURUSD || {};
      const jpyQuote = quotes.USDJPYc || quotes.USDJPY || {};
      const ejQuote = quotes.EURJPYc || quotes.EURJPY || {};

      const xauPos = ops.find((p) => pairSymbolMatches(p && p.symbol, 'XAUUSDc')) || null;
      const eurPos = ops.find((p) => pairSymbolMatches(p && p.symbol, 'EURUSDc')) || null;
      const jpyPos = ops.find((p) => pairSymbolMatches(p && p.symbol, 'USDJPYc')) || null;
      const ejPos = ops.find((p) => pairSymbolMatches(p && p.symbol, 'EURJPYc')) || null;

      const xauPx = Number(xauQuote.price || xauSnap.price || bot.price || 0);
      const eurPx = Number(eurQuote.price || eurSnap.price || 0);
      const jpyPx = Number(jpyQuote.price || jpySnap.price || 0);
      const ejPx = Number(ejQuote.price || ejSnap.price || 0);

      const symPriceMap = {};
      if (xauPx > 0) symPriceMap.XAUUSDC = xauPx;
      if (eurPx > 0) symPriceMap.EURUSDC = eurPx;
      if (jpyPx > 0) symPriceMap.USDJPYC = jpyPx;
      if (ejPx > 0) symPriceMap.EURJPYC = ejPx;

      // Fallback spark for XAU from recent decisions if quotes.XAUUSDc.spark not provided
      const xauDecSpark = (Array.isArray(decisions) ? decisions : [])
        .filter((d) => pairSymbolMatches(d && d.symbol, 'XAUUSDc') && Number(d.price) > 0)
        .slice(0, 12)
        .map((d) => Number(d.price))
        .reverse();
      const xauSpark = Array.isArray(xauQuote.spark) && xauQuote.spark.length >= 2
        ? xauQuote.spark
        : (Array.isArray(xauSnap.spark) && xauSnap.spark.length >= 2 ? xauSnap.spark : xauDecSpark);
      const eurSpark = Array.isArray(eurQuote.spark) ? eurQuote.spark : [];
      const jpySpark = Array.isArray(jpyQuote.spark) ? jpyQuote.spark : [];
      const ejSpark = Array.isArray(ejQuote.spark) ? ejQuote.spark : [];

      const pal = getThemePalette();

      // --- 1) XAUUSDc Card (Structural TOM T+1..T+3 or Legacy Technical fallback) ---
      const xauRule = rules.find((r) => r && (r.rule_id === 'xau_tom_long' || pairSymbolMatches(r.symbol, 'XAUUSDc'))) || {};
      const isXauStructural = Boolean(sd.xau_tom_enabled) || xauRule.rule_id === 'xau_tom_long';
      const xauDigits = Number(xauQuote.digits || xauSnap.digits || 2);
      const xauOpen = xauPos ? 1 : (String(xauRule.status || '').toUpperCase() === 'OPEN' ? 1 : Number(xauSnap.open_count || 0));
      const xauGlow = xauPos ? (String(xauPos.side || '').toLowerCase() === 'buy' ? 'pair-card-in-buy' : 'pair-card-in-sell') : 'border-amber-500/25';
      const xauSpread = xauQuote.spread_label || xauSnap.spread_label || `$${Number(bot.spread_usd || 0).toFixed(2)}`;

      let xauCardHtml = '';
      if (isXauStructural) {
        const xauRisk = xauRule.risk_pct != null ? Number(xauRule.risk_pct) : 2.2;
        const xauSl = xauRule.sl_pct != null ? Number(xauRule.sl_pct) : 0.6;
        const xauWindow = String(xauRule.window_th || '09:00-03:00').replace(/\s*TH$/i, '');
        const xauStatusMeta = formatRuleStatusPill(xauRule.status, xauRule.shadow_paused);
        const todayTom = String(sd.today_xau_tom || 'NONE').toUpperCase();
        const isTomToday = todayTom !== 'NONE' && todayTom !== '';
        const nextTomDate = sd.next_xau_tom_date ? shortDate(sd.next_xau_tom_date) : '-';
        const nextTomLbl = sd.next_xau_tom_label || 'T+1';
        const tomHeadline = isTomToday
          ? `<span class="text-emerald-300 font-bold">วันนี้: TOM ${escapeHtml(todayTom)} (ซื้อเปิดรอบ)</span>`
          : `<span class="text-slate-300 font-semibold">ถัดไป: ${escapeHtml(nextTomDate)} (${escapeHtml(nextTomLbl)})</span>`;

        xauCardHtml = `<div class="glass-card flex flex-col justify-between rounded-2xl border ${xauGlow} p-4 space-y-3">
          <div class="space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="rounded-lg bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-amber-300">XAUUSDc</span>
                  <span class="rounded-full px-2 py-0.5 text-[10.5px] font-bold ${xauStatusMeta.cls}">${escapeHtml(xauStatusMeta.text)}</span>
                </div>
                <p class="num-display price-num mt-1 text-xl font-bold text-white">${xauPx > 0 ? xauPx.toFixed(xauDigits) : '--'}</p>
              </div>
              <div class="flex flex-col items-end gap-1">
                <span class="num-display rounded-full px-2 py-0.5 text-[11px] font-bold ${xauOpen > 0 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-300'}">${xauOpen > 0 ? `${xauOpen}/1 LIVE` : '0/1'}</span>
                <span class="text-[11px] text-slate-400">Spread <strong class="num-display text-slate-200">${escapeHtml(xauSpread)}</strong></span>
              </div>
            </div>

            <div class="rounded-xl border border-slate-800/80 bg-slate-950/55 px-2.5 py-1.5">
              <div class="pair-sparkline">${renderMiniSparklineSvg(xauSpark, '#f59e0b', 'rgba(245, 158, 11, 0.14)', 'รอข้อมูลราคาสด')}</div>
            </div>

            ${renderInlineCardPositionBox(xauPos, cur, xauDigits)}

            <div class="rounded-lg border ${isTomToday ? 'border-amber-500/40 bg-amber-950/25' : 'border-slate-800 bg-slate-900/80'} px-2.5 py-1.5 text-[11.5px]">
              <div class="flex flex-wrap items-center justify-between gap-1">
                ${tomHeadline}
                <span class="num-display text-[11px] text-slate-300">${escapeHtml(xauWindow)} น.</span>
              </div>
              <p class="mt-0.5 text-[10.5px] text-slate-400">เฉพาะต้นเดือน T+1..T+3 (จันทร์–พฤหัส) • SL ${xauSl.toFixed(1)}%</p>
            </div>
          </div>

          <div class="border-t border-slate-800/80 pt-2.5 text-[11.5px] text-slate-400 flex flex-wrap items-center justify-between gap-1.5">
            <span>กลยุทธ์: <strong class="text-slate-200">XAU TOM Long</strong></span>
            <span>Risk <strong class="num-display text-white">${xauRisk.toFixed(2)}%</strong> • ${xauRule.auto_exit_enabled !== false ? 'AUTO' : 'MANUAL'}</span>
          </div>
        </div>`;
      } else {
        const xauStrat = xauSnap.strategy || bot.strategy_name || 'auto';
        const xauRisk = Number(xauSnap.risk_pct || bot.risk_per_trade_pct || 2.0);
        const xauScore = Number(xauSnap.score ?? bot.confluence_score ?? 0);
        const xauH4 = xauSnap.h4_trend || bot.h4_trend || '-';
        const xauH1 = xauSnap.h1_trend || bot.h1_trend || '-';
        const xauVol = xauSnap.volatility || xauSnap.atr_label || xauSnap.regime || bot.regime || '-';
        const tomBadgeHtml = sd.is_tom_active
          ? `<span class="rounded-full border border-amber-400/50 bg-amber-500/20 px-2 py-0.5 text-[11px] font-bold text-amber-200">✨ TOM +${Number(sd.xau_tom_boost_points || 5)}</span>`
          : '';
        xauCardHtml = `<div class="glass-card flex flex-col justify-between rounded-2xl border ${xauGlow} p-4 space-y-3">
          <div class="space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="rounded-lg bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-amber-300">XAUUSDc</span>
                  ${tomBadgeHtml}
                </div>
                <p class="num-display price-num mt-1 text-xl font-bold text-white">${xauPx > 0 ? xauPx.toFixed(2) : '--'}</p>
              </div>
              <div class="flex flex-col items-end gap-1">
                <span class="num-display rounded-full px-2 py-0.5 text-[11px] font-bold ${xauOpen > 0 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-300'}">${xauOpen > 0 ? `${xauOpen}/1 LIVE` : '0/1'}</span>
                <span class="text-[11px] text-slate-400">Spread <strong class="num-display text-slate-200">${escapeHtml(xauSpread)}</strong></span>
              </div>
            </div>
            <div class="rounded-xl border border-slate-800/80 bg-slate-950/55 px-2.5 py-1.5">
              <div class="pair-sparkline">${renderMiniSparklineSvg(xauSpark, '#f59e0b', 'rgba(245, 158, 11, 0.14)', 'รอข้อมูลราคาสด')}</div>
            </div>
            ${renderInlineCardPositionBox(xauPos, cur, 2)}
            <div class="grid grid-cols-3 gap-1.5 text-center text-[11.5px]">
              <div class="rounded-lg border border-slate-800 bg-slate-900/80 px-1.5 py-1.5"><p class="text-[10.5px] text-slate-400">H4 / H1</p><p class="mt-0.5 truncate font-bold text-slate-100">${escapeHtml(xauH4)} / ${escapeHtml(xauH1)}</p></div>
              <div class="rounded-lg border border-slate-800 bg-slate-900/80 px-1.5 py-1.5"><p class="text-[10.5px] text-slate-400">Volatility</p><p class="mt-0.5 truncate font-bold text-indigo-300">${escapeHtml(xauVol)}</p></div>
              <div class="rounded-lg border border-slate-800 bg-slate-900/80 px-1.5 py-1.5"><p class="text-[10.5px] text-slate-400">Score</p><p class="num-display accent-text mt-0.5 font-bold">${xauScore}/100</p></div>
            </div>
          </div>
          <div class="border-t border-slate-800/80 pt-2.5 text-[11.5px] text-slate-400 flex flex-wrap items-center justify-between gap-1.5">
            <span>กลยุทธ์: <strong class="text-slate-200">${escapeHtml(xauStrat)}</strong></span>
            <span>Risk <strong class="num-display text-white">${xauRisk.toFixed(2)}%</strong></span>
          </div>
        </div>`;
      }

      // --- 2) EURUSDc Card ---
      const eurRule = rules.find((r) => r && (r.rule_id === 'eur_london_short' || pairSymbolMatches(r.symbol, 'EURUSDc'))) || {};
      const eurOpen = eurPos ? 1 : (String(eurRule.status || '').toUpperCase() === 'OPEN' ? 1 : Number(eurSnap.open_count || 0));
      const eurGlow = eurPos ? (String(eurPos.side || '').toLowerCase() === 'buy' ? 'pair-card-in-buy' : 'pair-card-in-sell') : 'accent-border';
      const eurDigits = Number(eurQuote.digits || eurSnap.digits || 5);
      const eurSpread = eurQuote.spread_label || (eurQuote.spread_pips != null ? `${Number(eurQuote.spread_pips).toFixed(1)}p` : (eurSnap.spread_label || '-'));
      const eurRisk = eurRule.risk_pct != null ? Number(eurRule.risk_pct) : Number(eurSnap.risk_pct || 0.9);
      const eurWindow = String(eurRule.window_th || `${win.xauEurLabel}-${win.eurExitLabel}`).replace(/\s*TH$/i, '');
      const eurStatusMeta = formatRuleStatusPill(eurRule.status, eurRule.shadow_paused);
      const eurPausedBanner = eurRule.shadow_paused
        ? `<div class="rounded-xl border border-rose-500/45 bg-rose-950/45 px-2.5 py-2 text-[11.5px] text-rose-200">
            <strong class="font-bold text-rose-300">⚠️ SHADOW PAUSED</strong>
            ${eurRule.pause_reason ? `<span class="ml-1 text-rose-200/90">— ${escapeHtml(eurRule.pause_reason)}</span>` : ''}
          </div>`
        : '';

      const eurCardHtml = `<div class="glass-card flex flex-col justify-between rounded-2xl border ${eurGlow} p-4 space-y-3">
        <div class="space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="pill-theme-active rounded-lg px-2 py-0.5 text-xs font-bold">EURUSDc</span>
                <span class="rounded-full px-2 py-0.5 text-[10.5px] font-bold ${eurStatusMeta.cls}">${escapeHtml(eurStatusMeta.text)}</span>
              </div>
              <p class="num-display price-num mt-1 text-xl font-bold text-white">${eurPx > 0 ? eurPx.toFixed(eurDigits) : '--'}</p>
            </div>
            <div class="flex flex-col items-end gap-1">
              <span class="num-display rounded-full px-2 py-0.5 text-[11px] font-bold ${eurOpen > 0 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-300'}">${eurOpen > 0 ? `${eurOpen}/1 LIVE` : '0/1'}</span>
              <span class="text-[11px] text-slate-400">Spread <strong class="num-display text-slate-200">${escapeHtml(eurSpread)}</strong></span>
            </div>
          </div>

          <div class="rounded-xl border border-slate-800/80 bg-slate-950/55 px-2.5 py-1.5">
            <div class="pair-sparkline">${renderMiniSparklineSvg(eurSpark, pal.accent1, `rgba(${pal.accentRgb}, 0.14)`, 'รอข้อมูลราคาสด')}</div>
          </div>

          ${renderInlineCardPositionBox(eurPos, cur, eurDigits)}
          ${eurPausedBanner}

          <div class="grid grid-cols-2 gap-1.5 text-[11.5px]">
            <div class="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5">
              <p class="text-[10.5px] text-slate-400">รอบเวลา (อังคาร–ศุกร์)</p>
              <p class="num-display mt-0.5 font-bold text-slate-100">${escapeHtml(eurWindow)} น.</p>
            </div>
            <div class="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5">
              <p class="text-[10.5px] text-slate-400">Dynamic Risk / Exit</p>
              <p class="num-display mt-0.5 font-bold text-white">${eurRisk.toFixed(2)}% • ${eurRule.auto_exit_enabled !== false ? 'AUTO' : 'MANUAL'}</p>
            </div>
          </div>
        </div>

        <div class="border-t border-slate-800/80 pt-2.5 text-[11.5px] text-slate-400 flex flex-wrap items-center justify-between gap-1.5">
          <span>กลยุทธ์: <strong class="text-slate-200">EUR London Short</strong></span>
          <span>PF <strong class="num-display ${Number(eurRule.rolling_pf || 0) >= 1.2 ? 'text-emerald-300' : 'text-amber-300'}">${eurRule.rolling_pf != null && Number(eurRule.rolling_pf) > 0 ? Number(eurRule.rolling_pf).toFixed(2) : '-'}</strong></span>
        </div>
      </div>`;

      // --- 3) USDJPYc Card ---
      const jpyRules = rules.filter((r) => r && pairSymbolMatches(r.symbol, 'USDJPYc'));
      const jpyRule = jpyRules.find((r) => String(r.status || '').toUpperCase() === 'OPEN')
        || jpyRules.find((r) => r.active_today)
        || jpyRules.find((r) => r.rule_id === 'gotobi_short')
        || jpyRules[0]
        || {};
      const jpyOpen = jpyPos ? 1 : (String(jpyRule.status || '').toUpperCase() === 'OPEN' ? 1 : Number(jpySnap.open_count || 0));
      const jpyGlow = jpyPos ? (String(jpyPos.side || '').toLowerCase() === 'buy' ? 'pair-card-in-buy' : 'pair-card-in-sell') : 'border-violet-500/30';
      const jpyDigits = Number(jpyQuote.digits || jpySnap.digits || 3);
      const jpySpread = jpyQuote.spread_label || (jpyQuote.spread_pips != null ? `${Number(jpyQuote.spread_pips).toFixed(1)}p` : '-');
      const jpyRisk = jpyRule.risk_pct != null ? Number(jpyRule.risk_pct) : 1.0;
      const jpyWindow = String(jpyRule.window_th || '07:30-09:30').replace(/\s*TH$/i, '');
      const jpyStatusMeta = formatRuleStatusPill(jpyRule.status, jpyRule.shadow_paused);
      const todayGotobi = String(sd.today_gotobi || 'NONE').toUpperCase();
      const isGotobiToday = todayGotobi !== 'NONE' && todayGotobi !== '';
      const nextGotobiDate = sd.next_gotobi_date ? shortDate(sd.next_gotobi_date) : '-';
      const nextGotobiType = formatGotobiLabel(sd.next_gotobi_type);
      const gotobiHeadline = isGotobiToday
        ? `<span class="text-emerald-300 font-bold">วันนี้: ${escapeHtml(formatGotobiLabel(todayGotobi))}</span>`
        : `<span class="text-slate-300 font-semibold">ถัดไป: ${escapeHtml(nextGotobiDate)} (${escapeHtml(nextGotobiType)})</span>`;
      const jpyPausedBanner = jpyRule.shadow_paused
        ? `<div class="rounded-xl border border-rose-500/45 bg-rose-950/45 px-2.5 py-2 text-[11.5px] text-rose-200">
            <strong class="font-bold text-rose-300">⚠️ SHADOW PAUSED</strong>
            ${jpyRule.pause_reason ? `<span class="ml-1 text-rose-200/90">— ${escapeHtml(jpyRule.pause_reason)}</span>` : ''}
          </div>`
        : '';

      const jpyCardHtml = `<div class="glass-card flex flex-col justify-between rounded-2xl border ${jpyGlow} p-4 space-y-3">
        <div class="space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="rounded-lg bg-violet-500/20 px-2 py-0.5 text-xs font-bold text-violet-300">USDJPYc</span>
                <span class="rounded-full px-2 py-0.5 text-[10.5px] font-bold ${jpyStatusMeta.cls}">${escapeHtml(jpyStatusMeta.text)}</span>
              </div>
              <p class="num-display price-num mt-1 text-xl font-bold text-white">${jpyPx > 0 ? jpyPx.toFixed(jpyDigits) : '--'}</p>
            </div>
            <div class="flex flex-col items-end gap-1">
              <span class="num-display rounded-full px-2 py-0.5 text-[11px] font-bold ${jpyOpen > 0 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-300'}">${jpyOpen > 0 ? `${jpyOpen}/1 LIVE` : '0/1'}</span>
              <span class="text-[11px] text-slate-400">Spread <strong class="num-display text-slate-200">${escapeHtml(jpySpread)}</strong></span>
            </div>
          </div>

          <div class="rounded-xl border border-slate-800/80 bg-slate-950/55 px-2.5 py-1.5">
            <div class="pair-sparkline">${renderMiniSparklineSvg(jpySpark, '#a78bfa', 'rgba(167, 139, 250, 0.16)', 'รอข้อมูลราคาสด')}</div>
          </div>

          ${renderInlineCardPositionBox(jpyPos, cur, jpyDigits)}
          ${jpyPausedBanner}

          <div class="rounded-lg border ${isGotobiToday ? 'border-emerald-500/35 bg-emerald-950/25' : 'border-slate-800 bg-slate-900/80'} px-2.5 py-1.5 text-[11.5px]">
            <div class="flex flex-wrap items-center justify-between gap-1">
              ${gotobiHeadline}
              <span class="num-display text-[11px] text-slate-300">${escapeHtml(jpyWindow)} น.</span>
            </div>
            ${isGotobiToday && sd.next_gotobi_date ? `<p class="mt-0.5 text-[10.5px] text-slate-400">Buy 07:30–07:55 (ME) • Sell 07:55–09:30 น.</p>` : `<p class="mt-0.5 text-[10.5px] text-slate-400">Gotobi 5/10/15/20/25/สิ้นเดือน • SL ${Number(jpyRule.sl_pct || 0.5).toFixed(1)}%</p>`}
          </div>
        </div>

        <div class="border-t border-slate-800/80 pt-2.5 text-[11.5px] text-slate-400 flex flex-wrap items-center justify-between gap-1.5">
          <span>กลยุทธ์: <strong class="text-slate-200">${escapeHtml(jpyRule.rule_id === 'gotobi_me_long' ? 'Gotobi ME Long' : 'Gotobi Post-Fix Short')}</strong></span>
          <span>Risk <strong class="num-display text-white">${jpyRisk.toFixed(2)}%</strong> • ${jpyRule.auto_exit_enabled !== false ? 'AUTO' : 'MANUAL'}</span>
        </div>
      </div>`;

      // --- 4) EURJPYc Card (Month-End Gotobi Short) ---
      const ejRule = rules.find((r) => r && (r.rule_id === 'gotobi_eurjpy_me_short' || pairSymbolMatches(r.symbol, 'EURJPYc'))) || {};
      const showEurJpy = Boolean(sd.eurjpy_gotobi_enabled) || Boolean(ejRule.rule_id) || Boolean(ejQuote.price) || Boolean(ejPos);
      let ejCardHtml = '';
      if (showEurJpy) {
        const ejOpen = ejPos ? 1 : (String(ejRule.status || '').toUpperCase() === 'OPEN' ? 1 : Number(ejSnap.open_count || 0));
        const ejGlow = ejPos ? (String(ejPos.side || '').toLowerCase() === 'buy' ? 'pair-card-in-buy' : 'pair-card-in-sell') : 'border-teal-500/30';
        const ejDigits = Number(ejQuote.digits || ejSnap.digits || 3);
        const ejSpread = ejQuote.spread_label || (ejQuote.spread_pips != null ? `${Number(ejQuote.spread_pips).toFixed(1)}p` : '-');
        const ejRisk = ejRule.risk_pct != null ? Number(ejRule.risk_pct) : 0.75;
        const ejWindow = String(ejRule.window_th || '07:55-09:30').replace(/\s*TH$/i, '');
        const ejStatusMeta = formatRuleStatusPill(ejRule.status || 'OFF_DAY', ejRule.shadow_paused);
        const isMeToday = Boolean(sd.is_month_end_gotobi_today) || todayGotobi === 'MONTH_END_GOTOBI';
        const nextMeDate = sd.next_month_end_gotobi_date ? shortDate(sd.next_month_end_gotobi_date) : (sd.next_gotobi_date ? shortDate(sd.next_gotobi_date) : '-');
        const ejHeadline = isMeToday
          ? `<span class="text-teal-300 font-bold">วันนี้: Month-End Gotobi (Sell)</span>`
          : `<span class="text-slate-300 font-semibold">ถัดไป: ${escapeHtml(nextMeDate)} (Month-End)</span>`;

        ejCardHtml = `<div class="glass-card flex flex-col justify-between rounded-2xl border ${ejGlow} p-4 space-y-3">
          <div class="space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="rounded-lg bg-teal-500/20 px-2 py-0.5 text-xs font-bold text-teal-300">EURJPYc</span>
                  <span class="rounded-full px-2 py-0.5 text-[10.5px] font-bold ${ejStatusMeta.cls}">${escapeHtml(ejStatusMeta.text)}</span>
                </div>
                <p class="num-display price-num mt-1 text-xl font-bold text-white">${ejPx > 0 ? ejPx.toFixed(ejDigits) : '--'}</p>
              </div>
              <div class="flex flex-col items-end gap-1">
                <span class="num-display rounded-full px-2 py-0.5 text-[11px] font-bold ${ejOpen > 0 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-300'}">${ejOpen > 0 ? `${ejOpen}/1 LIVE` : '0/1'}</span>
                <span class="text-[11px] text-slate-400">Spread <strong class="num-display text-slate-200">${escapeHtml(ejSpread)}</strong></span>
              </div>
            </div>

            <div class="rounded-xl border border-slate-800/80 bg-slate-950/55 px-2.5 py-1.5">
              <div class="pair-sparkline">${renderMiniSparklineSvg(ejSpark, '#2dd4bf', 'rgba(45, 212, 191, 0.16)', 'รอข้อมูลราคาสด')}</div>
            </div>

            ${renderInlineCardPositionBox(ejPos, cur, ejDigits)}

            <div class="rounded-lg border ${isMeToday ? 'border-teal-500/35 bg-teal-950/25' : 'border-slate-800 bg-slate-900/80'} px-2.5 py-1.5 text-[11.5px]">
              <div class="flex flex-wrap items-center justify-between gap-1">
                ${ejHeadline}
                <span class="num-display text-[11px] text-slate-300">${escapeHtml(ejWindow)} น.</span>
              </div>
              <p class="mt-0.5 text-[10.5px] text-slate-400">เฉพาะวันทำการสุดท้ายของเดือน • SL ${Number(ejRule.sl_pct || 0.5).toFixed(1)}% • Max Sp 3.5p</p>
            </div>
          </div>

          <div class="border-t border-slate-800/80 pt-2.5 text-[11.5px] text-slate-400 flex flex-wrap items-center justify-between gap-1.5">
            <span>กลยุทธ์: <strong class="text-slate-200">Gotobi ME Short</strong></span>
            <span>Risk <strong class="num-display text-white">${ejRisk.toFixed(2)}%</strong> • ${ejRule.auto_exit_enabled !== false ? 'AUTO' : 'MANUAL'}</span>
          </div>
        </div>`;
      }

      symWrap.innerHTML = xauCardHtml + eurCardHtml + jpyCardHtml + ejCardHtml;
      return symPriceMap;
    }

    function renderDailySummaryBreakdownCard(bot) {
      const subEl = document.getElementById('botDailySummarySub');
      const badgeEl = document.getElementById('botDailySummaryBadge');
      const bodyEl = document.getElementById('botDailySummaryBody');
      if (!bodyEl) return;

      const cur = (bot && bot.currency) || 'USC';
      const snap = state.data && state.data.latestDailySummary;
      const s = (snap && snap.summary && typeof snap.summary === 'object') ? snap.summary : null;
      const sd = (bot && bot.structural_desk && typeof bot.structural_desk === 'object') ? bot.structural_desk : {};

      const sign = (n, d = 2) => `${Number(n || 0) >= 0 ? '+' : ''}${Number(n || 0).toFixed(d)}`;

      let windowTxt = (s && s.window) || '06:00–06:00 น. (24h 4-Sleeve Structural Desk)';
      let symTxt = (s && s.symbol) ? String(s.symbol).split('+').map((x) => x.trim()).join(' + ') : 'XAUUSDc + USDJPYc + EURJPYc + EURUSDc';
      let totalPnl = s && s.total_pnl != null ? Number(s.total_pnl) : Number((bot && bot.daily_pnl) || 0);
      let dailyPct = s && s.daily_pnl_pct != null ? Number(s.daily_pnl_pct) : Number((bot && bot.daily_pnl_pct) || 0);

      let techCnt = 0, techPnl = 0, structCnt = 0, structPnl = 0;
      if (s && s.breakdown && typeof s.breakdown === 'object') {
        techCnt = Number(s.breakdown.technical_count) || 0;
        techPnl = Number(s.breakdown.technical_pnl) || 0;
        structCnt = Number(s.breakdown.structural_count) || 0;
        structPnl = Number(s.breakdown.structural_pnl) || 0;
      } else {
        const todayIso = formatBangkokYmd(getSharedAnchorDate());
        const usdToAcct = String(cur).toUpperCase() === 'USC' ? 100 : 1;
        const todayAuto = (Array.isArray(state.data.trades) ? state.data.trades : [])
          .filter((t) => String(t.date || '').slice(0, 10) === todayIso && /\[AUTOBOT\]/i.test((t.setup || '') + ' ' + (t.notes || '')));
        todayAuto.forEach((t) => {
          const text = ((t.pair || '') + ' ' + (t.setup || '')).toUpperCase();
          const pnlVal = Number(((Number(t.pnl_usd) || 0) * usdToAcct).toFixed(2));
          if (text.includes('JPY') || text.includes('EUR') || text.includes('GOTOBI') || text.includes('LONDON') || text.includes('TOM') || text.includes('STR_')) {
            structCnt += 1;
            structPnl += pnlVal;
          } else {
            techCnt += 1;
            techPnl += pnlVal;
          }
        });
      }

      // Structural Journal summary (from daily summary or aggregated from structural_desk.journal_summary)
      let jTrades = 0, jLivePips = null, jBasePips = null;
      const sj = s && s.structural_journal && typeof s.structural_journal === 'object' ? s.structural_journal : null;
      if (sj && (sj.live_trades != null || sj.live_avg_pips != null)) {
        jTrades = Number(sj.live_trades) || 0;
        jLivePips = Number(sj.live_avg_pips || 0);
        jBasePips = Number(sj.baseline_avg_pips || 0);
      } else if (sd.journal_summary && typeof sd.journal_summary === 'object') {
        const vals = Object.values(sd.journal_summary).filter((v) => v && typeof v === 'object');
        if (vals.length) {
          jTrades = vals.reduce((acc, v) => acc + (Number(v.live_trades || v.trades || 0)), 0);
          const wLive = vals.reduce((acc, v) => acc + (Number(v.live_avg_pips || 0) * Math.max(1, Number(v.live_trades || v.trades || 1))), 0);
          const wBase = vals.reduce((acc, v) => acc + (Number(v.baseline_avg_pips || 0) * Math.max(1, Number(v.live_trades || v.trades || 1))), 0);
          const wTot = vals.reduce((acc, v) => acc + Math.max(1, Number(v.live_trades || v.trades || 1)), 0);
          jLivePips = wTot ? wLive / wTot : 0;
          jBasePips = wTot ? wBase / wTot : 0;
        }
      }

      // Today's schedule (from latestDailySummary or structural_desk.today_schedule or active_today rules)
      const schedObj = (s && s.today_schedule && typeof s.today_schedule === 'object')
        ? s.today_schedule
        : (sd.today_schedule && typeof sd.today_schedule === 'object' ? sd.today_schedule : null);
      const schedItems = schedObj && Array.isArray(schedObj.items)
        ? schedObj.items
        : (Array.isArray(sd.rules) ? sd.rules.filter((r) => r && r.active_today).map((r) => ({
            symbol: r.symbol,
            side: r.side,
            window_th: String(r.window_th || '').replace(/\s*TH$/i, ''),
          })) : []);
      const schedHtml = schedItems.length
        ? schedItems.slice(0, 3).map((it) => `${escapeHtml(it.symbol || '')} ${escapeHtml(it.side || '')} (${escapeHtml(it.window_th || '')})`).join(' • ')
        : 'ไม่มีคิวเทรดวันนี้ (พักเปิดบอทได้)';

      if (subEl) subEl.textContent = `${snap && snap.session_date ? `รอบ ${snap.session_date} • ` : ''}${windowTxt} • ${symTxt}`;
      if (badgeEl) {
        badgeEl.textContent = `${sign(totalPnl)} ${cur} (${sign(dailyPct)}%)`;
        badgeEl.className = 'num-display sensitive-val rounded-full px-2.5 py-1 text-xs font-semibold ' + (totalPnl >= 0 ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/20 text-rose-300');
      }

      const firstCardHtml = (techCnt > 0 || Math.abs(techPnl) > 0.001)
        ? `<div class="rounded-xl border border-amber-500/25 bg-slate-950/60 p-3 space-y-1">
            <div class="flex items-center justify-between">
              <span class="font-semibold text-amber-300">Legacy XAU Technical</span>
              <span class="num-display rounded bg-slate-800 px-1.5 py-0.5 text-[11px] text-slate-200">${techCnt} ไม้</span>
            </div>
            <p class="num-display sensitive-val text-base font-bold ${techPnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${sign(techPnl)} ${escapeHtml(cur)}</p>
            <p class="text-[11px] text-slate-400">ปิดถาวรแล้ว • ทดแทนด้วย XAU TOM Long</p>
          </div>`
        : `<div class="rounded-xl border border-amber-500/25 bg-slate-950/60 p-3 space-y-1">
            <div class="flex items-center justify-between">
              <span class="font-semibold text-amber-300">ตารางเทรดวันนี้</span>
              <span class="num-display rounded bg-slate-800 px-1.5 py-0.5 text-[11px] text-slate-200">${schedItems.length} รอบ</span>
            </div>
            <p class="text-xs font-semibold leading-snug text-slate-100">${schedHtml}</p>
            <p class="text-[11px] text-slate-400">${schedObj && schedObj.recommended_open_th ? `เปิดบอทก่อน ${escapeHtml(schedObj.recommended_open_th)} น.` : 'แจ้งเตือนตารางอัตโนมัติ 06:11 น. ทาง LINE'}</p>
          </div>`;

      bodyEl.innerHTML = `
        ${firstCardHtml}
        <div class="rounded-xl border border-violet-500/25 bg-slate-950/60 p-3 space-y-1">
          <div class="flex items-center justify-between">
            <span class="font-semibold text-violet-300">4-Sleeve Structural</span>
            <span class="num-display rounded bg-slate-800 px-1.5 py-0.5 text-[11px] text-slate-200">${structCnt} ไม้</span>
          </div>
          <p class="num-display sensitive-val text-base font-bold ${structPnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${sign(structPnl)} ${escapeHtml(cur)}</p>
          <p class="text-[11px] text-slate-400">USDJPYc • EURJPYc • EURUSDc • XAUUSDc</p>
        </div>
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-3 space-y-1">
          <div class="flex items-center justify-between">
            <span class="font-semibold text-sky-300">Structural Journal</span>
            <span class="num-display rounded bg-slate-800 px-1.5 py-0.5 text-[11px] text-slate-200">${jTrades} ไม้จริง</span>
          </div>
          <p class="num-display text-sm font-bold ${jLivePips !== null && jBasePips !== null && jLivePips >= jBasePips ? 'text-emerald-300' : 'text-amber-300'}">${jLivePips !== null ? `Live ${sign(jLivePips, 1)}p vs Base ${sign(jBasePips, 1)}p` : 'รอสะสมสถิติจริง'}</p>
          <p class="text-[11px] text-slate-400">Execution จริงเทียบ Backtest Baseline</p>
        </div>
      `;
    }

    function renderAutobotSection(bot, decisions) {
      const badge = document.getElementById('botLiveBadge');
      const modeBadge = document.getElementById('botModeBadge');
      const rcCard = document.getElementById('botRemoteControlCard');
      if (rcCard) {
        const enabled = state.data.botRemoteControlEnabled === true;
        rcCard.classList.toggle('hidden', !enabled);
        if (enabled) {
          const cmdBadge = document.getElementById('botRemoteCmdBadge');
          const pendingEl = document.getElementById('botPendingCmdText');
          const rc = (bot && bot.remote_command) || 'RUNNING';
          if (cmdBadge) {
            cmdBadge.textContent = rc;
            cmdBadge.className = 'rounded-full px-2 py-0.5 text-[11.5px] font-semibold ' + (rc === 'PAUSED' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/15 text-emerald-300');
          }
          const pend = Array.isArray(state.data.botPendingCommands) ? state.data.botPendingCommands : [];
          if (pendingEl) pendingEl.textContent = pend.length ? `รอรับคำสั่ง: ${pend.map((p) => p.action).join(', ')}` : 'ไม่มีคำสั่งที่รอรับ';
        }
      }

      if (!bot) {
        if (badge) { badge.className = 'inline-flex rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-bold text-slate-400'; badge.textContent = '● OFFLINE'; }
        if (modeBadge) modeBadge.classList.add('hidden');
        render24hTimeline(null);
        renderDailySummaryBreakdownCard(null);
        const posList = document.getElementById('botOpenPosList');
        if (posList) {
          posList.innerHTML = renderEmptyState({ icon: 'shield-check', title: 'ไม่มีออเดอร์ที่เปิดอยู่', subtitle: 'ระบบกำลังเฝ้ารอสัญญาณที่มีความน่าจะเป็นสูง' });
          refreshIcons(posList);
        }
      } else {
        updateBotHeartbeatBanner(bot);
        const cur = bot.currency || 'USD';
        const fmtMoney = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ' + cur;

        document.getElementById('botBalance').textContent = fmtMoney(bot.balance);
        document.getElementById('botEquitySub').textContent = `Equity: ${fmtMoney(bot.equity)} (Float ${Number(bot.floating_pnl) >= 0 ? '+' : ''}${Number(bot.floating_pnl || 0).toFixed(2)})`;

        const maxDailyLoss = Number(bot.max_daily_loss_pct) > 0 ? Number(bot.max_daily_loss_pct) : 6.0;
        const ksLabel = document.getElementById('botKillSwitchLabel');
        if (ksLabel) ksLabel.textContent = `Daily PnL (Kill-Switch -${maxDailyLoss.toFixed(0)}%)`;

        const dPct = Number(bot.daily_pnl_pct || 0);
        const dEl = document.getElementById('botDailyPnl');
        dEl.textContent = `${dPct >= 0 ? '+' : ''}${dPct.toFixed(2)}% (${Number(bot.daily_pnl) >= 0 ? '+' : ''}${Number(bot.daily_pnl || 0).toFixed(2)} ${cur})`;
        dEl.className = 'num-display sensitive-val mt-1.5 text-lg font-bold sm:text-xl ' + (dPct >= 0 ? 'text-emerald-400' : 'text-rose-400');

        const lossRatio = dPct < 0 ? Math.min(100, (Math.abs(dPct) / maxDailyLoss) * 100) : 0;
        const gainRatio = dPct > 0 ? Math.min(100, (dPct / maxDailyLoss) * 100) : 0;
        const bar = document.getElementById('botLossBar');
        bar.style.width = (dPct < 0 ? lossRatio : gainRatio) + '%';
        bar.className = 'h-full rounded-full transition-all ' + (dPct > 0 ? 'bg-emerald-400' : (dPct === 0 ? 'bg-slate-600' : (lossRatio >= 75 ? 'bg-rose-500' : 'bg-amber-400')));

        const ops = Array.isArray(bot.open_positions) ? bot.open_positions : [];
        const maxSlots = Math.max(4, Number(bot.max_open_positions || 4));
        const sdMain = (bot.structural_desk && typeof bot.structural_desk === 'object') ? bot.structural_desk : {};
        const sdRulesMain = Array.isArray(sdMain.rules) ? sdMain.rules : [];
        const isPureStructuralMain = Boolean(sdMain.xau_tom_enabled) || sdRulesMain.some((r) => r && r.rule_id === 'xau_tom_long');
        document.getElementById('botPrice').textContent = `${bot.symbol || 'XAUUSDc'} ${Number(bot.price || 0).toFixed(2)}`;
        document.getElementById('botPosSpreadSub').textContent = `ถือ ${ops.length || bot.open_positions_count || 0}/${maxSlots} ไม้ • Spread $${Number(bot.spread_usd || 0).toFixed(2)}`;
        const kpi4Lbl = document.getElementById('botKpi4Label');
        if (isPureStructuralMain) {
          const activeTodayCnt = sdRulesMain.filter((r) => r && r.active_today).length;
          if (kpi4Lbl) kpi4Lbl.textContent = 'โครงสร้างกลยุทธ์ (4-Sleeve)';
          document.getElementById('botScore').textContent = `${activeTodayCnt} รอบวันนี้`;
          document.getElementById('botStratSub').textContent = 'Gotobi JPY/EJ • XAU TOM • EUR';
        } else {
          if (kpi4Lbl) kpi4Lbl.textContent = 'กลยุทธ์ & Confluence Score';
          document.getElementById('botScore').textContent = `${bot.confluence_score || 0} / 100`;
          document.getElementById('botStratSub').textContent = 'Strategy: ' + (bot.strategy_name || 'auto');
        }
        document.getElementById('botRegimeBadge').textContent = isPureStructuralMain ? '4-Sleeve Structural' : (bot.regime || 'Range');
        document.getElementById('botH4').textContent = bot.h4_trend || '-';
        document.getElementById('botH1').textContent = bot.h1_trend || '-';
        document.getElementById('botM15').textContent = bot.m15_signal || 'WAIT';
        document.getElementById('botLastReason').textContent = bot.last_message || '-';
        document.getElementById('botMacroBias').textContent = bot.macro_bias || 'Neutral';
        const algoEl = document.getElementById('botAlgoStatus');
        algoEl.textContent = bot.algo_enabled === false ? 'MT5 Algo: ปิดอยู่!' : 'MT5 Algo: พร้อมทำงาน';
        algoEl.className = bot.algo_enabled === false ? 'font-semibold text-rose-400' : 'text-emerald-400';

        // Render 4 Equal Pair Cards (XAUUSDc • EURUSDc • USDJPYc • EURJPYc)
        const symPriceMap = renderThreePairCards(bot, decisions);

        // Open Positions with SL -> Entry -> Live -> TP Visual Track
        document.getElementById('botOpenPosCount').textContent = ops.length + ' ไม้';
        const posListEl = document.getElementById('botOpenPosList');
        if (posListEl) {
          if (!ops.length) {
            posListEl.innerHTML = renderEmptyState({ icon: 'shield-check', title: 'ไม่มีออเดอร์ที่บอทถืออยู่', subtitle: 'พร้อมเปิดไม้ตามตาราง 4-Sleeve Structural Desk (XAUUSDc • EURUSDc • USDJPYc • EURJPYc)' });
            refreshIcons(posListEl);
          } else {
            posListEl.innerHTML = ops.map((p) => {
              const isBuy = String(p.side || '').toLowerCase() === 'buy';
              const fp = Number(p.floating_pnl || 0);
              const symTag = p.symbol ? String(p.symbol) : (bot.symbol || '');
              const symUp = normPairSymbol(symTag);
              const pxDigits = symUp.includes('JPY') ? 3 : (symUp.includes('XAU') ? 2 : ((symUp.includes('EUR') || (Number(p.entry || 0) > 0 && Number(p.entry || 0) < 20)) ? 5 : 2));
              const livePx = p.current_price || symPriceMap[symUp] || (symUp === normPairSymbol(bot.symbol) ? bot.price : null);
              const rBadge = p.r_multiple != null
                ? `<span class="num-display rounded-full px-2 py-0.5 text-[11px] font-bold ${Number(p.r_multiple) >= 0 ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}">${Number(p.r_multiple) >= 0 ? '+' : ''}${Number(p.r_multiple).toFixed(2)}R</span>`
                : '';
              const trackHtml = renderOpenPositionTrackHtml(p, livePx, pxDigits);
              const symBadgeCls = pairSymbolMatches(symTag, 'EURJPYc')
                ? 'bg-teal-500/20 text-teal-300'
                : (pairSymbolMatches(symTag, 'USDJPYc')
                  ? 'bg-violet-500/20 text-violet-300'
                  : (pairSymbolMatches(symTag, 'EURUSDc') ? 'pill-theme-active' : 'bg-amber-500/15 text-amber-300'));

              return `<div class="py-3 first:pt-1 last:pb-1">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="num-display font-bold text-white">#${escapeHtml(p.ticket || '-')}</span>
                    ${symTag ? `<span class="rounded px-1.5 py-0.5 text-[11px] font-bold ${symBadgeCls}">${escapeHtml(symTag)}</span>` : ''}
                    <span class="rounded px-1.5 py-0.5 text-[11px] font-bold ${isBuy ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}">${escapeHtml(p.side)} ${escapeHtml(p.lot)}</span>
                    ${rBadge}
                  </div>
                  <div class="text-right">
                    <span class="num-display sensitive-val text-sm font-bold ${fp >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${fp >= 0 ? '+' : ''}${fp.toFixed(2)} ${escapeHtml(cur)}</span>
                  </div>
                </div>
                ${trackHtml || `<div class="mt-1 text-xs text-slate-400">เข้า ${Number(p.entry || 0).toFixed(pxDigits)} • SL ${Number(p.sl || 0).toFixed(pxDigits)} • TP ${Number(p.tp || 0).toFixed(pxDigits)}</div>`}
              </div>`;
            }).join('');
          }
        }

        const hlBox = document.getElementById('botHeadlinesBox');
        const hlList = document.getElementById('botHeadlinesList');
        const headlines = Array.isArray(bot.headlines) ? bot.headlines.filter(Boolean) : [];
        if (hlBox && hlList) {
          hlBox.classList.toggle('hidden', !headlines.length);
          hlList.innerHTML = headlines.slice(0, 4).map((h) => `<li class="truncate">• ${escapeHtml(h)}</li>`).join('');
        }

        const nBadge = document.getElementById('botNewsBadge');
        const nStat = String(bot.news_status || 'CLEAR');
        nBadge.textContent = nStat;
        nBadge.className = 'rounded-full px-2.5 py-0.5 text-xs font-semibold ' + (
          nStat === 'BLACKOUT_ACTIVE' ? 'bg-rose-500/20 text-rose-300' :
          nStat === 'CLEAR' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
        );
        const events = bot.next_news || [];
        document.getElementById('botNewsList').innerHTML = !events.length
          ? '<div class="py-4 text-center text-slate-500">ไม่มีข่าว USD / EUR / JPY High/Medium ใกล้ๆ</div>'
          : events.map((ev) => {
              const isHigh = ev.impact === 'High';
              const evCcy = String(ev.currency || 'USD').toUpperCase();
              const ccyCls = evCcy === 'JPY'
                ? 'bg-violet-500/20 text-violet-300 border border-violet-500/35'
                : (evCcy === 'EUR' ? 'pill-theme-active' : 'bg-slate-800 text-slate-200');
              const eta = ev.minutes_until != null ? (Number(ev.minutes_until) >= 0 ? `อีก ${Number(ev.minutes_until)} น.` : `${Math.abs(Number(ev.minutes_until))} น.ก่อน`) : '';
              return `<div class="flex items-center justify-between gap-2 py-2">
                <div class="min-w-0"><span class="mr-1 rounded px-1.5 py-0.5 text-[11px] font-bold ${ccyCls}">${escapeHtml(evCcy)}</span><span class="mr-1.5 rounded px-1.5 py-0.5 text-[11px] font-bold ${isHigh ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/15 text-amber-300'}">${escapeHtml(ev.impact || '')}</span><span class="font-medium text-slate-200">${escapeHtml(ev.title || '')}</span></div>
                <div class="shrink-0 text-right text-slate-400"><span class="num-display font-semibold text-slate-200">${escapeHtml(ev.hhmm || '')} น.</span>${eta ? `<div class="text-[11px]">${escapeHtml(eta)}</div>` : ''}</div>
              </div>`;
            }).join('');

        // Render 24h Daily Summary Breakdown Card
        renderDailySummaryBreakdownCard(bot);

        // Unified Scorecard: Structural Rules (USDJPYc Gotobi + EURUSDc London) + XAUUSDc Strategies
        const slipBadge = document.getElementById('botAvgSlippageBadge');
        const scList = document.getElementById('botScorecardList');
        if (slipBadge) {
          const slip = Number(bot.execution_slippage_avg_usd || 0);
          slipBadge.textContent = `Avg Slippage: ${slip >= 0 ? '+' : ''}${slip.toFixed(3)} USD`;
          slipBadge.className = 'num-display rounded-full px-2.5 py-1 text-xs font-semibold ' + (slip > 0.25 ? 'bg-rose-500/20 text-rose-300' : 'bg-slate-800 accent-text');
        }
        if (scList) {
          const cards = [];
          const sd = (bot.structural_desk && typeof bot.structural_desk === 'object') ? bot.structural_desk : {};
          const rules = Array.isArray(sd.rules) ? sd.rules : [];
          const jSum = (sd.journal_summary && typeof sd.journal_summary === 'object') ? sd.journal_summary : {};
          const ruleNameMap = {
            gotobi_me_long: 'USDJPYc Gotobi ME Long',
            gotobi_short: 'USDJPYc Gotobi Short',
            gotobi_eurjpy_me_short: 'EURJPYc Gotobi ME Short',
            eur_london_short: 'EURUSDc London Short',
            xau_tom_long: 'XAUUSDc TOM Long (T+1..T+3)',
          };
          const seenRuleIds = new Set();

          rules.forEach((r) => {
            if (!r || !r.rule_id) return;
            seenRuleIds.add(r.rule_id);
            const js = jSum[r.rule_id] || {};
            const livePips = r.live_avg_pips != null ? Number(r.live_avg_pips) : (js.live_avg_pips != null ? Number(js.live_avg_pips) : 0);
            const basePips = r.baseline_avg_pips != null ? Number(r.baseline_avg_pips) : (js.baseline_avg_pips != null ? Number(js.baseline_avg_pips) : 0);
            const rPf = r.rolling_pf != null ? Number(r.rolling_pf) : (js.rolling_pf != null ? Number(js.rolling_pf) : 0);
            const rTrades = Number(r.rolling_trades ?? js.live_trades ?? js.trades ?? 0);
            const paused = Boolean(r.shadow_paused);
            const isXauTomRule = r.rule_id === 'xau_tom_long' || pairSymbolMatches(r.symbol, 'XAUUSDc');
            const isEjRule = r.rule_id === 'gotobi_eurjpy_me_short' || pairSymbolMatches(r.symbol, 'EURJPYc');
            const isJpyRule = !isEjRule && (pairSymbolMatches(r.symbol, 'USDJPYc') || r.rule_id.includes('gotobi'));
            const stMeta = formatRuleStatusPill(r.status, paused);
            const pipsCls = livePips >= basePips ? 'text-emerald-400' : 'text-amber-300';
            const pfCls = rPf >= 1.3 ? 'text-emerald-400' : (rPf >= 1.0 ? 'text-amber-300' : 'text-rose-400');
            const cardBorderCls = paused
              ? 'border-rose-500/45 bg-rose-950/20'
              : (isXauTomRule ? 'border-amber-500/30 bg-slate-900/80' : (isEjRule ? 'border-teal-500/30 bg-slate-900/80' : (isJpyRule ? 'border-violet-500/30 bg-slate-900/80' : 'accent-border bg-slate-900/80')));
            const titleCls = isXauTomRule ? 'text-amber-200' : (isEjRule ? 'text-teal-200' : (isJpyRule ? 'text-violet-200' : 'accent-text'));

            cards.push(`<div class="rounded-xl border ${cardBorderCls} p-3 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="truncate font-bold ${titleCls}">${escapeHtml(ruleNameMap[r.rule_id] || r.rule_id)}</span>
                <span class="rounded-full px-2 py-0.5 text-[10.5px] font-bold ${stMeta.cls}">${escapeHtml(stMeta.text)}</span>
              </div>
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>${rTrades} ไม้ • Rolling PF <strong class="num-display ${pfCls}">${rPf > 0 ? rPf.toFixed(2) : '-'}</strong></span>
                <span class="num-display font-semibold ${pipsCls}">${livePips >= 0 ? '+' : ''}${livePips.toFixed(1)}p vs ${basePips >= 0 ? '+' : ''}${basePips.toFixed(1)}p</span>
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-400">
                <span>${escapeHtml(String(r.window_th || '-').replace(/\s*TH$/i, ''))} น. • Risk ${Number(r.risk_pct || 0).toFixed(2)}%</span>
                <span>${r.auto_exit_enabled !== false ? 'AUTO EXIT' : 'MANUAL EXIT'}</span>
              </div>
              ${paused && r.pause_reason ? `<p class="text-[11px] text-rose-300">⚠️ ${escapeHtml(r.pause_reason)}</p>` : ''}
            </div>`);
          });

          // Include any extra journal_summary keys not already in rules[]
          Object.keys(jSum).forEach((rk) => {
            if (seenRuleIds.has(rk) || !jSum[rk] || typeof jSum[rk] !== 'object') return;
            const js = jSum[rk];
            const livePips = Number(js.live_avg_pips || 0);
            const basePips = Number(js.baseline_avg_pips || 0);
            const rPf = Number(js.rolling_pf || 0);
            const rTrades = Number(js.live_trades || js.trades || 0);
            cards.push(`<div class="rounded-xl border border-slate-800 bg-slate-900/80 p-3 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="truncate font-bold text-sky-200">${escapeHtml(ruleNameMap[rk] || rk)}</span>
                <span class="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10.5px] font-bold text-sky-300">JOURNAL</span>
              </div>
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>${rTrades} ไม้ • PF <strong class="num-display text-white">${rPf > 0 ? rPf.toFixed(2) : '-'}</strong></span>
                <span class="num-display font-semibold ${livePips >= basePips ? 'text-emerald-400' : 'text-amber-300'}">${livePips >= 0 ? '+' : ''}${livePips.toFixed(1)}p vs ${basePips >= 0 ? '+' : ''}${basePips.toFixed(1)}p</span>
              </div>
            </div>`);
          });

          // Legacy XAUUSDc Technical Strategies (hide zero-trade entries when XAU TOM is active)
          const sc = bot.strategy_scorecard && typeof bot.strategy_scorecard === 'object' ? bot.strategy_scorecard : {};
          Object.keys(sc).forEach((k) => {
            const s = sc[k] || {};
            if (sd.xau_tom_enabled && Number(s.trades || 0) === 0 && Number(s.total_pnl || 0) === 0) return;
            const muted = Boolean(s.muted);
            const pnl = Number(s.total_pnl || 0);
            cards.push(`<div class="rounded-xl border ${muted ? 'border-rose-500/40 bg-rose-950/20' : 'border-amber-500/20 bg-slate-900/80'} p-3 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="truncate font-bold text-amber-200">XAU • ${escapeHtml(k)}</span>
                <span class="rounded-full px-2 py-0.5 text-[10.5px] font-bold ${muted ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/15 text-emerald-300'}">${muted ? 'AUTO-MUTED' : 'ACTIVE'}</span>
              </div>
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>${Number(s.trades || 0)} ไม้ • WR ${Number(s.win_rate_pct || 0).toFixed(1)}% • PF ${Number(s.profit_factor || 0).toFixed(2)}</span>
                <span class="num-display sensitive-val font-semibold ${pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}</span>
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-400">
                <span>Min Score: ${Number(s.effective_min_score || 65)} (Weight ${Number(s.score_offset || 0) >= 0 ? '+' : ''}${Number(s.score_offset || 0)})</span>
                <span>Slip: ${Number(s.avg_slippage_usd || 0) >= 0 ? '+' : ''}${Number(s.avg_slippage_usd || 0).toFixed(2)}</span>
              </div>
              ${muted && s.mute_reason ? `<p class="text-[11px] text-rose-300">เหตุผล: ${escapeHtml(s.mute_reason)}</p>` : ''}
            </div>`);
          });

          scList.innerHTML = cards.length
            ? cards.join('')
            : '<div class="col-span-full py-3 text-center text-slate-500">รอสะสมข้อมูลเทรดจริงจาก XAUUSDc / USDJPYc / EURUSDc</div>';
        }
      }

      // Auto-Bot Closed Trade History
      const closedBody = document.getElementById('botClosedTradesBody');
      const closedCntEl = document.getElementById('botClosedCount');
      const closedSumEl = document.getElementById('botClosedSummary');
      const autoClosed = (Array.isArray(state.data.trades) ? state.data.trades : [])
        .filter((t) => /\[AUTOBOT\]/i.test((t.setup || '') + ' ' + (t.notes || '')))
        .slice()
        .reverse();
      const totalClosedPnl = autoClosed.reduce((s, t) => s + (Number(t.pnl_usd) || 0), 0);
      if (closedCntEl) closedCntEl.textContent = `${autoClosed.length} ไม้`;
      if (closedSumEl) {
        closedSumEl.textContent = `สุทธิ ${totalClosedPnl >= 0 ? '+' : ''}$${totalClosedPnl.toFixed(2)} USD`;
        closedSumEl.className = 'num-display sensitive-val text-xs font-semibold ' + (totalClosedPnl >= 0 ? 'text-emerald-400' : 'text-rose-400');
      }
      if (closedBody) {
        closedBody.innerHTML = !autoClosed.length
          ? `<tr class="empty-row"><td colspan="6" class="px-4 py-4">${renderEmptyState({ icon: 'history', title: 'ยังไม่มีประวัติปิดออเดอร์จาก Auto-Bot' })}</td></tr>`
          : autoClosed.slice(0, 20).map((t) => {
              const pnl = Number(t.pnl_usd || 0);
              const isWin = String(t.outcome || '').toLowerCase() === 'win' || pnl > 0;
              const isLoss = String(t.outcome || '').toLowerCase() === 'loss' || pnl < 0;
              const outCls = isWin ? 'bg-emerald-500/15 text-emerald-300' : (isLoss ? 'bg-rose-500/15 text-rose-300' : 'bg-slate-800 text-slate-300');
              const isBuy = String(t.side || '').toLowerCase() === 'buy';
              const pairUp = String(t.pair || 'XAUUSD').toUpperCase();
              const pairTxtCls = pairUp.includes('JPY') ? 'text-violet-300' : (pairUp.includes('EUR') ? 'accent-text' : 'text-amber-300');
              return `<tr class="hover:bg-slate-900/60">
                <td class="whitespace-nowrap px-3 py-2 text-slate-400">${escapeHtml(shortDate(t.date))}</td>
                <td class="whitespace-nowrap px-2 py-2 font-semibold ${pairTxtCls}">${escapeHtml(t.pair || 'XAUUSD')}${t.is_cent ? 'c' : ''}</td>
                <td class="whitespace-nowrap px-2 py-2 text-center"><span class="rounded px-1.5 py-0.5 text-[11px] font-semibold ${isBuy ? 'pill-theme-active' : 'bg-amber-500/15 text-amber-300'}">${escapeHtml(t.side || '-')} ${t.lot != null ? Number(t.lot).toFixed(2) : ''}</span></td>
                <td class="num-display sensitive-val whitespace-nowrap px-2 py-2 text-right font-semibold ${pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${pnl >= 0 ? '+' : ''}$${pnl.toFixed(2)}</td>
                <td class="whitespace-nowrap px-2 py-2 text-center"><span class="rounded-full px-2 py-0.5 text-[11px] font-semibold ${outCls}">${escapeHtml(t.outcome || '-')}</span></td>
                <td class="px-3 py-2 text-slate-300">${escapeHtml(String(t.notes || '') + (t.setup ? ' • ' + String(t.setup).replace(/\[AutoBot\]\s*/gi, '') : ''))}</td>
              </tr>`;
            }).join('');
        if (!autoClosed.length) refreshIcons(closedBody);
      }

      renderBotDecisionsTable(decisions);
      renderAccountEquitySection(bot);
    }

    /* ------------------------------------------------------------------------
       Theme-Unified, In-Place Chart.js Renderer (All 7 Charts)
       ------------------------------------------------------------------------ */
    function renderActiveTabCharts() {
      const pal = getThemePalette();
      const anchorDate = getSharedAnchorDate();
      const logs = filterByPeriod(state.data.lifeLogs || [], anchorDate);
      const txs = getFinanceMonthTransactions(state.data.transactions || []);
      const { catStats } = computeCatStats(txs);
      const catEntries = catStats.map((c) => [c.category, c.amount]);

      const labels = logs.map((l) => shortDate(l.date));
      const sleepVals = logs.map((l) => l.sleep_hours ?? null);
      const bbVals = logs.map((l) => l.body_battery ?? null);
      const rhrVals = logs.map((l) => l.resting_hr ?? null);

      if (state.activeTab === 'overview') {
        upsertChart('overviewHealthChart', document.getElementById('overviewHealthChart'), {
          type: 'line',
          data: {
            labels,
            datasets: [
              { label: 'การนอน (ชม.)', data: sleepVals, borderColor: pal.accent1, backgroundColor: `rgba(${pal.accentRgb}, 0.16)`, fill: true, tension: 0.35, yAxisID: 'y' },
              { label: 'Body Battery', data: bbVals, borderColor: pal.accent3, borderDash: [5, 4], tension: 0.35, yAxisID: 'y1' },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: { labels: { color: pal.legendColor, boxWidth: 12 } },
              tooltip: getChartTooltipOptions({
                label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y != null ? ctx.parsed.y : '-'} ${ctx.datasetIndex === 0 ? 'ชม.' : 'คะแนน'}`,
              }),
            },
            scales: {
              x: { ticks: { color: pal.tickColor }, grid: { color: pal.gridColor } },
              y: { position: 'left', min: 0, max: 12, ticks: { color: pal.tickColor }, grid: { color: pal.gridColor } },
              y1: { position: 'right', min: 0, max: 100, ticks: { color: pal.accent3 }, grid: { drawOnChartArea: false } },
            },
          },
        }, 'ovHealth');
      }

      if (state.activeTab === 'health') {
        const hs = getActiveHealthSummary();
        const hasStages = logs.some((l) => l.deep_min != null && l.rem_min != null && l.sleep_hours != null);
        upsertChart('healthSleepChart', document.getElementById('healthSleepChart'), {
          type: 'bar',
          data: hasStages ? {
            labels,
            datasets: [
              { label: 'Deep (ชม.)', data: logs.map((l) => l.deep_min != null ? Number((Number(l.deep_min) / 60).toFixed(2)) : null), backgroundColor: '#6366f1', borderRadius: 4 },
              { label: 'REM (ชม.)', data: logs.map((l) => l.rem_min != null ? Number((Number(l.rem_min) / 60).toFixed(2)) : null), backgroundColor: pal.accent1, borderRadius: 4 },
              { label: 'Light (ชม.)', data: logs.map((l) => l.sleep_hours == null ? null : Number(Math.max(0, Number(l.sleep_hours) - ((Number(l.deep_min || 0) + Number(l.rem_min || 0)) / 60)).toFixed(2))), backgroundColor: pal.accent3, borderRadius: 4 },
            ],
          } : { labels, datasets: [{ label: 'ชั่วโมงนอน', data: sleepVals, backgroundColor: pal.accent1, borderRadius: 6 }] },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: { display: hasStages, labels: { color: pal.legendColor, boxWidth: 12 } },
              tooltip: getChartTooltipOptions({
                label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y != null ? ctx.parsed.y : '-'} ชม.`,
              }),
            },
            scales: {
              x: { stacked: hasStages, ticks: { color: pal.tickColor }, grid: { display: false } },
              y: { stacked: hasStages, min: 0, max: 10, ticks: { color: pal.tickColor }, grid: { color: pal.gridColor } },
            },
          },
        }, 'sleep_' + (hasStages ? 'stacked' : 'flat'));

        const hrvVals = logs.map((l) => l.hrv_ms != null && l.hrv_ms !== '' ? Number(l.hrv_ms) : null);
        const hrvDs = [
          { label: 'HRV (ms)', data: hrvVals, borderColor: pal.accent1, tension: 0.3, yAxisID: 'y' },
          { label: 'RHR (bpm)', data: rhrVals, borderColor: '#fb7185', tension: 0.3, yAxisID: 'y1' },
        ];
        if (hs.baseline28d && hs.baseline28d.hrv && hs.baseline28d.hrv.mean != null) hrvDs.push({ label: 'HRV Base', data: labels.map(() => hs.baseline28d.hrv.mean), borderColor: `rgba(${pal.accentRgb}, 0.42)`, borderDash: [5, 5], pointRadius: 0, yAxisID: 'y' });
        if (hs.baseline28d && hs.baseline28d.rhr && hs.baseline28d.rhr.mean != null) hrvDs.push({ label: 'RHR Base', data: labels.map(() => hs.baseline28d.rhr.mean), borderColor: 'rgba(251,113,133,0.42)', borderDash: [5, 5], pointRadius: 0, yAxisID: 'y1' });

        upsertChart('healthHrChart', document.getElementById('healthHrChart'), {
          type: 'line',
          data: { labels, datasets: hrvDs },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: { labels: { color: pal.legendColor, boxWidth: 12 } },
              tooltip: getChartTooltipOptions({
                label: (ctx) => {
                  const isRhr = String(ctx.dataset.label || '').includes('RHR');
                  return `${ctx.dataset.label}: ${ctx.parsed.y != null ? ctx.parsed.y : '-'} ${isRhr ? 'bpm' : 'ms'}`;
                },
              }),
            },
            scales: {
              x: { ticks: { color: pal.tickColor }, grid: { color: pal.gridColor } },
              y: { position: 'left', ticks: { color: pal.accent1 }, grid: { color: pal.gridColor } },
              y1: { position: 'right', ticks: { color: '#fb7185' }, grid: { drawOnChartArea: false } },
            },
          },
        }, 'hr_' + hrvDs.length);

        upsertChart('healthBbStressChart', document.getElementById('healthBbStressChart'), {
          type: 'line',
          data: {
            labels,
            datasets: [
              { label: 'BB สูงสุด', data: bbVals, borderColor: pal.accent3, backgroundColor: `rgba(${pal.accent3Rgb}, 0.12)`, fill: true, tension: 0.3 },
              { label: 'BB ต่ำสุด', data: logs.map((l) => l.bb_lowest != null ? Number(l.bb_lowest) : null), borderColor: '#0d9488', borderDash: [4, 4], tension: 0.3 },
              { label: 'ความเครียด', data: logs.map((l) => l.stress_avg != null ? Number(l.stress_avg) : null), borderColor: pal.accent1, tension: 0.3 },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: { labels: { color: pal.legendColor, boxWidth: 12 } },
              tooltip: getChartTooltipOptions({
                label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y != null ? ctx.parsed.y : '-'} คะแนน`,
              }),
            },
            scales: {
              x: { ticks: { color: pal.tickColor }, grid: { color: pal.gridColor } },
              y: { min: 0, max: 100, ticks: { color: pal.tickColor }, grid: { color: pal.gridColor } },
            },
          },
        }, 'bbStress');
      }

      if (state.activeTab === 'finance') {
        const dailyMap = {};
        txs.filter((t) => t.type !== 'รายรับ').forEach((t) => { dailyMap[t.date] = (dailyMap[t.date] || 0) + (Number(t.amount) || 0); });
        let dDates = [];
        const allTxsFin = (state.data && state.data.transactions) || [];
        const dailySubEl = document.getElementById('fDailyChartSub');
        if (state.financeMonth && state.financeMonth !== 'all') {
          const cycle = getPayCycleInfo(state.financeMonth, allTxsFin);
          const todayIso = getCycleAnchorYmd();
          const capEnd = (cycle.is_current && todayIso < cycle.end_date) ? todayIso : cycle.end_date;
          const span = Math.max(0, Math.min(45, diffDaysYmd(cycle.start_date, capEnd)));
          for (let i = 0; i <= span; i++) {
            dDates.push(addDaysYmd(cycle.start_date, i));
          }
          if (dailySubEl) {
            dailySubEl.textContent = `${cycle.short_range} • ครบ ${dDates.length}/${cycle.days_in_cycle} วัน`;
          }
        } else {
          dDates = Object.keys(dailyMap).sort();
          if (dailySubEl) dailySubEl.textContent = 'รวมทุกรอบ (เฉพาะวันที่มีรายจ่าย)';
        }
        const dailyVals = dDates.map((d) => Math.round((dailyMap[d] || 0) * 100) / 100);
        const dailyAvgVal = dDates.length ? Math.round((dailyVals.reduce((s, v) => s + v, 0) / dDates.length) * 100) / 100 : 0;
        const dailyDatasets = [
          {
            type: 'bar',
            label: 'รายจ่ายรายวัน (฿)',
            data: dailyVals,
            backgroundColor: `rgba(${pal.accentRgb}, 0.78)`,
            hoverBackgroundColor: pal.accent1,
            borderRadius: 5,
            order: 2,
          },
        ];
        if (dDates.length >= 2 && dailyAvgVal > 0) {
          dailyDatasets.push({
            type: 'line',
            label: `เฉลี่ย ${formatBaht(dailyAvgVal)}/วัน`,
            data: dDates.map(() => dailyAvgVal),
            borderColor: '#38bdf8',
            borderWidth: 1.5,
            borderDash: [5, 4],
            pointRadius: 0,
            fill: false,
            order: 1,
          });
        }
        upsertChart('financeDailyChart', document.getElementById('financeDailyChart'), {
          type: 'bar',
          data: {
            labels: dDates.map(shortDate),
            datasets: dailyDatasets,
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: { display: dailyDatasets.length > 1, labels: { color: pal.legendColor, boxWidth: 10, font: { size: 11 } } },
              tooltip: getChartTooltipOptions({
                title: (items) => {
                  const idx = items && items[0] ? items[0].dataIndex : 0;
                  const iso = dDates[idx] || '';
                  return state.financeMonth && state.financeMonth !== 'all'
                    ? `วันที่ ${idx + 1} ของรอบ • ${formatThaiDayMonth(iso)}`
                    : formatThaiDayMonth(iso);
                },
                label: (ctx) => state.stealthMode
                  ? `${ctx.dataset.label}: ••• ฿`
                  : `${ctx.dataset.label}: ${formatBahtExact(ctx.parsed.y)}`,
              }),
            },
            scales: {
              x: { ticks: { color: pal.tickColor, maxRotation: 0, autoSkip: true, maxTicksLimit: 12 }, grid: { display: false } },
              y: { beginAtZero: true, ticks: { color: pal.tickColor }, grid: { color: pal.gridColor } },
            },
          },
        }, 'finDaily_' + (dailyDatasets.length));

        const isNarrow = window.innerWidth < 640;
        const catTotal = catEntries.reduce((s, e) => s + Number(e[1] || 0), 0) || 1;
        upsertChart('financeCatChart', document.getElementById('financeCatChart'), {
          type: 'doughnut',
          data: {
            labels: catEntries.length ? catEntries.map((e) => e[0]) : ['ไม่มีรายจ่าย'],
            datasets: [{
              data: catEntries.length ? catEntries.map((e) => e[1]) : [1],
              backgroundColor: catEntries.length ? catEntries.map((e) => CAT_COLORS[e[0]] || '#64748b') : ['#334155'],
              borderWidth: 1,
              borderColor: '#070A12',
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '64%',
            plugins: {
              legend: { position: isNarrow ? 'bottom' : 'right', labels: { color: pal.legendColor, boxWidth: 12, padding: isNarrow ? 10 : 12 } },
              tooltip: getChartTooltipOptions({
                label: (ctx) => {
                  if (!catEntries.length) return 'ไม่มีรายจ่าย';
                  const v = Number(ctx.parsed || 0);
                  const pct = ((v / catTotal) * 100).toFixed(1);
                  return state.stealthMode ? `${ctx.label}: ••• ฿ (${pct}%)` : `${ctx.label}: ${formatBahtExact(v)} (${pct}%)`;
                },
              }),
            },
          },
        }, 'finCat_' + (isNarrow ? 'bot' : 'right'));
      }

      if (state.activeTab === 'autobot') {
        const analytics = state.lastEquityAnalytics || buildAccountEquityAnalytics(
          state.data && state.data.botStatus,
          state.data && state.data.trades,
          state.data && state.data.botEquityHistory
        );
        const series = analytics && Array.isArray(analytics.series) ? analytics.series : [];
        const canvas = document.getElementById('botAccountEquityChart');
        if (!canvas || !series.length) {
          destroyChart('botAccountEquityChart');
          return;
        }
        const cur = analytics.cur || 'USC';
        const barMode = state.eqBarMode || 'pnl';
        const initEq = analytics.startEq > 0 ? analytics.startEq : series[0].equity;
        const startAnchor = initEq > 0
          ? [{ date: 'เริ่มต้น', label: 'เริ่มต้น', equity: initEq, balance: initEq, daily_pnl: 0, daily_pnl_pct: 0, trades_count: 0, wins: 0, losses: 0, dd_pct: 0 }]
          : [];
        const plotPoints = startAnchor.concat(series.map((p) => Object.assign({}, p, { label: shortDate(p.date) })));

        const eqPositive = analytics.netPnl >= 0;
        const lineColor = eqPositive ? pal.accent1 : '#fb7185';
        const fillColor = eqPositive ? `rgba(${pal.accentRgb}, 0.14)` : 'rgba(251, 113, 133, 0.13)';

        const barDataset = barMode === 'trades'
          ? {
              type: 'bar',
              label: 'จำนวนไม้เข้า (ไม้/วัน)',
              data: plotPoints.map((p) => (p.date === 'เริ่มต้น' ? null : Number(p.trades_count || 0))),
              backgroundColor: 'rgba(245, 158, 11, 0.36)',
              borderColor: 'rgba(245, 158, 11, 0.78)',
              borderWidth: 1,
              borderRadius: 4,
              maxBarThickness: 22,
              yAxisID: 'y1',
              order: 3,
            }
          : {
              type: 'bar',
              label: `กำไร/ขาดทุนรายวัน (${cur})`,
              data: plotPoints.map((p) => (p.date === 'เริ่มต้น' ? null : Number(p.daily_pnl || 0))),
              backgroundColor: (ctx) => {
                const v = ctx && ctx.raw != null ? Number(ctx.raw) : 0;
                return v >= 0 ? 'rgba(16, 185, 129, 0.34)' : 'rgba(244, 63, 94, 0.36)';
              },
              borderColor: (ctx) => {
                const v = ctx && ctx.raw != null ? Number(ctx.raw) : 0;
                return v >= 0 ? 'rgba(16, 185, 129, 0.82)' : 'rgba(244, 63, 94, 0.82)';
              },
              borderWidth: 1,
              borderRadius: 4,
              maxBarThickness: 22,
              yAxisID: 'y1',
              order: 3,
            };

        const eqNums = plotPoints.flatMap((p) => [Number(p.equity || 0), Number(p.balance || 0)]).filter((v) => v > 0);
        const minEq = eqNums.length ? Math.min(...eqNums) : 0;
        const maxEq = eqNums.length ? Math.max(...eqNums) : 100;
        const eqSpread = Math.max(maxEq - minEq, maxEq * 0.015 || 5);
        const barMax = Math.max(
          ...plotPoints.map((p) => Math.abs(barMode === 'trades' ? Number(p.trades_count || 0) : Number(p.daily_pnl || 0))),
          barMode === 'trades' ? 3 : 10
        );

        upsertChart('botAccountEquityChart', canvas, {
          type: 'line',
          data: {
            labels: plotPoints.map((p) => p.label),
            datasets: [
              {
                type: 'line',
                label: `Equity (${cur})`,
                data: plotPoints.map((p) => p.equity),
                borderColor: lineColor,
                backgroundColor: fillColor,
                borderWidth: 2.5,
                fill: true,
                tension: 0.14,
                pointRadius: 3.5,
                pointHoverRadius: 5.5,
                pointBackgroundColor: lineColor,
                yAxisID: 'y',
                order: 1,
              },
              {
                type: 'line',
                label: `Balance (${cur})`,
                data: plotPoints.map((p) => p.balance),
                borderColor: 'rgba(148, 163, 184, 0.75)',
                borderDash: [5, 4],
                borderWidth: 1.5,
                fill: false,
                tension: 0.14,
                pointRadius: 0,
                pointHoverRadius: 4,
                yAxisID: 'y',
                order: 2,
              },
              barDataset,
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: { labels: { color: pal.legendColor, font: { size: 11 }, boxWidth: 12 } },
              tooltip: getChartTooltipOptions({
                title: (items) => {
                  const idx = items && items[0] ? items[0].dataIndex : 0;
                  const pt = plotPoints[idx];
                  return pt ? (pt.date === 'เริ่มต้น' ? 'ทุนเริ่มต้นช่วงนี้' : `วันที่ ${pt.date}`) : '';
                },
                label: (ctx) => {
                  if (state.stealthMode && ctx.datasetIndex < 2) return `${ctx.dataset.label}: ••• ${cur}`;
                  const v = ctx.parsed.y;
                  if (ctx.datasetIndex === 2 && barMode === 'trades') return `จำนวนไม้เข้า: ${v} ไม้`;
                  return `${ctx.dataset.label}: ${Number(v || 0).toFixed(2)} ${cur}`;
                },
                afterBody: (items) => {
                  const idx = items && items[0] ? items[0].dataIndex : 0;
                  const pt = plotPoints[idx];
                  if (!pt || pt.date === 'เริ่มต้น') return [];
                  const pnlSign = pt.daily_pnl >= 0 ? '+' : '';
                  const pctSign = pt.daily_pnl_pct >= 0 ? '+' : '';
                  const pnlTxt = state.stealthMode ? `••• ${cur} (${pctSign}${Number(pt.daily_pnl_pct || 0).toFixed(2)}%)` : `${pnlSign}${Number(pt.daily_pnl || 0).toFixed(2)} ${cur} (${pctSign}${Number(pt.daily_pnl_pct || 0).toFixed(2)}%)`;
                  const lines = [
                    `กำไร/ขาดทุนวันนั้น: ${pnlTxt}`,
                    `จำนวนไม้เข้าวันนั้น: ${Number(pt.trades_count || 0)} ไม้${(pt.wins || pt.losses) ? ` (ชนะ ${pt.wins} / แพ้ ${pt.losses})` : ''}`,
                  ];
                  if (pt.dd_pct > 0) lines.push(`Drawdown จาก Peak: -${pt.dd_pct.toFixed(2)}%`);
                  return lines;
                },
              }),
            },
            scales: {
              x: { ticks: { color: pal.tickColor, maxTicksLimit: 10 }, grid: { display: false } },
              y: {
                position: 'left',
                suggestedMin: Math.max(0, Number((minEq - eqSpread * 0.32).toFixed(2))),
                suggestedMax: Number((maxEq + eqSpread * 0.16).toFixed(2)),
                ticks: { color: pal.tickColor },
                grid: { color: pal.gridColor },
              },
              y1: barMode === 'trades'
                ? {
                    position: 'right',
                    beginAtZero: true,
                    suggestedMax: Math.ceil(barMax * 3.0),
                    ticks: { color: '#fbbf24', stepSize: 1, precision: 0 },
                    grid: { drawOnChartArea: false },
                  }
                : {
                    position: 'right',
                    suggestedMin: -Number((barMax * 1.4).toFixed(2)),
                    suggestedMax: Number((barMax * 4.2).toFixed(2)),
                    ticks: { color: '#94a3b8', maxTicksLimit: 5 },
                    grid: {
                      drawOnChartArea: true,
                      color: (ctx) => (ctx && ctx.tick && ctx.tick.value === 0 ? 'rgba(148, 163, 184, 0.28)' : 'transparent'),
                    },
                  },
            },
          },
        }, 'botEq_' + barMode);
      }
    }

    /* ------------------------------------------------------------------------
       Dirty-Tab Aware Render Engine (Only renders visible tab immediately!)
       ------------------------------------------------------------------------ */
    function computeRenderContext() {
      const anchorDate = getSharedAnchorDate();
      const logs = filterByPeriod(state.data.lifeLogs || [], anchorDate);
      const allTxs = state.data.transactions || [];
      const bankIncome = allTxs.filter((t) => t.type === 'รายรับ').reduce((a, b) => a + (Number(b.amount) || 0), 0);
      const bankExpense = allTxs.filter((t) => t.type !== 'รายรับ').reduce((a, b) => a + (Number(b.amount) || 0), 0);
      const serverBalRaw = state.data && state.data.estimatedBankBalance;
      const bankBalance = (state.mode !== 'demo' && serverBalRaw != null && serverBalRaw !== '' && Number.isFinite(Number(serverBalRaw)))
        ? Number(serverBalRaw)
        : (bankIncome - bankExpense);

      syncFinanceMonthOptions(allTxs);
      const monthLabel = formatThaiMonth(state.financeMonth);
      const txs = getFinanceMonthTransactions(allTxs);
      const { catStats, totalExpense: expense } = computeCatStats(txs);
      const incomeItems = txs.filter((t) => t.type === 'รายรับ');
      const income = incomeItems.reduce((a, b) => a + (Number(b.amount) || 0), 0);
      const expenseItems = txs.filter((t) => t.type !== 'รายรับ');
      const net = income - expense;
      const topCatStat = catStats.length ? catStats[0] : null;
      const hs = getActiveHealthSummary();

      const sleeps = logs.map((l) => Number(l.sleep_hours)).filter((n) => n > 0);
      const rhrs = logs.map((l) => Number(l.resting_hr)).filter((n) => n > 0);
      const bbs = logs.map((l) => Number(l.body_battery)).filter((n) => n > 0);
      const stepsArr = logs.map((l) => Number(l.steps)).filter((n) => n > 0);
      const avgSleep = sleeps.length ? (sleeps.reduce((a, b) => a + b, 0) / sleeps.length).toFixed(1) + ' ชม.' : '-';
      const avgRhr = rhrs.length ? Math.round(rhrs.reduce((a, b) => a + b, 0) / rhrs.length) + ' bpm' : '-';
      const avgBb = bbs.length ? Math.round(bbs.reduce((a, b) => a + b, 0) / bbs.length) : '-';
      const avgSteps = stepsArr.length ? Math.round(stepsArr.reduce((a, b) => a + b, 0) / stepsArr.length).toLocaleString('th-TH') : '-';

      return {
        logs, allTxs, bankBalance, monthLabel, txs, catStats, incomeItems, income,
        expenseItems, expense, net, topCatStat, hs, sleeps, avgSleep, avgRhr, avgBb, avgSteps,
      };
    }

    function renderOverviewTab(ctx) {
      const pTag = state.period === 'all' ? '(ทั้งหมด)' : `(${state.period} วัน)`;
      document.getElementById('kpiPeriodTag1').textContent = pTag;

      document.getElementById('kpiSleep').textContent = ctx.avgSleep;
      document.getElementById('kpiSleepSub').textContent = `บันทึก ${ctx.sleeps.length} วัน`;
      const ovHrvs = ctx.logs.map((l) => Number(l.hrv_ms)).filter((n) => n > 0);
      const ovAvgHrv = ovHrvs.length ? `${Math.round(ovHrvs.reduce((a, b) => a + b, 0) / ovHrvs.length)} ms` : '-';
      document.getElementById('kpiHrBb').textContent = ctx.avgRhr;
      const ovHrvSubEl = document.getElementById('ovHrvSub');
      if (ovHrvSubEl) ovHrvSubEl.textContent = `HRV ${ovAvgHrv}`;
      const ovBbEl = document.getElementById('ovBbVal');
      if (ovBbEl) ovBbEl.textContent = ctx.avgBb === '-' ? '-' : `${ctx.avgBb}/100`;
      const ovStepsEl = document.getElementById('ovStepsSub');
      if (ovStepsEl) ovStepsEl.textContent = `${ctx.avgSteps} ก้าว/วัน`;

      document.getElementById('kpiExpenseLabel').textContent = state.financeMonth === 'all' ? 'สรุปรวมทุกรอบเงินเดือน' : ctx.monthLabel;
      document.getElementById('kpiExpense').textContent = formatBahtExact(ctx.expense);
      document.getElementById('kpiExpenseSub').textContent = ctx.topCatStat ? `${ctx.topCatStat.category} (${formatBaht(ctx.topCatStat.amount)})` : 'ยังไม่มีรายจ่าย';
      const kpiNetEl = document.getElementById('kpiNet');
      kpiNetEl.textContent = formatBahtExact(ctx.bankBalance);
      kpiNetEl.className = 'num-display sensitive-val text-lg font-bold sm:text-xl ' + (ctx.bankBalance >= 0 ? 'text-emerald-400' : 'text-rose-400');
      document.getElementById('kpiIncomeSub').textContent = formatBaht(ctx.income);
      const ovNetBadge = document.getElementById('ovFinNetBadge');
      if (ovNetBadge) {
        ovNetBadge.textContent = `สุทธิ ${ctx.net >= 0 ? '+' : ''}${formatBaht(ctx.net)}`;
        ovNetBadge.className = 'sensitive-val num-display rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ' + (ctx.net >= 0 ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300');
      }

      const rd = ctx.hs.readiness || { score: null, grade: 'Unknown', label: 'รอซิงก์ Garmin' };
      const ovRdPill = document.getElementById('ovReadinessPill');
      if (ovRdPill) {
        const isRdAlert = ctx.hs.anomalyLevel === 'ALERT';
        ovRdPill.textContent = rd.score != null ? `Readiness ${rd.score}/100` : 'รอซิงก์ Garmin';
        ovRdPill.className = 'num-display rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ' + (isRdAlert || rd.grade === 'Recovery' ? 'bg-rose-500/20 text-rose-300' : (rd.grade === 'Moderate' ? 'bg-amber-500/20 text-amber-300' : 'bg-teal-500/15 text-teal-300'));
      }
      const ovFit = ctx.hs.weeklyFitness || { intensityMin: 0, whoTargetMin: 150, progressPct: 0 };
      const ovWhoTxt = document.getElementById('ovWhoText');
      const ovWhoBar = document.getElementById('ovWhoBar');
      if (ovWhoTxt) ovWhoTxt.textContent = `${ovFit.intensityMin} / ${ovFit.whoTargetMin || 150} น. (${ovFit.progressPct}%)`;
      if (ovWhoBar) ovWhoBar.style.width = Math.min(100, Number(ovFit.progressPct || 0)) + '%';

      renderSyncHealthStrip();
      renderOverviewCalendarAndTasks();
      renderBudgetsWidgets(ctx.txs);
      renderOverviewBotAndSchedules();
      renderOverviewSparklines(ctx.logs, ctx.allTxs, state.data && state.data.botStatus);
      state.dirtyTabs.overview = false;
      refreshIcons(document.getElementById('tab-overview'));
    }

    function getHealthScoreColor(pct) {
      if (pct == null || !Number.isFinite(Number(pct))) {
        return {
          hue: 215,
          main: 'hsl(215, 20%, 55%)',
          text: '#cbd5e1',
          bgSoft: 'rgba(148, 163, 184, 0.10)',
          border: 'rgba(148, 163, 184, 0.25)',
          glow: 'rgba(148, 163, 184, 0.25)',
        };
      }
      const p = Math.max(0, Math.min(100, Number(pct)));
      // 2-segment continuous spectrum: 0% Red (0deg) -> 50% Warm Amber (46deg) -> 100% Emerald Green (145deg)
      const hue = p <= 50 ? (p / 50) * 46 : (46 + ((p - 50) / 50) * 99);
      const h = Math.round(hue * 10) / 10;
      return {
        hue: h,
        main: `hsl(${h}, 82%, 52%)`,
        text: `hsl(${h}, 88%, 74%)`,
        bgSoft: `hsla(${h}, 82%, 50%, 0.12)`,
        border: `hsla(${h}, 82%, 52%, 0.42)`,
        glow: `hsla(${h}, 88%, 54%, 0.45)`,
      };
    }

    function buildDoctorDailySummary(hs, latestLog) {
      const rd = (hs && hs.readiness) || {};
      const rawScore = rd.score != null && Number.isFinite(Number(rd.score))
        ? Math.max(0, Math.min(100, Math.round(Number(rd.score))))
        : null;
      if (rawScore == null) {
        return {
          score: null,
          statusLabel: 'รอข้อมูล',
          headline: 'ยังไม่มีข้อมูลสุขภาพของวันนี้ครับ',
          advice: 'รอซิงก์จากนาฬิกา Garmin อีกสักครู่ เดี๋ยวหมอช่วยดูภาพรวมอาการให้ทันทีครับ',
        };
      }

      const isAlert = hs && hs.anomalyLevel === 'ALERT';
      const isWatch = hs && hs.anomalyLevel === 'WATCH';
      const sleepHrs = latestLog && latestLog.sleep_hours != null ? Number(latestLog.sleep_hours) : null;
      const stressAvg = latestLog && latestLog.stress_avg != null ? Number(latestLog.stress_avg) : null;
      const sleepDebt = hs && hs.sleepDebt7d != null ? Number(hs.sleepDebt7d) : 0;
      const hrvDrop = hs && hs.deltas && hs.deltas.hrvPct != null ? Number(hs.deltas.hrvPct) <= -10 : false;
      const rhrHigh = hs && hs.deltas && hs.deltas.rhrBpm != null ? Number(hs.deltas.rhrBpm) >= 4 : false;
      const calCtxText = String((hs && hs.calendarContext) || '');
      const hasShiftDuty = /(เวร|ยาม|ดึก|shift)/i.test(calCtxText);

      // If early-illness radar fires ALERT, cap visual feeling score so red urgency matches clinical warning
      const effectiveScore = isAlert ? Math.min(rawScore, 24) : rawScore;
      let statusLabel = '';
      let headline = '';
      let advice = '';

      if (isAlert || effectiveScore < 25) {
        statusLabel = 'ควรพักฟื้น';
        headline = 'ร่างกายส่งสัญญาณอ่อนล้าชัดเจน หรืออาจกำลังจะไม่สบายครับ';
        advice = 'ระบบการฟื้นตัวตกลงต่อเนื่อง วันนี้หมอแนะนำให้พักผ่อนให้เต็มที่ งดออกกำลังกายหนักและงานหักโหม ดื่มน้ำอุ่นให้มาก และคอยสังเกตอาการตัวเองอย่างใกล้ชิดนะครับ';
      } else if (effectiveScore < 45) {
        statusLabel = 'ล้าสะสม';
        headline = 'วันนี้ร่างกายค่อนข้างเหนื่อยล้า ควรชะลอจังหวะลงหน่อยครับ';
        const reason = (sleepHrs != null && sleepHrs < 6) || sleepDebt >= 5
          ? 'ดูเหมือนพักผ่อนยังไม่ค่อยเพียงพอและมีความล้าสะสมอยู่'
          : (stressAvg != null && stressAvg >= 40
            ? 'ร่างกายยังมีความตึงเครียดและฟื้นตัวไม่เต็มที่จากเมื่อวาน'
            : 'สัญญาณการฟื้นตัวยังตกลงกว่าวันปกติพอสมควร');
        advice = `${reason} วันนี้เน้นจัดการเฉพาะงานจำเป็น งดออกกำลังกายหนัก และเข้านอนให้เร็วกว่าปกติเพื่อให้ร่างกายได้ซ่อมแซมตัวเองครับ`;
      } else if (effectiveScore < 65) {
        statusLabel = 'พอใช้ • ประคองแรง';
        headline = 'ร่างกายทำงานได้ตามปกติ แต่เริ่มมีอาการล้าแฝงเล็กน้อยครับ';
        const reason = (sleepHrs != null && sleepHrs < 6.3) || sleepDebt >= 4
          ? 'ช่วงนี้พักผ่อนน้อยไปนิด ทำให้แรงสำรองยังไม่เต็มร้อย'
          : (stressAvg != null && stressAvg >= 36
            ? 'เมื่อวานดูเหมือนจะมีความเครียดหรือใช้พลังไปค่อนข้างเยอะ'
            : (isWatch || hrvDrop || rhrHigh
              ? 'ระบบฟื้นตัวยังไม่นิ่งเท่าวันปกติ'
              : 'พลังงานโดยรวมอยู่ในระดับกลางๆ'));
        advice = `${reason} ทำงานตามแผนได้ครับ แต่อย่าเพิ่งหักโหม หาจังหวะพักสายตาระหว่างวัน และคืนนี้ลองเข้านอนไวขึ้นอีกหน่อยจะสดชื่นขึ้นมากครับ`;
      } else if (effectiveScore < 80) {
        statusLabel = 'เกณฑ์ดี';
        headline = 'ภาพรวมร่างกายวันนี้แข็งแรงดี พร้อมลุยงานได้สบายครับ';
        if (sleepDebt >= 3) {
          advice = 'แม้จะยังพอมีความล้าสะสมจากวันก่อนๆ เล็กน้อย แต่ภาพรวมร่างกายรับไหวดีครับ ทำงานและออกกำลังกายระดับกลางๆ ได้เต็มที่ อย่าลืมดื่มน้ำให้เพียงพอด้วยนะครับ';
        } else if (stressAvg != null && stressAvg >= 35) {
          advice = 'พักผ่อนมาดีพอสมควร เหลือแค่หาจังหวะผ่อนคลายระหว่างวันเพิ่มอีกนิด วันนี้ทำกิจกรรมและออกกำลังกายได้ตามปกติเลยครับ';
        } else {
          advice = 'การพักผ่อนและสมดุลร่างกายอยู่ในเกณฑ์ดีมาก เหมาะทั้งงานที่ต้องใช้สมาธิและการออกกำลังกายตามแผนเลยครับ';
        }
      } else {
        statusLabel = 'ฟิตเต็มที่';
        headline = 'วันนี้ร่างกายฟื้นตัวดีเยี่ยม สดชื่นและพร้อมลุยเต็มที่ครับ';
        advice = 'เมื่อคืนพักผ่อนได้เต็มอิ่ม ระบบร่างกายสมดุลดีไม่มีสัญญาณอ่อนล้า วันนี้เหมาะมากสำหรับงานสำคัญที่ต้องใช้สมาธิสูง หรือจัดเต็มออกกำลังกายได้เลยครับ';
      }

      if (hasShiftDuty && effectiveScore >= 25) {
        advice += ' ช่วงนี้มีคิวเข้าเวร อย่าลืมหาจังหวะงีบหรือพักฟื้นเพิ่มเติมด้วยนะครับ';
      }

      return { score: rawScore, colorScore: effectiveScore, statusLabel, headline, advice };
    }

    function renderDoctorSummaryCard(hs, latestLog) {
      const card = document.getElementById('hDoctorSummaryCard');
      if (!card) return;
      const doc = buildDoctorDailySummary(hs, latestLog);
      const col = getHealthScoreColor(doc.colorScore != null ? doc.colorScore : doc.score);

      card.style.borderColor = col.border;
      card.style.borderLeftWidth = '4px';
      card.style.borderLeftColor = col.main;
      card.style.backgroundImage = `linear-gradient(115deg, ${col.bgSoft} 0%, rgba(15, 23, 42, 0.88) 58%, rgba(15, 23, 42, 0.94) 100%)`;

      const iconWrap = document.getElementById('hDocIconWrap');
      if (iconWrap) {
        iconWrap.style.backgroundColor = col.bgSoft;
        iconWrap.style.borderColor = col.border;
        iconWrap.style.color = col.text;
      }

      const pill = document.getElementById('hDocPctPill');
      if (pill) {
        pill.textContent = doc.score != null ? `${doc.score}% • ${doc.statusLabel}` : doc.statusLabel;
        pill.style.backgroundColor = col.bgSoft;
        pill.style.borderColor = col.border;
        pill.style.color = col.text;
      }

      const headEl = document.getElementById('hDocHeadline');
      if (headEl) {
        headEl.textContent = doc.headline;
        headEl.style.color = col.text;
      }

      const advEl = document.getElementById('hDocAdvice');
      if (advEl) advEl.textContent = doc.advice;

      const dot = document.getElementById('hDocSpectrumDot');
      if (dot) {
        if (doc.score != null) {
          dot.classList.remove('hidden');
          dot.style.left = `${Math.max(2, Math.min(98, doc.colorScore))}%`;
          dot.style.backgroundColor = col.main;
          dot.style.boxShadow = `0 0 10px ${col.glow}`;
        } else {
          dot.classList.add('hidden');
        }
      }
    }

    function renderHealthTab(ctx) {
      const hs = ctx.hs;
      const latestLogTop = ctx.logs.length ? ctx.logs[ctx.logs.length - 1] : null;
      renderDoctorSummaryCard(hs, latestLogTop);
      const rd = hs.readiness || { score: null, grade: 'Unknown', label: 'รอซิงก์ Garmin', breakdown: {} };
      const scoreVal = rd.score != null ? Math.max(0, Math.min(100, Number(rd.score))) : null;
      document.getElementById('hReadinessScore').textContent = scoreVal != null ? String(scoreVal) : '--';

      // Update Animated SVG Circular Readiness Arc
      const arcEl = document.getElementById('hReadinessArc');
      const gStart = document.getElementById('readinessGradStart');
      const gEnd = document.getElementById('readinessGradEnd');
      const pal = getThemePalette();
      const isAlert = hs.anomalyLevel === 'ALERT';
      if (gStart && gEnd) {
        if (isAlert || rd.grade === 'Recovery') {
          gStart.setAttribute('stop-color', '#fb7185');
          gEnd.setAttribute('stop-color', '#f43f5e');
        } else if (rd.grade === 'Moderate') {
          gStart.setAttribute('stop-color', '#fbbf24');
          gEnd.setAttribute('stop-color', '#f59e0b');
        } else {
          gStart.setAttribute('stop-color', pal.accent3);
          gEnd.setAttribute('stop-color', pal.accent1);
        }
      }
      if (arcEl) {
        const circ = 2 * Math.PI * 48; // 301.59
        const pct = scoreVal != null ? scoreVal / 100 : 0;
        arcEl.style.strokeDasharray = circ.toFixed(2);
        arcEl.style.strokeDashoffset = (circ * (1 - pct)).toFixed(2);
      }

      const badgeEl = document.getElementById('hReadinessBadge');
      badgeEl.textContent = rd.grade || 'Unknown';
      badgeEl.className = 'rounded-full px-2.5 py-0.5 text-xs font-semibold ' + (isAlert || rd.grade === 'Recovery' ? 'bg-rose-500/20 text-rose-300' : (rd.grade === 'Moderate' ? 'bg-amber-500/20 text-amber-300' : 'bg-teal-500/20 text-teal-300'));
      document.getElementById('hReadinessLabel').textContent = rd.label || '';

      // Subtle Readiness Component Breakdown Pills (HRV / Sleep / BB / RHR / Stress)
      const bdEl = document.getElementById('hReadinessBreakdown');
      if (bdEl) {
        const bd = rd.breakdown || {};
        const defs = [
          { key: 'hrv', label: 'HRV' },
          { key: 'sleep', label: 'Sleep' },
          { key: 'bb', label: 'BB' },
          { key: 'rhr', label: 'RHR' },
          { key: 'stress', label: 'Stress' },
        ];
        const pills = defs.filter((d) => bd[d.key] != null).map((d) => {
          const v = Number(bd[d.key]);
          const tone = v >= 75 ? 'text-emerald-300 border-emerald-500/25 bg-emerald-500/10' : (v >= 55 ? 'text-amber-300 border-amber-500/25 bg-amber-500/10' : 'text-rose-300 border-rose-500/25 bg-rose-500/10');
          return `<span class="num-display rounded-full border px-2 py-0.5 font-medium ${tone}">${d.label} ${v}</span>`;
        });
        bdEl.innerHTML = pills.join('');
      }

      const dH = hs.deltas && hs.deltas.hrvPct;
      const dR = hs.deltas && hs.deltas.rhrBpm;
      document.getElementById('hHrvDeltaChip').textContent = dH != null ? `HRV vs Base: ${dH >= 0 ? '+' : ''}${dH}%` : 'HRV vs Base: เก็บข้อมูล';
      document.getElementById('hRhrDeltaChip').textContent = dR != null ? `RHR vs Base: ${dR >= 0 ? '+' : ''}${dR} bpm` : 'RHR vs Base: เก็บข้อมูล';
      const debt = Number(hs.sleepDebt7d || 0);
      const debtChip = document.getElementById('hSleepDebtChip');
      debtChip.textContent = `หนี้นอน 7 วัน: ${debt.toFixed(1)} ชม.`;
      debtChip.className = 'rounded-md px-2 py-0.5 ' + (debt >= 5 ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800/90 text-slate-300');
      const fit = hs.weeklyFitness || { intensityMin: 0, whoTargetMin: 150, progressPct: 0 };
      document.getElementById('hWhoText').textContent = `${fit.intensityMin} / ${fit.whoTargetMin || 150} นาที (${fit.progressPct}%)`;
      document.getElementById('hWhoBar').style.width = Math.min(100, Number(fit.progressPct || 0)) + '%';
      document.getElementById('hWhoSub').textContent = `ออกกำลัง ${fit.activeDaysCount || 0} วันใน 7 วันล่าสุด (เป้า WHO 150 น.)`;
      const anomBanner = document.getElementById('hAnomalyBanner');
      if (hs.anomalyLevel && hs.anomalyLevel !== 'NONE' && hs.anomalies && hs.anomalies.length) {
        anomBanner.classList.remove('hidden');
        document.getElementById('hAnomalyText').textContent = (hs.anomalyLevel === 'ALERT' ? '🚨 เตือนป่วย/ล้าสะสม: ' : '👀 เฝ้าระวัง: ') + hs.anomalies.join(' • ');
      } else anomBanner.classList.add('hidden');

      const deeps = ctx.logs.map((l) => Number(l.deep_min)).filter((n) => n > 0);
      const rems = ctx.logs.map((l) => Number(l.rem_min)).filter((n) => n > 0);
      const hrvs = ctx.logs.map((l) => Number(l.hrv_ms)).filter((n) => n > 0);
      const latestLog = ctx.logs.length ? ctx.logs[ctx.logs.length - 1] : null;
      document.getElementById('hSleep').textContent = ctx.avgSleep;
      document.getElementById('hSleepSub').textContent = (deeps.length && rems.length) ? `Deep ${Math.round(deeps.reduce((a, b) => a + b, 0) / deeps.length)}m / REM ${Math.round(rems.reduce((a, b) => a + b, 0) / rems.length)}m` : 'Deep / REM: รอซิงก์';
      document.getElementById('hHrv').textContent = hrvs.length ? `${Math.round(hrvs.reduce((a, b) => a + b, 0) / hrvs.length)} ms` : '-';
      document.getElementById('hHrvSub').textContent = 'สถานะล่าสุด: ' + ((latestLog && latestLog.hrv_status) || '-');
      document.getElementById('hRhr').textContent = ctx.avgRhr;
      const validStresses = ctx.logs.filter((l) => l.stress_avg != null && l.stress_avg !== '').map((l) => Number(l.stress_avg)).filter((n) => !isNaN(n) && n >= 0);
      document.getElementById('hStressSub').textContent = 'ความเครียดเฉลี่ย: ' + (validStresses.length ? Math.round(validStresses.reduce((a, b) => a + b, 0) / validStresses.length) : '-');
      document.getElementById('hBb').textContent = ctx.avgBb === '-' ? '-' : `${ctx.avgBb} / 100`;
      document.getElementById('hSteps').textContent = 'ก้าวเฉลี่ย: ' + ctx.avgSteps;

      renderHealthTable(ctx.logs);
      state.dirtyTabs.health = false;
      refreshIcons(document.getElementById('tab-health'));
    }

    function renderFinanceTab(ctx) {
      const prevYm = getPrevYearMonth(state.financeMonth);
      const momEl = document.getElementById('fMoMText');
      if (momEl) {
        if (prevYm) {
          const prevCycle = getPayCycleInfo(prevYm, ctx.allTxs);
          const prevExp = ctx.allTxs.filter((t) => {
            const d = String(t.date || '').slice(0, 10);
            return d >= prevCycle.start_date && d <= prevCycle.end_date && t.type !== 'รายรับ' && (!state.hideInternalTransfers || !isInternalTx(t));
          }).reduce((a, b) => a + (Number(b.amount) || 0), 0);
          if (prevExp > 0) {
            const diffPct = ((ctx.expense - prevExp) / prevExp) * 100;
            momEl.textContent = `เทียบ ${prevCycle.short_title}: ${diffPct >= 0 ? '+' : ''}${diffPct.toFixed(0)}% (${formatBaht(prevExp)})`;
            momEl.className = 'sensitive-val mt-0.5 text-xs ' + (diffPct > 10 ? 'text-rose-300' : (diffPct < -5 ? 'text-emerald-300' : 'text-slate-400'));
          } else momEl.textContent = `เทียบ ${prevCycle.short_title}: ไม่มีข้อมูล`;
        } else momEl.textContent = 'กำลังแสดงรวมทุกรอบเงินเดือน';
      }

      const pulseEl = document.getElementById('fCyclePulseBar');
      if (pulseEl) {
        if (state.financeMonth && state.financeMonth !== 'all') {
          const c = getPayCycleInfo(state.financeMonth, ctx.allTxs);
          const srcInfo = getPaydaySourceLabel(c.start_source);
          const effDays = c.is_future ? 1 : Math.max(1, c.day_of_cycle || 1);
          const dailyAvg = ctx.expense / effDays;
          const totalBudgetLim = ((state.data && state.data.budgets && state.data.budgets.items) || []).reduce((s, it) => s + (Number(it.monthly_limit) || 0), 0);
          const safeDailyHtml = (totalBudgetLim > 0 && c.remaining_days > 0)
            ? `<span>เหลือใช้ได้: <strong class="num-display sensitive-val text-emerald-300">${formatBaht(Math.max(0, (totalBudgetLim - ctx.expense) / c.remaining_days))}/วัน</strong></span>`
            : '';
          pulseEl.classList.remove('hidden');
          pulseEl.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-semibold text-white">${escapeHtml(c.short_title)}</span>
              <span class="text-slate-300">${escapeHtml(c.short_range)}</span>
              <span class="rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${srcInfo.cls}">${escapeHtml(srcInfo.text)}</span>
            </div>
            <div class="flex flex-wrap items-center gap-3 text-[11.5px] text-slate-300">
              <span>วันที่ <strong class="num-display text-white">${c.day_of_cycle}/${c.days_in_cycle}</strong>${c.is_current ? ` • อีก <strong class="num-display text-amber-300">${c.remaining_days} วัน</strong> เงินเดือนออก (${formatThaiDayMonth(c.next_payday)})` : (c.is_past ? ' • ปิดรอบแล้ว' : ' • รอบล่วงหน้า')}</span>
              <span>เฉลี่ย <strong class="num-display sensitive-val text-sky-300">${formatBaht(dailyAvg)}/วัน</strong></span>
              ${safeDailyHtml}
            </div>
          </div>
          <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
            <div class="h-full rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-sky-400 transition-all" style="width:${c.progress_pct}%"></div>
          </div>`;
        } else {
          pulseEl.classList.add('hidden');
        }
      }

      const fBankEl = document.getElementById('fBankBalance');
      fBankEl.textContent = formatBahtExact(ctx.bankBalance);
      fBankEl.className = 'num-display sensitive-val mt-0.5 text-2xl font-bold tracking-tight ' + (ctx.bankBalance >= 0 ? 'text-white' : 'text-rose-400');
      document.getElementById('fIncome').textContent = formatBahtExact(ctx.income);
      document.getElementById('fIncomeSub').textContent = ctx.incomeItems.length + ' รายการ';
      document.getElementById('fExpense').textContent = formatBahtExact(ctx.expense);
      document.getElementById('fExpenseSub').textContent = ctx.expenseItems.length + ' รายการ';
      const fNetEl = document.getElementById('fNet');
      fNetEl.textContent = `${ctx.net >= 0 ? '+' : ''}${formatBahtExact(ctx.net)}`;
      fNetEl.className = 'num-display sensitive-val mt-1.5 text-xl font-bold sm:text-2xl ' + (ctx.net >= 0 ? 'accent-text' : 'text-rose-400');
      document.getElementById('fNetSub').textContent = state.financeMonth === 'all' ? 'รวมทุกรอบเงินเดือน' : ctx.monthLabel;
      document.getElementById('fTopCat').textContent = ctx.topCatStat ? ctx.topCatStat.category : '-';
      document.getElementById('fTopCatSub').textContent = ctx.topCatStat ? `${ctx.topCatStat.count} รายการ • ${formatBahtExact(ctx.topCatStat.amount)}` : 'ยังไม่มีรายจ่าย';

      renderBudgetsWidgets(ctx.txs);
      renderFinanceCatStats(ctx.catStats, ctx.expense, ctx.monthLabel);
      renderPaymentBreakdown(ctx.txs);

      const catSelect = document.getElementById('catFilter');
      const allCats = Array.from(new Set(ctx.txs.map((t) => t.category || 'อื่นๆ')));
      const prevCat = state.categoryFilter;
      catSelect.innerHTML = '<option value="all">ทุกหมวดหมู่</option>' + allCats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
      catSelect.value = allCats.includes(prevCat) ? prevCat : 'all';
      state.categoryFilter = catSelect.value;

      renderTxTable(ctx.txs);
      state.dirtyTabs.finance = false;
      refreshIcons(document.getElementById('tab-finance'));
    }

    function renderAutobotTab() {
      renderAutobotSection(state.data.botStatus || null, state.data.botDecisions || []);
      state.dirtyTabs.autobot = false;
      refreshIcons(document.getElementById('tab-autobot'));
    }

    function renderTabIfDirty(tabName, ctxOverride) {
      if (!state.dirtyTabs[tabName]) return;
      const ctx = ctxOverride || state.renderCtx || computeRenderContext();
      state.renderCtx = ctx;
      if (tabName === 'overview') renderOverviewTab(ctx);
      else if (tabName === 'health') renderHealthTab(ctx);
      else if (tabName === 'finance') renderFinanceTab(ctx);
      else if (tabName === 'autobot') renderAutobotTab();
    }

    function renderAll() {
      updateStatusUI();
      syncPeriodSelectVisibility();
      const ctx = computeRenderContext();
      state.renderCtx = ctx;
      state.dirtyTabs = { overview: true, health: true, finance: true, autobot: true };
      renderTabIfDirty(state.activeTab, ctx);
      renderActiveTabCharts();
    }

    function switchTab(tabName, opts = {}) {
      if (!['overview', 'health', 'finance', 'autobot'].includes(tabName)) tabName = 'overview';
      state.activeTab = tabName;
      document.querySelectorAll('.tab-btn').forEach((btn) => {
        const active = btn.dataset.tab === tabName;
        btn.classList.toggle('tab-btn-active', active);
        btn.classList.toggle('bg-slate-900/90', !active);
        btn.classList.toggle('text-slate-300', !active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      document.querySelectorAll('.bottom-nav-btn').forEach((btn) => {
        const active = btn.dataset.tab === tabName;
        btn.classList.toggle('bottom-nav-active', active);
        btn.classList.toggle('text-slate-400', !active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      ['overview', 'health', 'finance', 'autobot'].forEach((t) => {
        const sec = document.getElementById('tab-' + t);
        if (sec) sec.classList.toggle('hidden', state.isInitialLoading || t !== tabName);
      });
      syncPeriodSelectVisibility();

      if (!opts.skipHistory && window.location.hash !== '#' + tabName) {
        try {
          history.pushState({ tab: tabName }, '', '#' + tabName);
        } catch (e) {}
      }

      if (!state.isInitialLoading) {
        renderTabIfDirty(tabName);
        renderActiveTabCharts();
      }
      if (tabName === 'autobot' && state.data.botStatus) updateBotHeartbeatBanner(state.data.botStatus);
      if (!opts.silentHaptic) hapticTap(8);
      if (!opts.noScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function setInitialLoading(loading) {
      const isInit = Boolean(loading);
      state.isInitialLoading = isInit;
      const skel = document.getElementById('loadingSkeleton');
      if (skel) skel.classList.toggle('hidden', !isInit);
      ['overview', 'health', 'finance', 'autobot'].forEach((t) => {
        const sec = document.getElementById('tab-' + t);
        if (sec) sec.classList.toggle('hidden', isInit || t !== state.activeTab);
      });
    }

    function showErrorBanner(msg) {
      const b = document.getElementById('errorBanner');
      const t = document.getElementById('errorBannerText');
      if (b && t) { t.textContent = msg; b.classList.remove('hidden'); b.classList.add('flex'); }
    }
    function hideErrorBanner() {
      const b = document.getElementById('errorBanner');
      if (b) { b.classList.add('hidden'); b.classList.remove('flex'); }
    }

    async function fetchLiveData(silent = false) {
      if (!state.apiUrl || !state.secret) {
        if (!silent) showToast('กรุณากรอก URL และรหัสลับในเมนูตั้งค่าก่อนครับ', { type: 'warn' });
        return;
      }
      if (state.isLoading) return;
      state.isLoading = true;
      const btn = document.getElementById('refreshBtn');
      const icon = document.getElementById('refreshIcon');
      const showInitialSkeleton = state.mode === 'demo' && !silent;
      if (btn) btn.disabled = true;
      if (icon) icon.classList.add('animate-spin');
      if (showInitialSkeleton) setInitialLoading(true);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 18000);
      try {
        const res = await fetch(state.apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ source: 'dashboard', secret: state.secret, tx_limit: 300 }),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const json = await res.json();
        if (json.status !== 'ok') throw new Error(json.error || json.status);
        state.mode = 'live';
        state.data = json;
        safeRemoveStorage('flower_force_demo');
        safeSetStorage('flower_last_live_snapshot', JSON.stringify(json));
        replayOfflineQueueLocally();
        hideErrorBanner();
        if (showInitialSkeleton) setInitialLoading(false);
        renderAll();
        if (!silent) showToast('อัปเดตข้อมูลจริงเรียบร้อย!', { type: 'success' });
      } catch (err) {
        const msg = err && err.name === 'AbortError'
          ? 'หมดเวลาเชื่อมต่อ (18 วิ)'
          : ('ดึงข้อมูลไม่สำเร็จ: ' + (err.message || 'ตรวจสอบ URL / สิทธิ์ Deploy'));
        if (state.mode === 'cached') showErrorBanner('ออฟไลน์: แสดงแคชล่าสุด (' + msg + ')');
        else showErrorBanner(msg);
        if (!silent) showToast(msg, { type: 'error' });
      } finally {
        clearTimeout(timeoutId);
        state.isLoading = false;
        if (btn) btn.disabled = false;
        if (icon) icon.classList.remove('animate-spin');
        if (state.isInitialLoading) setInitialLoading(false);
      }
    }

    /* ------------------------------------------------------------------------
       Stack-Aware Modal & Drawer Lifecycle
       ------------------------------------------------------------------------ */
    function openModal(id) {
      const m = document.getElementById(id);
      if (!m) return;
      m.classList.remove('hidden');
      m.classList.add('flex');
      state.modalStack = state.modalStack.filter((x) => x !== id);
      state.modalStack.push(id);
      refreshIcons(m);
    }

    function closeModal(id) {
      if (id === 'flowerDrawer') {
        closeFlowerDrawer();
        return;
      }
      const m = document.getElementById(id);
      if (m) {
        m.classList.add('hidden');
        m.classList.remove('flex');
      }
      state.modalStack = state.modalStack.filter((x) => x !== id);
      if (id === 'confirmModal' && confirmResolver) {
        const fn = confirmResolver;
        confirmResolver = null;
        fn(false);
      }
    }

    function closeTopOverlay() {
      if (!state.modalStack.length) return false;
      const top = state.modalStack[state.modalStack.length - 1];
      closeModal(top);
      return true;
    }

    function populateCategorySelects() {
      const opts = ALL_CATEGORIES.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
      ['eTxCategory', 'bCategory', 'rCategory'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = opts;
      });
    }

    function openEditTxModal(tx) {
      document.getElementById('eTxRow').value = tx.row_number;
      document.getElementById('eTxType').value = tx.type || 'รายจ่าย';
      document.getElementById('eTxDate').value = String(tx.date || getTodayIso()).slice(0, 10);
      document.getElementById('eTxAmount').value = Number(tx.amount || 0);
      const cSel = document.getElementById('eTxCategory');
      if (tx.category && !Array.from(cSel.options).some((o) => o.value === tx.category)) {
        const opt = document.createElement('option'); opt.value = tx.category; opt.textContent = tx.category; cSel.appendChild(opt);
      }
      cSel.value = tx.category || 'อื่นๆ';
      document.getElementById('eTxItem').value = tx.item || '';
      document.getElementById('eTxPayment').value = tx.payment || '';
      document.getElementById('eTxNote').value = tx.note || '';
      openModal('editTxModal');
    }

    function openSettings() {
      document.getElementById('inputApiUrl').value = state.apiUrl;
      document.getElementById('inputSecret').value = state.secret || '';
      const resBox = document.getElementById('connTestResult');
      if (resBox) { resBox.classList.add('hidden'); resBox.textContent = ''; }
      openModal('settingsModal');
    }

    /* ------------------------------------------------------------------------
       Persistent Slide-Over Ask Flower Concierge Drawer
       ------------------------------------------------------------------------ */
    function renderFlowerDrawerMessages() {
      const box = document.getElementById('flowerChatMessages');
      if (!box) return;
      if (!state.chatHistory.length) {
        box.innerHTML = `<div class="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-center">
          <span class="accent-icon-badge mx-auto mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl">
            <i data-lucide="sparkles" class="h-5 w-5"></i>
          </span>
          <p class="text-sm font-bold text-white">สวัสดีครับ ผม Flower Concierge</p>
          <p class="mt-1 text-xs leading-relaxed text-slate-400">พิมพ์หรือพูดสั่งงานได้ทันที เช่น บันทึกรายจ่าย นัดหมาย เช็กสุขภาพ Garmin หรือถามสถานะ Auto-Bot โดยไม่เสียโควตา LINE Push</p>
        </div>`;
        refreshIcons(box);
        return;
      }
      box.innerHTML = state.chatHistory.map((m, idx) => {
        if (m.role === 'user') {
          return `<div class="flex justify-end">
            <div class="flower-msg-user max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2.5 text-xs leading-relaxed">
              ${escapeHtml(m.text)}
            </div>
          </div>`;
        }
        if (m.thinking) {
          return `<div class="flex justify-start">
            <div class="flower-msg-ai inline-flex items-center gap-2 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs text-slate-300">
              <span>Flower กำลังคิด</span>
              <span class="thinking-dots"><span></span><span></span><span></span></span>
            </div>
          </div>`;
        }
        return `<div class="flex justify-start">
          <div class="flower-msg-ai max-w-[92%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs leading-relaxed">
            <div class="flower-md">${formatFlowerMarkdown(m.text)}</div>
            <div class="mt-2 flex items-center justify-end gap-2 border-t border-slate-800/80 pt-1.5">
              <button type="button" data-copy-chat="${idx}" class="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] text-slate-400 hover:bg-slate-800 hover:text-white">
                <i data-lucide="copy" class="h-3 w-3"></i>
                <span>คัดลอก</span>
              </button>
            </div>
          </div>
        </div>`;
      }).join('');

      box.querySelectorAll('[data-copy-chat]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const item = state.chatHistory[Number(btn.getAttribute('data-copy-chat'))];
          if (!item || !item.text) return;
          try {
            await navigator.clipboard.writeText(item.text);
            showToast('คัดลอกคำตอบเรียบร้อย 📋', { type: 'success', duration: 1800 });
          } catch (e) {
            showToast('ไม่สามารถคัดลอกได้ในเบราว์เซอร์นี้', { type: 'warn' });
          }
        });
      });

      refreshIcons(box);
      box.scrollTop = box.scrollHeight;
    }

    function renderFlowerDrawerChips() {
      const wrap = document.getElementById('flowerDrawerChips');
      if (!wrap) return;
      const chips = (state.drawerQuickChips || []).slice(0, 5);
      wrap.innerHTML = chips.map((c) => {
        const label = typeof c === 'string' ? c : (c.label || c.text || '');
        const text = typeof c === 'string' ? c : (c.text || c.command || c.label || '');
        if (!label) return '';
        return `<button type="button" data-drawer-chip="${escapeHtml(text)}" class="accent-chip rounded-full px-2.5 py-1 text-[11.5px]">${escapeHtml(label)}</button>`;
      }).join('');
      wrap.querySelectorAll('[data-drawer-chip]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sendFlowerConciergeMessage(btn.getAttribute('data-drawer-chip'), { openDrawer: true });
        });
      });
    }

    function openFlowerDrawer() {
      const drawer = document.getElementById('flowerDrawer');
      if (!drawer) return;
      drawer.classList.remove('hidden');
      requestAnimationFrame(() => drawer.classList.add('is-open'));
      state.modalStack = state.modalStack.filter((x) => x !== 'flowerDrawer');
      state.modalStack.push('flowerDrawer');
      renderFlowerDrawerMessages();
      renderFlowerDrawerChips();
      refreshIcons(drawer);
      setTimeout(() => {
        const inp = document.getElementById('flowerDrawerInput');
        if (inp) inp.focus();
      }, 150);
    }

    function closeFlowerDrawer() {
      const drawer = document.getElementById('flowerDrawer');
      if (!drawer) return;
      drawer.classList.remove('is-open');
      state.modalStack = state.modalStack.filter((x) => x !== 'flowerDrawer');
      if (state.isListening && state.speechRec) {
        try { state.speechRec.stop(); } catch (e) {}
      }
      setTimeout(() => {
        if (!drawer.classList.contains('is-open')) drawer.classList.add('hidden');
      }, 280);
    }

    async function sendFlowerConciergeMessage(rawText, opts = {}) {
      const text = String(rawText || '').trim();
      if (!text) return null;
      if (opts.openDrawer) openFlowerDrawer();

      state.chatHistory.push({ role: 'user', text });
      state.chatHistory.push({ role: 'ai', text: '', thinking: true });
      renderFlowerDrawerMessages();

      const sendBtn = document.getElementById('flowerDrawerSendBtn');
      if (sendBtn) sendBtn.disabled = true;

      const res = await sendDashboardAction('ask_flower', { text }, { timeoutMs: 45000 });

      if (sendBtn) sendBtn.disabled = false;

      // Replace thinking placeholder
      state.chatHistory = state.chatHistory.filter((m) => !m.thinking);
      const replyText = res.status === 'ok'
        ? (res.reply || 'ดำเนินการเรียบร้อยครับ')
        : ('เกิดข้อผิดพลาด: ' + (res.error || res.status));
      state.chatHistory.push({ role: 'ai', text: replyText });

      if (Array.isArray(res.quick_actions) && res.quick_actions.length) {
        state.drawerQuickChips = res.quick_actions;
        renderFlowerDrawerChips();
      }
      renderFlowerDrawerMessages();

      if (res.status === 'ok' && !res.demo) fetchLiveData(true);
      return res;
    }

    function setupVoiceInput() {
      const voiceBtn = document.getElementById('flowerVoiceBtn');
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!voiceBtn || !SpeechRec) return;
      voiceBtn.classList.remove('hidden');
      voiceBtn.classList.add('inline-flex');

      const rec = new SpeechRec();
      rec.lang = 'th-TH';
      rec.interimResults = true;
      rec.continuous = false;
      state.speechRec = rec;

      rec.onstart = () => {
        state.isListening = true;
        voiceBtn.classList.add('is-listening');
      };
      rec.onend = () => {
        state.isListening = false;
        voiceBtn.classList.remove('is-listening');
      };
      rec.onerror = () => {
        state.isListening = false;
        voiceBtn.classList.remove('is-listening');
        showToast('ไม่สามารถรับเสียงได้ กรุณาตรวจสอบสิทธิ์ไมโครโฟน', { type: 'warn' });
      };
      rec.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        const inp = document.getElementById('flowerDrawerInput');
        if (inp) inp.value = transcript;
      };

      voiceBtn.addEventListener('click', () => {
        hapticTap(12);
        if (state.isListening) {
          try { rec.stop(); } catch (e) {}
        } else {
          try { rec.start(); } catch (e) {}
        }
      });
    }

    /* ------------------------------------------------------------------------
       Global Command Palette (Cmd/Ctrl + K or /)
       ------------------------------------------------------------------------ */
    function getCommandPaletteItems() {
      const items = [
        { id: 'tab-overview', title: 'ไปที่แท็บ ภาพรวม (Overview)', hint: '1', icon: 'layout-dashboard', keywords: 'overview ภาพรวม หน้าแรก home 1', run: () => switchTab('overview') },
        { id: 'tab-health', title: 'ไปที่แท็บ สุขภาพ Garmin', hint: '2', icon: 'heart-pulse', keywords: 'health garmin สุขภาพ นอน hrv readiness 2', run: () => switchTab('health') },
        { id: 'tab-finance', title: 'ไปที่แท็บ รายรับ-รายจ่าย (Finance)', hint: '3', icon: 'wallet', keywords: 'finance การเงิน รายรับ รายจ่าย งบ บิล ttb 3', run: () => switchTab('finance') },
        { id: 'tab-autobot', title: 'ไปที่แท็บ Auto-Bot (4-Sleeve Structural)', hint: '4', icon: 'bot', keywords: 'autobot bot เทรด ทอง xau eur jpy usdjpy eurjpy gotobi tom mt5 equity 4', run: () => switchTab('autobot') },
        { id: 'ask-flower', title: 'เปิด Flower Concierge (ถาม AI)', hint: 'F', icon: 'sparkles', keywords: 'ask flower ai chat แชต ถาม ผู้ช่วย', run: () => openFlowerDrawer() },
        { id: 'open-budget', title: 'ตั้งงบประมาณรายเดือน', hint: '', icon: 'pie-chart', keywords: 'budget งบ งบประมาณ', run: () => { switchTab('finance'); openModal('budgetModal'); } },
        { id: 'open-recurring', title: 'เพิ่มบิลประจำ / Subscription', hint: '', icon: 'repeat', keywords: 'recurring bill บิลประจำ subscription', run: () => { switchTab('finance'); openModal('recurringModal'); } },
        { id: 'toggle-stealth', title: state.stealthMode ? 'ปิดโหมดส่วนตัว (แสดงตัวเลขการเงิน)' : 'เปิดโหมดส่วนตัว (ซ่อนตัวเลขการเงิน)', hint: 'P', icon: state.stealthMode ? 'eye' : 'eye-off', keywords: 'stealth privacy hide ซ่อน เงิน ส่วนตัว p', run: () => applyStealthMode(!state.stealthMode, true) },
        { id: 'refresh-data', title: 'รีเฟรชข้อมูลล่าสุด', hint: 'R', icon: 'refresh-cw', keywords: 'refresh sync รีเฟรช อัปเดต โหลด r', run: () => document.getElementById('refreshBtn').click() },
        { id: 'open-settings', title: 'ตั้งค่าเชื่อมต่อ Google Sheets', hint: '', icon: 'settings', keywords: 'settings connect ตั้งค่า เชื่อมต่อ api url secret', run: () => openSettings() },
        { id: 'export-csv', title: 'Export CSV รายรับ-รายจ่าย', hint: '', icon: 'download', keywords: 'export csv ดาวน์โหลด excel', run: () => { switchTab('finance'); document.getElementById('exportTxCsvBtn').click(); } },
        { id: 'backup-drive', title: 'สำรองข้อมูลลง Google Drive ตอนนี้', hint: '', icon: 'hard-drive', keywords: 'backup drive สำรองข้อมูล json', run: () => document.getElementById('backupDriveBtn').click() },
        { id: 'offline-queue', title: 'ตรวจสอบคิวรายการออฟไลน์', hint: '', icon: 'cloud-upload', keywords: 'offline queue คิว ออฟไลน์ ซิงก์', run: () => { renderOfflineQueueModal(); openModal('offlineQueueModal'); } },
      ];
      // Theme items
      const themeDefs = [
        { key: 'obsidian', label: 'ธีม: Obsidian Gold (ทองคำแชมเปญ)' },
        { key: 'aurora', label: 'ธีม: Cyber Aurora (ไซเบอร์ออโรร่า)' },
        { key: 'quantum', label: 'ธีม: Gold Quantum (ทองคำควอนตัม)' },
        { key: 'emerald', label: 'ธีม: Matrix Emerald (เมทริกซ์มรกต)' },
        { key: 'nebula', label: 'ธีม: Crimson Nebula (เนบิวลา)' },
      ];
      themeDefs.forEach((td) => {
        items.push({
          id: 'theme-' + td.key,
          title: td.label,
          hint: 'Theme',
          icon: 'palette',
          keywords: `theme ธีม สี ${td.key} ${td.label}`,
          run: () => { if (window.FlowerFX) window.FlowerFX.applyTheme(td.key, true); },
        });
      });
      return items;
    }

    function fuzzyScoreCommand(item, query) {
      if (!query) return 1;
      const hay = (item.title + ' ' + item.keywords).toLowerCase();
      const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
      for (let i = 0; i < tokens.length; i++) {
        if (!hay.includes(tokens[i])) return 0;
      }
      return item.title.toLowerCase().includes(tokens[0]) ? 2 : 1;
    }

    function renderCommandPaletteList(query = '') {
      const listEl = document.getElementById('cmdPaletteList');
      if (!listEl) return;
      const all = getCommandPaletteItems();
      const matched = all
        .map((it) => ({ it, sc: fuzzyScoreCommand(it, query) }))
        .filter((x) => x.sc > 0)
        .sort((a, b) => b.sc - a.sc)
        .map((x) => x.it);

      state.cmdFiltered = matched;
      if (state.cmdSelectedIdx >= matched.length) state.cmdSelectedIdx = 0;

      if (!matched.length) {
        listEl.innerHTML = `<div class="px-4 py-6 text-center text-slate-400">ไม่พบคำสั่งที่ตรงกับ "${escapeHtml(query)}"</div>`;
        return;
      }
      listEl.innerHTML = matched.map((it, idx) => `
        <button type="button" data-cmd-idx="${idx}" class="cmd-item flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left ${idx === state.cmdSelectedIdx ? 'is-selected' : ''}">
          <span class="flex min-w-0 items-center gap-2.5">
            <i data-lucide="${escapeHtml(it.icon)}" class="accent-text h-4 w-4 shrink-0"></i>
            <span class="truncate font-medium text-slate-100">${escapeHtml(it.title)}</span>
          </span>
          ${it.hint ? `<span class="shrink-0 rounded bg-slate-800/90 px-1.5 py-0.5 text-[10.5px] font-semibold text-slate-400">${escapeHtml(it.hint)}</span>` : ''}
        </button>
      `).join('');

      listEl.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = state.cmdFiltered[Number(btn.getAttribute('data-cmd-idx'))];
          closeModal('cmdPaletteModal');
          if (item && item.run) item.run();
        });
      });
      refreshIcons(listEl);
    }

    function openCommandPalette() {
      const inp = document.getElementById('cmdPaletteInput');
      if (inp) inp.value = '';
      state.cmdSelectedIdx = 0;
      renderCommandPaletteList('');
      openModal('cmdPaletteModal');
      setTimeout(() => { if (inp) inp.focus(); }, 30);
    }

    function isValidAppsScriptUrl(url) {
      try {
        const u = new URL(url);
        return u.protocol === 'https:' && u.hostname === 'script.google.com' && u.pathname.includes('/exec');
      } catch (e) { return false; }
    }

    function setupBotTimers() {
      clearInterval(state.botTickerTimer);
      state.botTickerTimer = setInterval(() => {
        if (state.activeTab === 'autobot' && state.data.botStatus && document.visibilityState === 'visible') {
          updateBotHeartbeatBanner(state.data.botStatus);
        }
      }, 15000);
      clearInterval(state.botAutoRefreshTimer);
      const toggle = document.getElementById('botAutoRefreshToggle');
      if (toggle && toggle.checked) {
        state.botAutoRefreshTimer = setInterval(() => {
          if (state.activeTab === 'autobot' && document.visibilityState === 'visible' && state.mode !== 'demo') {
            fetchLiveData(true);
          }
        }, 60000);
      }
    }

    function showSwUpdateBanner() {
      const b = document.getElementById('swUpdateBanner');
      if (b) {
        b.classList.remove('hidden');
        b.classList.add('flex');
      }
    }

    function registerServiceWorkerWithUpdatePrompt() {
      if (!('serviceWorker' in navigator)) return;
      const hadController = Boolean(navigator.serviceWorker.controller);

      navigator.serviceWorker.register('./sw.js').then((reg) => {
        if (reg.waiting) {
          state.swWaitingWorker = reg.waiting;
          showSwUpdateBanner();
        }
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              state.swWaitingWorker = nw;
              showSwUpdateBanner();
            }
          });
        });
      }).catch(() => {});

      navigator.serviceWorker.addEventListener('message', (event) => {
        const data = event && event.data;
        if (!data || data.type !== 'SW_UPDATED') return;
        const newCache = String(data.cache || '');
        if (newCache) safeSetStorage('flower_sw_cache_version', newCache);
        if (state.swWaitingWorker && state.swWaitingWorker.state === 'activated') {
          state.swWaitingWorker = null;
        }
        if (registerServiceWorkerWithUpdatePrompt._reloading || state.swUserRequestedReload) return;
        if (!hadController) return;
        if (!newCache || newCache !== APP_CACHE_VERSION) {
          showSwUpdateBanner();
        }
      });

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController) return;
        if (state.swWaitingWorker && state.swWaitingWorker.state === 'activated') {
          state.swWaitingWorker = null;
        }
        if (state.swUserRequestedReload) {
          if (registerServiceWorkerWithUpdatePrompt._reloading) return;
          registerServiceWorkerWithUpdatePrompt._reloading = true;
          window.location.reload();
          return;
        }
        showSwUpdateBanner();
      });
    }

    /* ------------------------------------------------------------------------
       URL Query / Hash Routing & PWA App Shortcuts Handler
       ------------------------------------------------------------------------ */
    function handleInitialRouteAndShortcuts() {
      const params = new URLSearchParams(window.location.search || '');
      const hashTab = String(window.location.hash || '').replace(/^#/, '').toLowerCase();
      const queryTab = String(params.get('tab') || '').toLowerCase();
      const targetTab = ['overview', 'health', 'finance', 'autobot'].includes(queryTab)
        ? queryTab
        : (['overview', 'health', 'finance', 'autobot'].includes(hashTab) ? hashTab : 'overview');

      if (targetTab !== 'overview') {
        switchTab(targetTab, { skipHistory: true, silentHaptic: true, noScroll: true });
      }

      if (params.get('ask') === '1') {
        setTimeout(() => openFlowerDrawer(), 120);
      }
    }

    /* ------------------------------------------------------------------------
       Main App Boot
       ------------------------------------------------------------------------ */
    function init() {
      populateCategorySelects();
      refreshIcons();

      state.apiUrl = safeGetStorage('flower_api_url');
      state.secret = safeGetStorage('flower_secret');
      const forceDemo = safeGetStorage('flower_force_demo') === '1';

      // Restore Stealth / Privacy Mode
      applyStealthMode(safeGetStorage(STORAGE_STEALTH) === '1', false);

      // Toast action button (Undo)
      const toastActBtn = document.getElementById('toastActionBtn');
      if (toastActBtn) {
        toastActBtn.addEventListener('click', () => {
          const cb = toastActionCallback;
          hideToast();
          if (typeof cb === 'function') cb();
        });
      }

      // Confirmation modal buttons
      document.getElementById('confirmOkBtn').addEventListener('click', () => resolveConfirmModal(true));
      document.getElementById('confirmCancelBtn').addEventListener('click', () => resolveConfirmModal(false));

      // Navigation tabs (desktop + mobile bottom nav + overview pillar jump buttons)
      document.querySelectorAll('.tab-btn, .bottom-nav-btn').forEach((btn) => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
      });
      document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
        btn.addEventListener('click', () => switchTab(btn.getAttribute('data-jump-tab')));
      });

      // Delegated clicks for empty-state CTAs ([data-trigger-click])
      document.addEventListener('click', (e) => {
        const clickTrigger = e.target.closest('[data-trigger-click]');
        if (clickTrigger) {
          const targetBtn = document.getElementById(clickTrigger.getAttribute('data-trigger-click'));
          if (targetBtn) targetBtn.click();
        }
      });

      // Header Controls: Stealth Mode, Command Palette, Floating Flower Concierge Drawer
      document.getElementById('stealthToggleBtn').addEventListener('click', () => applyStealthMode(!state.stealthMode, true));
      document.getElementById('openCmdPaletteBtn').addEventListener('click', openCommandPalette);
      document.getElementById('closeCmdPaletteBtn').addEventListener('click', () => closeModal('cmdPaletteModal'));
      document.getElementById('fabFlowerBtn').addEventListener('click', openFlowerDrawer);
      document.getElementById('closeFlowerDrawerBtn').addEventListener('click', closeFlowerDrawer);
      document.getElementById('flowerDrawerBackdrop').addEventListener('click', closeFlowerDrawer);
      document.getElementById('flowerClearChatBtn').addEventListener('click', () => {
        state.chatHistory = [];
        renderFlowerDrawerMessages();
        showToast('ล้างประวัติแชตแล้ว', { type: 'info', duration: 1600 });
      });

      document.getElementById('flowerDrawerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const inp = document.getElementById('flowerDrawerInput');
        const text = inp.value.trim();
        if (!text) return;
        inp.value = '';
        await sendFlowerConciergeMessage(text);
      });
      setupVoiceInput();

      // Command Palette live search & keyboard navigation
      const cmdInp = document.getElementById('cmdPaletteInput');
      if (cmdInp) {
        cmdInp.addEventListener('input', (e) => {
          state.cmdSelectedIdx = 0;
          renderCommandPaletteList(e.target.value);
        });
        cmdInp.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (state.cmdFiltered.length) {
              state.cmdSelectedIdx = (state.cmdSelectedIdx + 1) % state.cmdFiltered.length;
              renderCommandPaletteList(cmdInp.value);
            }
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (state.cmdFiltered.length) {
              state.cmdSelectedIdx = (state.cmdSelectedIdx - 1 + state.cmdFiltered.length) % state.cmdFiltered.length;
              renderCommandPaletteList(cmdInp.value);
            }
          } else if (e.key === 'Enter') {
            e.preventDefault();
            const item = state.cmdFiltered[state.cmdSelectedIdx];
            closeModal('cmdPaletteModal');
            if (item && item.run) item.run();
          }
        });
      }

      // Period selector
      document.getElementById('periodSelect').addEventListener('change', (e) => { state.period = e.target.value; renderAll(); });

      // Task Filter Pills
      const taskFilterEl = document.getElementById('taskFilterPills');
      if (taskFilterEl) {
        taskFilterEl.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-task-filter]');
          if (!btn) return;
          state.taskFilter = btn.getAttribute('data-task-filter') || 'all';
          renderOverviewCalendarAndTasks();
        });
      }

      // Trading Account Equity range & bar-mode switchers + Audit Log symbol filter
      const eqRangeEl = document.getElementById('eqRangeTabs');
      if (eqRangeEl) {
        eqRangeEl.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-eq-range]');
          if (!btn) return;
          state.eqRange = btn.getAttribute('data-eq-range') || '30';
          renderAccountEquitySection(state.data.botStatus || null);
          renderActiveTabCharts();
        });
      }
      const eqBarModeEl = document.getElementById('eqBarModeTabs');
      if (eqBarModeEl) {
        eqBarModeEl.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-eq-bar]');
          if (!btn) return;
          state.eqBarMode = btn.getAttribute('data-eq-bar') || 'pnl';
          renderAccountEquitySection(state.data.botStatus || null);
          renderActiveTabCharts();
        });
      }
      const decFilterEl = document.getElementById('botDecFilterBtns');
      if (decFilterEl) {
        decFilterEl.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-dec-sym]');
          if (!btn) return;
          state.botDecSymbolFilter = btn.getAttribute('data-dec-sym') || 'ALL';
          renderBotDecisionsTable(state.data.botDecisions || []);
        });
      }

      document.getElementById('refreshBtn').addEventListener('click', () => {
        hapticTap(10);
        if (state.apiUrl && state.secret && state.mode !== 'demo') fetchLiveData();
        else if (state.apiUrl && state.secret && safeGetStorage('flower_force_demo') !== '1') fetchLiveData();
        else { renderAll(); showToast('รีเฟรชโหมดตัวอย่างแล้ว', { type: 'info' }); }
      });
      document.getElementById('errorRetryBtn').addEventListener('click', () => fetchLiveData());
      document.getElementById('swReloadBtn').addEventListener('click', () => {
        state.swUserRequestedReload = true;
        if (state.swWaitingWorker && state.swWaitingWorker.state !== 'activated' && state.swWaitingWorker.state !== 'redundant') {
          state.swWaitingWorker.postMessage({ type: 'SKIP_WAITING' });
        } else {
          window.location.reload();
        }
      });

      // Inline quick task add (True Optimistic UI)
      document.getElementById('inlineTaskForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const inp = document.getElementById('inlineTaskInput');
        const title = inp.value.trim();
        if (!title) return;
        await withSubmitLock(e.currentTarget, async () => {
          inp.value = '';
          hapticTap(10);
          const res = await sendOptimisticAction('task_add', { title, priority: 'Medium', category: 'personal' });
          if (res && res.status === 'ok') {
            showToast(res.queued ? `เก็บงานเข้าคิวออฟไลน์แล้ว (${res.queueCount})` : ('เพิ่มงานเรียบร้อย ✅' + (res.demo ? ' (ตัวอย่าง)' : '')), { type: res.queued ? 'warn' : 'success' });
          } else showToast('เพิ่มงานไม่สำเร็จ: ' + ((res && (res.error || res.status)) || 'error'), { type: 'error' });
        }, 'กำลังเพิ่ม...');
      });

      // Finance controls
      document.getElementById('financeMonthSelect').addEventListener('change', (e) => {
        state.financeMonth = e.target.value; state.categoryFilter = 'all'; renderAll();
      });
      document.getElementById('hideInternalToggle').addEventListener('change', (e) => {
        state.hideInternalTransfers = Boolean(e.target.checked); renderAll();
      });
      document.getElementById('catFilter').addEventListener('change', (e) => {
        state.categoryFilter = e.target.value;
        const txsNow = getFinanceMonthTransactions(state.data.transactions || []);
        const { catStats, totalExpense } = computeCatStats(txsNow);
        renderTxTable(txsNow);
        renderFinanceCatStats(catStats, totalExpense, formatThaiMonth(state.financeMonth));
      });
      document.getElementById('txSearch').addEventListener('input', debounce((e) => {
        state.searchQuery = e.target.value;
        renderTxTable(getFinanceMonthTransactions(state.data.transactions || []));
      }, 180));
      document.getElementById('exportTxCsvBtn').addEventListener('click', () => {
        const list = state.filteredTxCache || [];
        const rows = list.map((t) => [t.date, t.type, t.category, t.item, t.amount, t.payment, t.note || '']);
        downloadCsv(`flower_transactions_cycle_${state.financeMonth || 'all'}.csv`, ['วันที่', 'ประเภท', 'หมวดหมู่', 'รายการ', 'จำนวนเงิน', 'ช่องทาง', 'หมายเหตุ'], rows);
        showToast(`Export CSV รายรับ-รายจ่ายแล้ว (${rows.length} รายการ)`, { type: 'success' });
      });

      // Payday Cycle Modal
      const openPaydayBtn = document.getElementById('openPaydayModalBtn');
      const closePaydayBtn = document.getElementById('closePaydayModalBtn');
      const paydayMonthInp = document.getElementById('pPaydayMonth');
      const paydayDateInp = document.getElementById('pPaydayDate');
      const paydayForm = document.getElementById('paydayOverrideForm');
      if (openPaydayBtn) {
        openPaydayBtn.addEventListener('click', () => {
          renderPaydayModal();
          openModal('paydayModal');
        });
      }
      if (closePaydayBtn) closePaydayBtn.addEventListener('click', () => closeModal('paydayModal'));
      if (paydayMonthInp && paydayDateInp) {
        paydayMonthInp.addEventListener('change', () => {
          const ym = paydayMonthInp.value;
          if (/^\d{4}-\d{2}$/.test(ym)) {
            paydayDateInp.value = resolvePaydayForCalMonth(ym, state.data.transactions || []).payday;
          }
        });
      }
      if (paydayForm) {
        paydayForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          const ym = (paydayMonthInp && paydayMonthInp.value || '').slice(0, 7);
          const payday = (paydayDateInp && paydayDateInp.value || '').slice(0, 10);
          const note = (document.getElementById('pPaydayNote') && document.getElementById('pPaydayNote').value || '').trim();
          if (!/^\d{4}-\d{2}$/.test(ym) || !/^\d{4}-\d{2}-\d{2}$/.test(payday) || !payday.startsWith(ym)) {
            showToast('กรุณาเลือกวันเงินเดือนออกให้ตรงกับเดือนที่เลือก', { type: 'warn' });
            return;
          }
          await withSubmitLock(paydayForm, async () => {
            hapticTap(10);
            const r = await sendOptimisticAction('payday_upsert', { month: ym, payday, note });
            if (r && r.status === 'ok') {
              const noteEl = document.getElementById('pPaydayNote');
              if (noteEl) noteEl.value = '';
              showToast(r.queued ? `เก็บการตั้งวันเงินเดือนเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : `บันทึกวันเงินเดือนออก ${formatThaiDayMonth(payday)} เรียบร้อย ✅`, { type: r.queued ? 'warn' : 'success' });
              renderPaydayModal();
            } else {
              showToast('บันทึกวันเงินเดือนไม่สำเร็จ: ' + ((r && (r.error || r.status)) || 'error'), { type: 'error' });
            }
          });
        });
      }

      // Edit Task Modal
      document.getElementById('closeEditTaskBtn').addEventListener('click', () => closeModal('editTaskModal'));
      document.getElementById('editTaskForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        await withSubmitLock(form, async () => {
          const payload = {
            task_id: document.getElementById('eTaskId').value,
            title: document.getElementById('eTaskTitle').value.trim(),
            due_date: document.getElementById('eTaskDate').value,
            due_time: document.getElementById('eTaskTime').value,
            priority: document.getElementById('eTaskPriority').value,
            category: document.getElementById('eTaskCategory').value,
            status: document.getElementById('eTaskStatus').value,
            notes: document.getElementById('eTaskNotes').value.trim(),
          };
          hapticTap(10);
          closeModal('editTaskModal');
          const r = await sendOptimisticAction('task_update', payload);
          if (r && r.status === 'ok') {
            showToast(r.queued ? `เก็บการแก้ไขงานเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : 'บันทึกการแก้ไขงานเรียบร้อย ✅', { type: r.queued ? 'warn' : 'success' });
          } else showToast('แก้ไขงานไม่สำเร็จ: ' + ((r && (r.error || r.status)) || 'error'), { type: 'error' });
        });
      });
      document.getElementById('deleteTaskModalBtn').addEventListener('click', async () => {
        const id = document.getElementById('eTaskId').value;
        if (!id) return;
        const ok = await showConfirmModal({
          title: 'ลบงานนี้?',
          message: 'งานนี้จะถูกลบออกจากรายการที่ต้องทำ',
          confirmLabel: 'ลบงาน',
          danger: true,
        });
        if (!ok) return;
        closeModal('editTaskModal');
        const r = await sendOptimisticAction('task_delete', { task_id: id });
        if (r && r.status === 'ok') {
          showToast(r.queued ? `เก็บคำสั่งลบงานเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : 'ลบงานแล้ว', { type: r.queued ? 'warn' : 'info' });
        } else showToast('ลบไม่สำเร็จ', { type: 'error' });
      });

      // Edit Tx modal
      document.getElementById('closeEditTxBtn').addEventListener('click', () => closeModal('editTxModal'));
      document.getElementById('editTxForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        await withSubmitLock(form, async () => {
          const payload = {
            row_number: Number(document.getElementById('eTxRow').value),
            type: document.getElementById('eTxType').value,
            date: document.getElementById('eTxDate').value,
            amount: Number(document.getElementById('eTxAmount').value),
            category: document.getElementById('eTxCategory').value,
            item: document.getElementById('eTxItem').value.trim(),
            payment: document.getElementById('eTxPayment').value.trim(),
            note: document.getElementById('eTxNote').value.trim(),
          };
          const r = await sendDashboardAction('tx_update', payload);
          if (r.status === 'ok') {
            closeModal('editTxModal');
            showToast(r.queued ? `เก็บการแก้ไขเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : 'แก้ไขรายการเรียบร้อย ✅', { type: r.queued ? 'warn' : 'success' });
            if (!r.demo && !r.queued) fetchLiveData(true); else renderAll();
          } else showToast('แก้ไขไม่สำเร็จ: ' + (r.error || r.status), { type: 'error' });
        });
      });
      document.getElementById('deleteTxBtn').addEventListener('click', async (e) => {
        const row = Number(document.getElementById('eTxRow').value);
        if (!row) return;
        const ok = await showConfirmModal({
          title: 'ลบรายการนี้ถาวร?',
          message: 'รายการรายรับ-รายจ่ายนี้จะถูกลบออกจาก Google Sheets',
          confirmLabel: 'ลบรายการ',
          danger: true,
        });
        if (!ok) return;
        await withSubmitLock(e.currentTarget, async () => {
          const r = await sendDashboardAction('tx_delete', { row_number: row });
          if (r.status === 'ok') {
            closeModal('editTxModal');
            showToast(r.queued ? `เก็บคำสั่งลบเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : 'ลบรายการแล้ว', { type: r.queued ? 'warn' : 'info' });
            if (!r.demo && !r.queued) fetchLiveData(true); else renderAll();
          } else showToast('ลบไม่สำเร็จ: ' + (r.error || r.status), { type: 'error' });
        }, 'กำลังลบ...');
      });

      // Budget modal
      document.getElementById('openBudgetModalBtn').addEventListener('click', () => openModal('budgetModal'));
      document.getElementById('closeBudgetBtn').addEventListener('click', () => closeModal('budgetModal'));
      document.getElementById('budgetForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        await withSubmitLock(form, async () => {
          const r = await sendDashboardAction('budget_upsert', {
            category: document.getElementById('bCategory').value,
            monthly_limit: Number(document.getElementById('bLimit').value),
          });
          if (r.status === 'ok') {
            closeModal('budgetModal');
            showToast(r.queued ? `เก็บเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : 'บันทึกงบประมาณแล้ว ✅', { type: r.queued ? 'warn' : 'success' });
            if (!r.demo && !r.queued) fetchLiveData(true); else renderAll();
          } else showToast('บันทึกไม่สำเร็จ: ' + (r.error || r.status), { type: 'error' });
        });
      });

      // Recurring Bill modal
      document.getElementById('openRecurringModalBtn').addEventListener('click', () => openModal('recurringModal'));
      document.getElementById('closeRecurringBtn').addEventListener('click', () => closeModal('recurringModal'));
      document.getElementById('recurringForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const recForm = e.currentTarget;
        await withSubmitLock(recForm, async () => {
          const r = await sendDashboardAction('recurring_upsert', {
            name: document.getElementById('rName').value.trim(),
            amount: Number(document.getElementById('rAmount').value),
            due_day: Number(document.getElementById('rDueDay').value),
            category: document.getElementById('rCategory').value,
            payment_method: document.getElementById('rPayment').value.trim() || 'โอนเงิน',
          });
          if (r.status === 'ok') {
            closeModal('recurringModal');
            recForm.reset();
            showToast(r.queued ? `เก็บเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : 'บันทึกบิลประจำแล้ว ✅', { type: r.queued ? 'warn' : 'success' });
            if (!r.demo && !r.queued) fetchLiveData(true); else renderAll();
          } else showToast('บันทึกไม่สำเร็จ: ' + (r.error || r.status), { type: 'error' });
        });
      });

      // Offline Queue Inspector Modal
      document.getElementById('offlineQueueBtn').addEventListener('click', () => {
        renderOfflineQueueModal();
        openModal('offlineQueueModal');
      });
      document.getElementById('closeOfflineQueueBtn').addEventListener('click', () => closeModal('offlineQueueModal'));
      document.getElementById('offlineQueueSyncAllBtn').addEventListener('click', async () => {
        closeModal('offlineQueueModal');
        await flushOfflineQueue(false);
      });
      document.getElementById('offlineQueueClearAllBtn').addEventListener('click', async () => {
        if (!window.FlowerOfflineQueue || !window.FlowerOfflineQueue.getCount()) return;
        const ok = await showConfirmModal({
          title: 'ล้างคิวออฟไลน์ทั้งหมด?',
          message: 'รายการที่รอซิงก์ทั้งหมดในเครื่องนี้จะถูกลบออกและไม่ส่งขึ้นเซิร์ฟเวอร์',
          confirmLabel: 'ล้างทั้งหมด',
          danger: true,
        });
        if (!ok) return;
        window.FlowerOfflineQueue.clear();
        updateOfflineQueueUI();
        renderOfflineQueueModal();
        showToast('ล้างคิวออฟไลน์เรียบร้อย', { type: 'info' });
      });
      window.addEventListener('online', () => flushOfflineQueue(false));

      // Manual Drive Backup button
      document.getElementById('backupDriveBtn').addEventListener('click', async () => {
        const bkBtn = document.getElementById('backupDriveBtn');
        bkBtn.disabled = true;
        bkBtn.textContent = 'กำลังสำรอง...';
        const r = await sendDashboardAction('backup_now', {});
        bkBtn.disabled = false;
        bkBtn.textContent = 'สำรองข้อมูลตอนนี้';
        if (r.status === 'ok') {
          showToast(`สำรองข้อมูลลง Drive แล้ว (${r.file_name || 'JSON'}) ✅`, { type: 'success' });
          if (!r.demo) fetchLiveData(true);
        } else showToast('สำรองข้อมูลไม่สำเร็จ: ' + (r.error || r.status), { type: 'error' });
      });

      // Auto-Bot controls (using Glassmorphic Confirm Modal!)
      document.getElementById('botAutoRefreshToggle').addEventListener('change', setupBotTimers);
      document.querySelectorAll('[data-bot-cmd]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const action = btn.getAttribute('data-bot-cmd');
          const ok = await showConfirmModal({
            title: `ยืนยันส่งคำสั่ง "${action}"?`,
            message: `ส่งคำสั่งควบคุมระยะไกล "${action}" ไปยัง Multi-Pair Auto-Bot (จะมีผลในรอบถัดไป)`,
            confirmLabel: `ส่งคำสั่ง ${action}`,
            danger: action === 'CLOSE_ALL',
          });
          if (!ok) return;
          await withSubmitLock(btn, async () => {
            const r = await sendDashboardAction('bot_command', { action, confirm: true });
            if (r.status === 'ok') {
              showToast(`ส่งคำสั่ง ${action} แล้ว (บอทจะรับในรอบถัดไป)`, { type: 'success' });
              if (!r.demo) fetchLiveData(true); else renderAll();
            } else showToast(r.message || r.error || r.status, { type: 'error' });
          }, 'กำลังส่ง...');
        });
      });

      // Settings modal
      document.getElementById('openSettingsBtn').addEventListener('click', openSettings);
      document.getElementById('closeSettingsBtn').addEventListener('click', () => closeModal('settingsModal'));
      document.getElementById('testConnBtn').addEventListener('click', async () => {
        const url = document.getElementById('inputApiUrl').value.trim();
        const sec = document.getElementById('inputSecret').value.trim();
        const box = document.getElementById('connTestResult');
        box.classList.remove('hidden');
        if (!isValidAppsScriptUrl(url)) {
          box.className = 'rounded-xl border border-amber-500/40 bg-amber-950/50 px-3 py-2 text-xs text-amber-200';
          box.textContent = 'URL ต้องขึ้นต้นด้วย https://script.google.com/ และลงท้ายด้วย /exec';
          return;
        }
        if (!sec) {
          box.className = 'rounded-xl border border-amber-500/40 bg-amber-950/50 px-3 py-2 text-xs text-amber-200';
          box.textContent = 'กรุณากรอกรหัสลับ (GARMIN_SYNC_SECRET)';
          return;
        }
        box.className = 'rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-300';
        box.textContent = 'กำลังทดสอบการเชื่อมต่อ...';
        const r = await sendDashboardAction('ping', {}, { forceLive: true, apiUrl: url, secret: sec, timeoutMs: 12000 });
        if (r.status === 'ok') {
          box.className = 'rounded-xl border border-emerald-500/40 bg-emerald-950/50 px-3 py-2 text-xs text-emerald-200';
          box.textContent = `✅ เชื่อมต่อสำเร็จ! (${r._latencyMs || 0} ms) • Sheets: ${r.sheetsConnected !== false ? 'พร้อม' : '-'}`;
        } else {
          box.className = 'rounded-xl border border-rose-500/40 bg-rose-950/50 px-3 py-2 text-xs text-rose-200';
          box.textContent = `❌ เชื่อมต่อไม่สำเร็จ: ${r.error || r.status}`;
        }
      });
      document.getElementById('useDemoBtn').addEventListener('click', () => {
        safeSetStorage('flower_force_demo', '1');
        state.mode = 'demo';
        state.data = cloneJson(DEMO_DATA);
        hideErrorBanner();
        closeModal('settingsModal');
        renderAll();
        showToast('สลับเป็นโหมดตัวอย่างแล้ว (รีโหลดก็จะยังอยู่โหมดนี้)', { type: 'info' });
      });
      document.getElementById('saveConnectBtn').addEventListener('click', () => {
        const url = document.getElementById('inputApiUrl').value.trim();
        const sec = document.getElementById('inputSecret').value.trim();
        if (!isValidAppsScriptUrl(url)) {
          showToast('URL ไม่ถูกต้อง ต้องเป็น https://script.google.com/.../exec', { type: 'warn' });
          return;
        }
        if (!sec) { showToast('กรุณากรอกรหัสลับ', { type: 'warn' }); return; }
        state.apiUrl = url;
        state.secret = sec;
        safeSetStorage('flower_api_url', url);
        safeSetStorage('flower_secret', sec);
        safeRemoveStorage('flower_force_demo');
        closeModal('settingsModal');
        fetchLiveData();
      });
      document.getElementById('logoutClearBtn').addEventListener('click', async () => {
        const ok = await showConfirmModal({
          title: 'ออกจากระบบและล้างข้อมูล?',
          message: 'ลบ URL, รหัสลับ, แคช และคิวออฟไลน์ทั้งหมดออกจากเบราว์เซอร์เครื่องนี้',
          confirmLabel: 'ล้างข้อมูลทั้งหมด',
          danger: true,
        });
        if (!ok) return;
        ['flower_api_url', 'flower_secret', 'flower_last_live_snapshot', 'flower_force_demo'].forEach(safeRemoveStorage);
        if (window.FlowerOfflineQueue) window.FlowerOfflineQueue.clear();
        updateOfflineQueueUI();
        state.apiUrl = ''; state.secret = ''; state.mode = 'demo'; state.data = cloneJson(DEMO_DATA);
        hideErrorBanner();
        closeModal('settingsModal');
        renderAll();
        showToast('ล้างข้อมูลและออกจากระบบเรียบร้อยแล้ว', { type: 'success' });
      });

      // Backdrop click close for all modals
      ['editTxModal', 'editTaskModal', 'budgetModal', 'recurringModal', 'settingsModal', 'confirmModal', 'offlineQueueModal', 'cmdPaletteModal'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', (e) => { if (e.target.id === id) closeModal(id); });
      });

      // Global Keyboard Shortcuts & Command Palette
      document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          const modal = document.getElementById('cmdPaletteModal');
          if (modal && !modal.classList.contains('hidden')) closeModal('cmdPaletteModal');
          else openCommandPalette();
          return;
        }
        if (e.key === 'Escape') {
          if (closeTopOverlay()) e.preventDefault();
          return;
        }
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable);
        if (isTyping || e.metaKey || e.ctrlKey || e.altKey || state.modalStack.length > 0) return;

        if (e.key === '/') {
          e.preventDefault();
          openCommandPalette();
        } else if (e.key === '1') {
          switchTab('overview');
        } else if (e.key === '2') {
          switchTab('health');
        } else if (e.key === '3') {
          switchTab('finance');
        } else if (e.key === '4') {
          switchTab('autobot');
        } else if (e.key.toLowerCase() === 'f') {
          e.preventDefault();
          openFlowerDrawer();
        } else if (e.key.toLowerCase() === 'p') {
          e.preventDefault();
          applyStealthMode(!state.stealthMode, true);
        } else if (e.key.toLowerCase() === 'r') {
          e.preventDefault();
          document.getElementById('refreshBtn').click();
        }
      });

      // Refresh charts, sparklines & readiness gauge smoothly on Theme Change
      window.addEventListener('flower:themechange', () => {
        renderActiveTabCharts();
        if (state.activeTab === 'overview' && state.renderCtx) {
          renderOverviewSparklines(state.renderCtx.logs, state.renderCtx.allTxs, state.data && state.data.botStatus);
        } else if (state.activeTab === 'health' && state.renderCtx) {
          state.dirtyTabs.health = true;
          renderTabIfDirty('health', state.renderCtx);
        }
      });

      // Responsive chart layout update (moves financeCatChart legend to bottom on narrow screens)
      window.addEventListener('resize', debounce(() => {
        if (state.activeTab === 'finance') renderActiveTabCharts();
      }, 220), { passive: true });

      // Popstate / Hash navigation: close top modal before switching tab
      window.addEventListener('popstate', () => {
        if (closeTopOverlay()) return;
        const hashTab = String(window.location.hash || '').replace(/^#/, '').toLowerCase();
        if (['overview', 'health', 'finance', 'autobot'].includes(hashTab) && hashTab !== state.activeTab) {
          switchTab(hashTab, { skipHistory: true, silentHaptic: true });
        }
      });

      registerServiceWorkerWithUpdatePrompt();
      setupBotTimers();
      updateOfflineQueueUI();

      // Restore cached snapshot if live credentials exist and user didn't force demo
      if (state.apiUrl && state.secret && !forceDemo) {
        const cachedRaw = safeGetStorage('flower_last_live_snapshot');
        if (cachedRaw) {
          try {
            const parsed = JSON.parse(cachedRaw);
            if (parsed && parsed.status === 'ok') {
              state.mode = 'cached';
              state.data = parsed;
              replayOfflineQueueLocally();
            }
          } catch (e) {}
        }
      }

      handleInitialRouteAndShortcuts();
      renderAll();
      if (state.apiUrl && state.secret && !forceDemo) {
        flushOfflineQueue(true);
        fetchLiveData();
      }
    }

    window.addEventListener('DOMContentLoaded', init);
