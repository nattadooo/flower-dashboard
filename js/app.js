const ALL_CATEGORIES = [
      'อาหาร', 'เดินทาง', 'ของใช้', 'ที่พัก', 'กีฬา', 'ครอบครัว',
      'ประกันรถ', 'แอป/สมัครสมาชิก', 'หนี้สิน/บัตรเครดิต', 'เทรด/ลงทุน',
      'เงินเดือน', 'คืนเงิน/หารค่าใช้จ่าย', 'อื่นๆ', 'โอนภายใน/พักเงิน'
    ];

    const CAT_COLORS = {
      'อาหาร': '#f59e0b',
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
        { task_id: 'TK001', title: 'ตรวจสลิปบัตรเครดิตเดือนนี้', due_date: '2026-12-29', due_time: '20:00', priority: 'High', category: 'finance', status: 'Open', notes: '' },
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
        total_limit: 0,
        total_spent: 2990,
        items: [],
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
        { row_number: 2, date: '2026-11-18', type: 'รายจ่าย', category: 'อาหาร', item: 'ข้าวเย็นเดือนก่อน', amount: 420, payment: 'โอนเงิน', note: '' },
        { row_number: 3, date: '2026-11-22', type: 'รายจ่าย', category: 'เดินทาง', item: 'เติมน้ำมัน', amount: 800, payment: 'บัตรเครดิต', note: '' },
        { row_number: 4, date: '2026-12-13', type: 'รายจ่าย', category: 'อาหาร', item: 'ข้าวกลางวัน + กาแฟ', amount: 185, payment: 'โอนเงิน', note: '' },
        { row_number: 5, date: '2026-12-14', type: 'รายจ่าย', category: 'อื่นๆ', item: 'ค่าสนามกอล์ฟ', amount: 1200, payment: 'บัตรเครดิต', note: '' },
        { row_number: 6, date: '2026-12-15', type: 'รายรับ', category: 'เงินเดือน', item: 'เงินเดือน / ค่าตอบแทน', amount: 35000, payment: 'โอนเงิน', note: '' },
        { row_number: 7, date: '2026-12-16', type: 'รายจ่าย', category: 'อาหาร', item: 'มื้อเย็นหลังเล่นบอล', amount: 320, payment: 'พร้อมเพย์', note: '' },
        { row_number: 8, date: '2026-12-17', type: 'รายจ่าย', category: 'ของใช้', item: 'ของใช้เข้าบ้าน', amount: 640, payment: 'บัตรเครดิต', note: '' },
        { row_number: 9, date: '2026-12-18', type: 'รายจ่าย', category: 'อาหาร', item: 'กาแฟและขนม', amount: 145, payment: 'โอนเงิน', note: '' },
        { row_number: 10, date: '2026-12-19', type: 'รายจ่าย', category: 'เดินทาง', item: 'เติมน้ำมัน', amount: 500, payment: 'บัตรเครดิต', note: '' },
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
        { row_number: 11, date: '2026-12-28', pair: 'EURUSD', side: 'Sell', lot: 0.04, pnl_usd: 0.075, outcome: 'Win', setup: '[AutoBot] eur_auto | score=80 | Cent (USC)', notes: 'TradeID: #182345210', is_cent: true, currency: 'USC' },
      ],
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
        updated_at: '2026-12-28 16:58:00',
        state: 'ENTRY_OPEN',
        mode: 'REAL_LIVE',
        account_type: 'REAL',
        currency: 'USC',
        balance: 1024.50,
        equity: 1031.80,
        floating_pnl: 7.30,
        daily_pnl: 14.80,
        daily_pnl_pct: 1.44,
        max_daily_loss_pct: 8.0,
        open_positions_count: 2,
        max_open_positions: 6,
        symbol: 'XAUUSDc',
        price: 3636.98,
        spread_usd: 0.20,
        strategy_name: 'micro_bos_continuation',
        regime: 'Trending',
        h4_trend: 'Bullish',
        h1_trend: 'Bullish',
        m15_signal: 'WAIT',
        confluence_score: 72,
        news_status: 'CLEAR',
        news_risk_level: 'NORMAL',
        macro_bias: 'Gold-Bullish',
        symbol_snapshots: [
          {
            symbol: 'XAUUSDc', digits: 3, price: 3636.98, spread: 0.20, spread_label: '$0.20',
            strategy: 'micro_bos_continuation', regime: 'Trending', h4_trend: 'Bullish', h1_trend: 'Bullish',
            signal: 'WAIT', score: 72, open_count: 1, max_open: 4, risk_pct: 2.0, max_hold_hours: 0,
            news_status: 'CLEAR', news_currencies: ['USD'], is_stale: false,
            reason: 'H4/H1 Bullish ชัดเจน — รอจังหวะ Micro BOS หรือ Pullback บน M15',
          },
          {
            symbol: 'EURUSDc', digits: 5, price: 1.07045, spread: 0.00008, spread_label: '0.8 pips',
            strategy: 'eur_auto', regime: 'Range', h4_trend: 'Sideway', h1_trend: 'Bullish',
            signal: 'WAIT', score: 68, open_count: 1, max_open: 2, risk_pct: 1.25, max_hold_hours: 36,
            news_status: 'CLEAR', news_currencies: ['USD', 'EUR'], is_stale: false,
            reason: 'รอ Sweep ขอบ BB (16:00–23:45) หรือ NY Overlap Breakout (19:00–21:45)',
          },
        ],
        open_positions: [
          { ticket: 182336540, symbol: 'XAUUSDc', side: 'Buy', lot: 0.01, entry: 3631.20, sl: 3622.00, tp: 3653.20, floating_pnl: 5.78, r_multiple: 0.63 },
          { ticket: 182336812, symbol: 'EURUSDc', side: 'Sell', lot: 0.04, entry: 1.07250, sl: 1.07500, tp: 1.06750, floating_pnl: 8.20, r_multiple: 0.82 },
        ],
        next_news: [
          { title: 'Core PCE Price Index m/m', currency: 'USD', impact: 'High', hhmm: '20:30', minutes_until: 125 },
          { title: 'ECB President Lagarde Speaks', currency: 'EUR', impact: 'High', hhmm: '21:15', minutes_until: 170 },
          { title: 'Unemployment Claims', currency: 'USD', impact: 'Medium', hhmm: '20:30', minutes_until: 125 },
        ],
        remote_command: 'RUNNING',
        last_message: 'H4/H1 Bullish — รอจังหวะเข้าไม้ | EURUSDc 1.07045 (WAIT 68)',
        algo_enabled: true,
      },
      botDecisions: [
        { timestamp: '2026-12-25 20:15', symbol: 'EURUSDc', price: 1.07250, strategy: 'london_ny_reversion', regime: 'Range', score: 82, news_status: 'CLEAR', action: 'OPEN_SELL', reason: 'London/NY Reversion SELL: Sweep เหนือ BB Upper + Bearish Engulf' },
        { timestamp: '2026-12-25 19:45', symbol: 'XAUUSDc', price: 3636.98, strategy: 'micro_bos_continuation', regime: 'Trending', score: 72, news_status: 'CLEAR', action: 'WAIT', reason: 'ยังไม่เกิด Micro BOS ปิดทะลุกรอบ 5 แท่ง' },
        { timestamp: '2026-12-25 18:30', symbol: 'XAUUSDc', price: 3631.20, strategy: 'trend_pullback', regime: 'Trending', score: 84, news_status: 'CLEAR', action: 'OPEN_BUY', reason: 'Trend Pullback BUY: H4 HH/HL + Bullish Engulfing' },
      ],
    };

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
      quickTxType: 'รายจ่าย',
      quickEvCat: 'work',
      quickEvPriority: 'normal',
      data: cloneJson(DEMO_DATA),
      charts: {},
      filteredTxCache: [],
      botTickerTimer: null,
      botAutoRefreshTimer: null,
      botDecSymbolFilter: 'ALL',
      eqRange: '30',
      eqBarMode: 'pnl',
      swWaitingWorker: null,
      isLoading: false,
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

    function escapeHtml(val) {
      return String(val ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function showToast(msg, durationMs = 3000) {
      const el = document.getElementById('toast');
      if (!el) return;
      el.textContent = msg;
      el.classList.remove('opacity-0');
      el.classList.add('opacity-100');
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => {
        el.classList.remove('opacity-100');
        el.classList.add('opacity-0');
      }, durationMs);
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
        return `<span class="font-semibold ${cls}">${sign}${Math.abs(usc).toFixed(1)} USC</span>` +
               `<span class="block text-[10px] text-slate-400">(${formatUsd(usdVal)})</span>`;
      }
      return `<span class="font-semibold ${cls}">${formatUsd(usdVal)}</span>`;
    }
    function formatPairPrice(pair, val) {
      if (val === null || val === undefined || val === '' || isNaN(Number(val))) return '-';
      const up = String(pair || '').toUpperCase();
      const dec = (up.includes('XAU') || up.includes('GOLD')) ? 2 : (up.includes('JPY') ? 3 : 5);
      return Number(val).toFixed(dec);
    }

    // Timezone-safe date parser: handles ISO (Z / +07:00), "YYYY-MM-DD HH:mm:ss" (TH), and "YYYY-MM-DD"
    function parseIsoOrThDate(raw) {
      if (!raw) return null;
      if (raw instanceof Date) return isNaN(raw.getTime()) ? null : raw;
      const s = String(raw).trim();
      if (!s) return null;
      // Already contains timezone offset or Z
      if (/(Z|[+-]\d{2}:?\d{2})$/i.test(s)) {
        const dt = new Date(s.replace(' ', 'T'));
        return isNaN(dt.getTime()) ? null : dt;
      }
      // "YYYY-MM-DD HH:mm[:ss]" -> assume Bangkok +07:00
      if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?$/.test(s)) {
        const dt = new Date(s.replace(' ', 'T') + '+07:00');
        return isNaN(dt.getTime()) ? null : dt;
      }
      // Date-only "YYYY-MM-DD" -> Bangkok midnight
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

    function shortDate(iso) {
      if (!iso) return '-';
      const s = String(iso).slice(0, 10);
      const parts = s.split('-');
      return parts.length === 3 ? parts[2] + '/' + parts[1] : iso;
    }

    function getTodayIso() {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const d = String(now.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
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
    function getCurrentYearMonth() {
      const now = new Date();
      return now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
    }
    function getPrevYearMonth(ym) {
      if (!ym || ym === 'all' || !/^\d{4}-\d{2}$/.test(ym)) return null;
      const [y, m] = ym.split('-').map(Number);
      const dt = new Date(y, m - 2, 1);
      return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0');
    }
    function formatThaiMonth(ym) {
      if (!ym || ym === 'all') return 'ทุกเดือน (ทั้งหมด)';
      const parts = String(ym).split('-');
      if (parts.length !== 2) return ym;
      return (THAI_SHORT_MONTHS[Number(parts[1]) - 1] || parts[1]) + ' ' + (Number(parts[0]) + 543);
    }

    function getSharedAnchorDate() {
      if (state.mode === 'live') {
        const now = new Date();
        return new Date(now.getFullYear(), now.getMonth(), now.getDate());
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
      }
    }

    function refreshIcons() {
      if (window.lucide) {
        try { lucide.createIcons(); } catch (e) {}
      }
    }

    function debounce(fn, waitMs) {
      let timer = null;
      return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), waitMs);
      };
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
        if (!silent) showToast(`ซิงก์คิวออฟไลน์สำเร็จ ${res.flushed} รายการ ✅`);
        fetchLiveData(true);
      } else if (res.offline && !silent) {
        showToast('ยังออฟไลน์อยู่ — จะซิงก์อัตโนมัติเมื่อเน็ตกลับมา');
      }
      return res;
    }

    // Canonical Contract #12 API Helper (with graceful Demo Mode & Offline Write Queue)
    async function sendDashboardAction(action, payload = {}, opts = {}) {
      const useLive = state.mode !== 'demo' && state.apiUrl && state.secret;
      if (!useLive && !opts.forceLive) {
        return simulateDemoAction(action, payload);
      }
      const canQueue = !opts.skipOfflineQueue && !opts.forceLive && window.FlowerOfflineQueue && window.FlowerOfflineQueue.isQueueable(action);
      if (canQueue && typeof navigator !== 'undefined' && navigator.onLine === false) {
        const q = window.FlowerOfflineQueue.enqueue(action, payload);
        updateOfflineQueueUI();
        return { status: 'ok', queued: true, queueCount: q.count };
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
          updateOfflineQueueUI();
          return { status: 'ok', queued: true, queueCount: q.count };
        }
        return { status: 'error', _networkError: true, error: err && err.name === 'AbortError' ? 'หมดเวลาเชื่อมต่อ' : 'ไม่สามารถเชื่อมต่อได้' };
      } finally {
        clearTimeout(timeoutId);
      }
    }

    function simulateDemoAction(action, payload) {
      const d = state.data;
      if (action === 'ping') {
        return { status: 'ok', serverTime: new Date().toISOString(), version: 'demo', sheetsConnected: true, _latencyMs: 12 };
      }
      if (action === 'tx_add') {
        const rowNum = (d.transactions || []).reduce((m, t) => Math.max(m, Number(t.row_number || 0)), 1) + 1;
        d.transactions.push({ row_number: rowNum, ...payload, amount: Number(payload.amount || 0) });
        return { status: 'ok', demo: true, row_number: rowNum };
      }
      if (action === 'tx_update') {
        const idx = (d.transactions || []).findIndex((t) => Number(t.row_number) === Number(payload.row_number));
        if (idx >= 0) d.transactions[idx] = { ...d.transactions[idx], ...payload, amount: Number(payload.amount || 0) };
        return { status: 'ok', demo: true };
      }
      if (action === 'tx_delete') {
        d.transactions = (d.transactions || []).filter((t) => Number(t.row_number) !== Number(payload.row_number));
        return { status: 'ok', demo: true };
      }
      if (action === 'task_add') {
        const id = 'TK' + Date.now().toString().slice(-4);
        d.tasks = d.tasks || [];
        d.tasks.unshift({ task_id: id, title: payload.title, due_date: payload.due_date || '', due_time: payload.due_time || '', priority: payload.priority || 'Medium', category: payload.category || 'personal', status: 'Open', notes: payload.notes || '' });
        return { status: 'ok', demo: true, task_id: id };
      }
      if (action === 'task_toggle') {
        const t = (d.tasks || []).find((x) => x.task_id === payload.task_id);
        if (t) t.status = payload.status;
        return { status: 'ok', demo: true };
      }
      if (action === 'task_delete') {
        d.tasks = (d.tasks || []).filter((x) => x.task_id !== payload.task_id);
        return { status: 'ok', demo: true };
      }
      if (action === 'event_add') {
        const id = 'ev' + Date.now().toString().slice(-4);
        d.calendarToday = d.calendarToday || [];
        const isUrg = String(payload.priority || '').toLowerCase() === 'high';
        const cleanT = String(payload.title || '').replace(/^\s*🚨\s*\[สำคัญมาก\]\s*/g, '').trim();
        d.calendarToday.push({ id, title: isUrg ? '🚨 [สำคัญมาก] ' + cleanT : cleanT, start: payload.start_time, end: payload.end_time || payload.start_time, allDay: false, category: payload.category || 'personal', color: payload.category === 'work' ? 'BLUE' : 'MAUVE', priority: isUrg ? 'high' : 'normal' });
        return { status: 'ok', demo: true, id };
      }
      if (action === 'event_delete') {
        d.calendarToday = (d.calendarToday || []).filter((e) => e.id !== payload.event_id);
        return { status: 'ok', demo: true };
      }
      if (action === 'budget_upsert') {
        d.budgets = d.budgets || { month: getCurrentYearMonth(), total_limit: 0, total_spent: 0, items: [] };
        const items = d.budgets.items || [];
        const existing = items.find((i) => i.category === payload.category);
        if (existing) existing.monthly_limit = Number(payload.monthly_limit);
        else items.push({ category: payload.category, monthly_limit: Number(payload.monthly_limit), spent: 0, pct: 0 });
        d.budgets.items = items;
        return { status: 'ok', demo: true };
      }
      if (action === 'recurring_upsert') {
        d.recurringBills = d.recurringBills || [];
        const id = payload.bill_id || ('BILL_' + Date.now().toString().slice(-4));
        const idx = d.recurringBills.findIndex((b) => b.bill_id === id || b.name === payload.name);
        const rec = { bill_id: id, name: payload.name, category: payload.category || 'อื่นๆ', amount: Number(payload.amount || 0), due_day: Number(payload.due_day || 1), payment_method: payload.payment_method || 'โอนเงิน', enabled: true };
        if (idx >= 0) d.recurringBills[idx] = { ...d.recurringBills[idx], ...rec };
        else d.recurringBills.push(rec);
        return { status: 'ok', demo: true, bill_id: id };
      }
      if (action === 'recurring_toggle') {
        const b = (d.recurringBills || []).find((x) => x.bill_id === payload.bill_id);
        if (b) b.enabled = Boolean(payload.enabled);
        return { status: 'ok', demo: true };
      }
      if (action === 'recurring_delete') {
        d.recurringBills = (d.recurringBills || []).filter((x) => x.bill_id !== payload.bill_id);
        return { status: 'ok', demo: true };
      }
      if (action === 'backup_now') {
        return { status: 'ok', demo: true, file_name: 'flower_backup_demo.json', tabs_count: 10 };
      }
      if (action === 'ask_flower') {
        return {
          status: 'ok',
          demo: true,
          reply: `รับทราบครับ (โหมดตัวอย่าง)\nคำสั่งของคุณ: "${payload.text}"\n\nเมื่อเชื่อมต่อ Google Apps Script จริง Flower จะประมวลผลด้วย Gemini และอัปเดต Sheets / Calendar / Tasks ให้ทันทีโดยไม่เสียโควตา LINE Push ครับ`,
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
        return { readiness: { score: null, grade: 'Unknown', label: 'รอซิงก์ Garmin' }, baseline28d: {}, deltas: {}, sleepDebt7d: 0, anomalyLevel: 'NONE', anomalies: [], weeklyFitness: { intensityMin: 0, whoTargetMin: 150, progressPct: 0, activeDaysCount: 0 } };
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
      if (Number(latest.hrv_ms) > 0) {
        const b = hrvBaseArr.length >= 5 ? hrvMean : 60;
        let sc = 80 + (((Number(latest.hrv_ms) - b) / b) * 100) * 1.8;
        if (latest.hrv_status === 'BALANCED') sc += 5;
        else if (latest.hrv_status === 'UNBALANCED') sc -= 10;
        else if (latest.hrv_status === 'LOW' || latest.hrv_status === 'POOR') sc -= 20;
        wSum += Math.max(15, Math.min(100, sc)) * 25; wTot += 25;
      }
      if (Number(latest.sleep_score) > 0 || Number(latest.sleep_hours) > 0) {
        let sc = Number(latest.sleep_score) > 0 ? Number(latest.sleep_score) : Math.max(20, Math.min(95, (Number(latest.sleep_hours) / 7.5) * 85));
        if (sleepDebt7d > 2) sc -= Math.min(20, (sleepDebt7d - 2) * 4);
        wSum += Math.max(15, Math.min(100, sc)) * 25; wTot += 25;
      }
      if (latest.body_battery != null && latest.body_battery !== '') {
        wSum += Math.max(0, Math.min(100, Number(latest.body_battery))) * 20; wTot += 20;
      }
      if (Number(latest.resting_hr) > 0) {
        const b = rhrBaseArr.length >= 5 ? rhrMean : 60;
        wSum += Math.max(15, Math.min(95, 92 - Math.max(0, Number(latest.resting_hr) - b) * 12)) * 15; wTot += 15;
      }
      const stVal = prev && prev.stress_avg != null ? Number(prev.stress_avg) : (latest.stress_avg != null ? Number(latest.stress_avg) : null);
      if (stVal != null && stVal >= 0) {
        wSum += (stVal < 25 ? 92 : (stVal <= 40 ? 76 : (stVal <= 55 ? 54 : 28))) * 15; wTot += 15;
      }
      const score = wTot ? Math.round(wSum / wTot) : null;
      const grade = score === null ? 'Unknown' : (score >= 80 ? 'Peak' : (score >= 65 ? 'Ready' : (score >= 50 ? 'Moderate' : 'Recovery')));
      const label = score === null ? 'รอซิงก์ Garmin' : (score >= 80 ? 'พร้อมเต็มร้อย / ลุยหนักได้' : (score >= 65 ? 'พร้อมปกติ / ซ้อมตามแผนได้' : (score >= 50 ? 'ค่อนข้างล้า / ลดความหนักลง' : 'ต้องพักฟื้น / งดหักโหม')));
      return {
        readiness: { score, grade, label },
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
      if (state.data && state.data.healthSummary && state.data.healthSummary.readiness) {
        return state.data.healthSummary;
      }
      return computeClientHealthSummary(state.data.lifeLogs || []);
    }

    function updateStatusUI() {
      const badge = document.getElementById('statusBadge');
      const upd = document.getElementById('lastUpdatedText');
      const qBadge = document.getElementById('quotaBadge');
      if (state.mode === 'live') {
        badge.className = 'inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 sm:text-xs';
        badge.innerHTML = '<span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>สด';
      } else if (state.mode === 'cached') {
        badge.className = 'inline-flex shrink-0 items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-300 sm:text-xs';
        badge.innerHTML = '<span class="h-1.5 w-1.5 rounded-full bg-sky-400"></span>แคช';
      } else {
        badge.className = 'inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300 sm:text-xs';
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
          qBadge.className = 'shrink-0 rounded-md px-1.5 py-0.5 font-semibold ' + (pct >= 0.85 ? 'bg-rose-500/20 text-rose-300' : (pct >= 0.65 ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800/90 text-sky-300'));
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

    function buildInsight(logs, txs, trades) {
      const hs = getActiveHealthSummary();
      const sleeps = logs.map((l) => Number(l.sleep_hours)).filter((n) => n > 0);
      const avgSleep = sleeps.length ? sleeps.reduce((a, b) => a + b, 0) / sleeps.length : 0;
      const tips = [];
      if (hs.anomalyLevel === 'ALERT' && hs.anomalies && hs.anomalies.length) {
        tips.push('⚠️ เตือนสุขภาพ: ' + hs.anomalies[0]);
      } else if (hs.readiness && hs.readiness.score !== null) {
        tips.push(`Readiness ${hs.readiness.score}/100 (${hs.readiness.grade})`);
      }
      if (avgSleep > 0) tips.push(`นอนเฉลี่ย ${avgSleep.toFixed(1)} ชม.`);
      const openTasks = (state.data.tasks || []).filter((t) => String(t.status || 'Open').toLowerCase() !== 'done').length;
      if (openTasks > 0) tips.push(`งานค้าง ${openTasks} งาน`);
      const bot = state.data && state.data.botStatus;
      if (bot && bot.state) {
        const dPct = Number(bot.daily_pnl_pct || 0);
        tips.push(`บอททอง ${bot.state} (${dPct >= 0 ? '+' : ''}${dPct.toFixed(2)}%)`);
      }
      return tips.length ? tips.join(' • ') : 'พร้อมใช้งานครับ — สั่งงาน Flower หรือกด + เพื่อเพิ่มข้อมูลได้ทันที';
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
      const modelChip = `<div class="glass-card flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-[11px]">
        <span class="h-2 w-2 shrink-0 rounded-full bg-sky-400"></span>
        <div class="min-w-0">
          <p class="truncate font-semibold text-slate-200">Gemini AI</p>
          <p class="truncate text-[10px] text-slate-400">${escapeHtml(sh.gemini_last_model || 'ready')}</p>
        </div>
      </div>`;
      el.innerHTML = items.map((it) => {
        const dt = parseIsoOrThDate(it.raw);
        const ageMin = dt ? Math.floor((Date.now() - dt.getTime()) / 60000) : null;
        const ok = ageMin !== null && ageMin < it.warnMin;
        const dotCls = !dt ? 'bg-slate-600' : (ok ? 'bg-emerald-400' : 'bg-amber-400');
        return `<div class="glass-card flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-[11px]">
          <span class="h-2 w-2 shrink-0 rounded-full ${dotCls}"></span>
          <div class="min-w-0">
            <p class="truncate font-semibold text-slate-200">${escapeHtml(it.label)}</p>
            <p class="truncate text-[10px] text-slate-400">${escapeHtml(dt ? formatRelativeTh(it.raw) : 'รอซิงก์')}</p>
          </div>
        </div>`;
      }).join('') + modelChip;
    }

    function renderOverviewBotAndSchedules() {
      // Auto-Bot Compact Overview Pillar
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
        if (badgeEl) { badgeEl.className = 'rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-semibold text-slate-400'; badgeEl.textContent = 'OFFLINE'; }
        if (subEl) subEl.textContent = 'ยังไม่มีข้อมูลจากบอท';
        if (balEl) balEl.textContent = '--';
        if (dailyEl) dailyEl.textContent = '--';
        if (pairsEl) pairsEl.innerHTML = '<div class="col-span-2 py-2 text-center text-slate-500">รอซิงก์ข้อมูลคู่เงิน</div>';
        if (footEl) footEl.innerHTML = `<span>ประวัติปิดไม้: ${autoTrades.length} ไม้</span>`;
      } else {
        const dt = parseIsoOrThDate(bot.updated_at);
        const ageMin = dt ? Math.floor((Date.now() - dt.getTime()) / 60000) : null;
        const isFresh = ageMin !== null && ageMin < 15;
        if (badgeEl) {
          badgeEl.className = 'rounded-full px-2.5 py-0.5 text-[11px] font-semibold ' + (isFresh ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300');
          badgeEl.textContent = isFresh ? (bot.state || 'ONLINE') : 'STALE';
        }
        if (subEl) subEl.textContent = `${bot.account_type || 'REAL'} • ${bot.mode || 'REAL_LIVE'} • ${dt ? formatRelativeTh(bot.updated_at) : '-'}`;
        const cur = bot.currency || 'USC';
        if (balEl) balEl.textContent = `${Number(bot.balance || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${cur}`;
        const dPct = Number(bot.daily_pnl_pct || 0);
        if (dailyEl) {
          dailyEl.textContent = `${dPct >= 0 ? '+' : ''}${dPct.toFixed(2)}%`;
          dailyEl.className = 'text-base font-bold sm:text-lg ' + (dPct >= 0 ? 'text-emerald-400' : 'text-rose-400');
        }
        const snaps = Array.isArray(bot.symbol_snapshots) && bot.symbol_snapshots.length
          ? bot.symbol_snapshots.slice(0, 2)
          : [{ symbol: bot.symbol || 'XAUUSDc', digits: 2, price: Number(bot.price || 0), signal: bot.m15_signal || 'WAIT', score: Number(bot.confluence_score || 0), open_count: Number(bot.open_positions_count || 0), max_open: Number(bot.max_open_positions || 4) }];
        if (pairsEl) {
          pairsEl.innerHTML = snaps.map((s) => {
            const isEur = String(s.symbol || '').toUpperCase().includes('EUR');
            const digits = Number(s.digits) || (isEur ? 5 : 2);
            const sig = String(s.signal || 'WAIT');
            const sigCls = sig === 'Buy' ? 'text-emerald-300' : (sig === 'Sell' ? 'text-rose-300' : 'text-slate-400');
            return `<div class="rounded-xl border border-slate-800/90 bg-slate-950/60 px-2.5 py-2">
              <div class="flex items-center justify-between gap-1">
                <span class="font-bold ${isEur ? 'text-sky-300' : 'text-amber-300'}">${escapeHtml(s.symbol)}</span>
                <span class="font-mono text-white">${Number(s.price || 0).toFixed(digits)}</span>
              </div>
              <div class="mt-0.5 flex items-center justify-between text-[10px] text-slate-400">
                <span class="${sigCls} font-semibold">${escapeHtml(sig)} (${Number(s.score || 0)})</span>
                <span>ถือ ${Number(s.open_count || 0)}/${Number(s.max_open || 2)}</span>
              </div>
            </div>`;
          }).join('');
        }
        if (footEl) {
          const opsCnt = Number(bot.open_positions_count || 0);
          const maxOps = Number(bot.max_open_positions || 6);
          const newsStat = String(bot.news_status || 'CLEAR');
          const newsCls = newsStat === 'BLACKOUT_ACTIVE' ? 'text-rose-300' : (newsStat === 'CLEAR' ? 'text-emerald-300' : 'text-amber-300');
          footEl.innerHTML = `
            <span>เปิดอยู่ <strong class="text-white">${opsCnt}/${maxOps}</strong> ไม้ • ปิดแล้ว <strong class="${closedPnl >= 0 ? 'text-emerald-300' : 'text-rose-300'}">${autoTrades.length} ไม้ (${closedPnl >= 0 ? '+' : ''}$${closedPnl.toFixed(2)})</strong></span>
            <span>ข่าว: <strong class="${newsCls}">${escapeHtml(newsStat)}</strong></span>`;
        }
      }

      // Active ReportSchedules Compact Footer Strip
      const schedEl = document.getElementById('ovSchedulesStrip');
      if (schedEl) {
        const activeScheds = (Array.isArray(state.data.schedules) ? state.data.schedules : []).filter((s) => s.enabled !== false);
        if (!activeScheds.length) {
          schedEl.innerHTML = '<span>⏰ ไม่มีตารางรายงานอัตโนมัติ</span>';
        } else {
          const tags = activeScheds.map((s) => {
            const tm = s.time_hhmm || s.time || '-';
            const dayTag = s.frequency === 'weekly' && s.day && s.day !== '*' ? `${s.day} ` : '';
            return `<span class="rounded bg-slate-800/90 px-2 py-0.5 text-[10px] text-slate-200">${escapeHtml(s.name)} <strong class="text-sky-300">${escapeHtml(dayTag + tm)}</strong></span>`;
          }).join('');
          schedEl.innerHTML = `<span class="font-medium text-slate-400">⏰ รายงานอัตโนมัติ:</span><div class="flex flex-wrap gap-1">${tags}</div>`;
        }
      }
    }

    function renderOverviewCalendarAndTasks() {
      const calEl = document.getElementById('ovCalendarList');
      const events = Array.isArray(state.data.calendarToday) ? state.data.calendarToday : [];
      if (calEl) {
        if (!events.length) {
          calEl.innerHTML = '<div class="py-5 text-center text-xs text-slate-500">ไม่มีนัดหมายวันนี้/พรุ่งนี้ (กด "+ เพิ่มนัด" ได้เลย)</div>';
        } else {
          calEl.innerHTML = events.map((ev) => {
            const isWork = String(ev.category || '').toLowerCase() === 'work' || ['BLUE', 'RED'].includes(String(ev.color || '').toUpperCase());
            const isUrgent = String(ev.priority || '').toLowerCase() === 'high' || /🚨|\[สำคัญมาก\]/i.test(ev.title || '');
            const cleanTitle = String(ev.title || '-').replace(/^\s*🚨\s*\[สำคัญมาก\]\s*/g, '').replace(/^\s*\[สำคัญมาก\]\s*/g, '').trim() || '-';
            const borderCls = isWork ? 'border-l-blue-500' : 'border-l-purple-500';
            const tagCls = isWork ? 'bg-blue-500/15 text-blue-300' : 'bg-purple-500/15 text-purple-300';
            const dt = parseIsoOrThDate(ev.start);
            const dateStr = dt ? shortDate(dt.toISOString()) : '';
            const timeStr = ev.allDay ? 'ทั้งวัน' : (dt ? dt.toTimeString().slice(0, 5) + ' น.' : '-');
            if (isUrgent) {
              return `<div class="cal-item-urgent my-1.5 flex items-center justify-between gap-2 ${borderCls} px-3 py-2.5">
                <div class="min-w-0">
                  <div class="flex items-center gap-2">
                    <span class="cal-urgent-beacon" aria-hidden="true"></span>
                    <p class="truncate font-bold text-amber-100">${escapeHtml(cleanTitle)}</p>
                  </div>
                  <div class="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-amber-200/80">
                    <span>${escapeHtml(dateStr)} ${escapeHtml(timeStr)}</span>
                    <span class="cal-urgent-badge rounded-full px-2 py-0.5 text-[10px] font-bold">🔥 สำคัญมาก</span>
                    <span class="rounded px-1.5 py-0.5 text-[10px] font-medium ${tagCls}">${isWork ? 'งาน' : 'ส่วนตัว'}</span>
                  </div>
                </div>
                <button type="button" data-del-ev="${escapeHtml(ev.id || '')}" title="ลบนัด" class="relative z-10 shrink-0 rounded-lg p-1.5 text-amber-200/70 hover:bg-rose-500/20 hover:text-rose-200">
                  <i data-lucide="trash-2" class="h-3.5 w-3.5"></i>
                </button>
              </div>`;
            }
            return `<div class="flex items-center justify-between gap-2 border-l-2 ${borderCls} pl-3 py-2.5 first:pt-1 last:pb-1">
              <div class="min-w-0">
                <p class="truncate font-semibold text-white">${escapeHtml(cleanTitle)}</p>
                <div class="mt-0.5 flex items-center gap-2 text-[11px] text-slate-400">
                  <span>${escapeHtml(dateStr)} ${escapeHtml(timeStr)}</span>
                  <span class="rounded px-1.5 py-0.5 text-[10px] font-medium ${tagCls}">${isWork ? 'งาน' : 'ส่วนตัว'}</span>
                </div>
              </div>
              <button type="button" data-del-ev="${escapeHtml(ev.id || '')}" title="ลบนัด" class="shrink-0 rounded-lg p-1.5 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300">
                <i data-lucide="trash-2" class="h-3.5 w-3.5"></i>
              </button>
            </div>`;
          }).join('');
          calEl.querySelectorAll('[data-del-ev]').forEach((btn) => {
            btn.addEventListener('click', async () => {
              const id = btn.getAttribute('data-del-ev');
              if (!id || !confirm('ยืนยันลบนัดหมายนี้?')) return;
              const r = await sendDashboardAction('event_delete', { event_id: id });
              if (r.status === 'ok') {
                showToast('ลบนัดหมายเรียบร้อย' + (r.demo ? ' (ตัวอย่าง)' : ''));
                if (!r.demo) fetchLiveData();
                else renderOverviewCalendarAndTasks();
              } else showToast('ลบไม่สำเร็จ: ' + (r.error || r.status));
            });
          });
        }
      }

      const taskEl = document.getElementById('ovTasksList');
      const taskCnt = document.getElementById('ovTasksCount');
      const tasks = Array.isArray(state.data.tasks) ? state.data.tasks : [];
      const openCount = tasks.filter((t) => String(t.status || 'Open').toLowerCase() !== 'done').length;
      if (taskCnt) taskCnt.textContent = String(openCount);
      if (taskEl) {
        if (!tasks.length) {
          taskEl.innerHTML = '<div class="py-5 text-center text-xs text-slate-500">ไม่มีงานค้าง 🎉</div>';
        } else {
          taskEl.innerHTML = tasks.slice(0, 15).map((t) => {
            const done = String(t.status || 'Open').toLowerCase() === 'done';
            const pri = String(t.priority || 'Medium');
            const priCls = pri === 'High' ? 'bg-rose-500/15 text-rose-300' : (pri === 'Low' ? 'bg-slate-700 text-slate-300' : 'bg-amber-500/15 text-amber-300');
            return `<div class="flex items-start justify-between gap-2 py-2.5 first:pt-1 last:pb-1">
              <label class="flex min-w-0 flex-1 cursor-pointer items-start gap-2.5">
                <input type="checkbox" ${done ? 'checked' : ''} data-toggle-task="${escapeHtml(t.task_id || '')}" class="mt-0.5 h-4 w-4 shrink-0 rounded accent-emerald-500" />
                <div class="min-w-0">
                  <p class="text-xs font-medium ${done ? 'line-through text-slate-500' : 'text-white'} sm:text-sm">${escapeHtml(t.title || '-')}</p>
                  <div class="mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400">
                    ${t.due_date ? `<span>${escapeHtml(shortDate(t.due_date))}${t.due_time ? ' ' + escapeHtml(t.due_time) : ''}</span>` : ''}
                    <span class="rounded px-1.5 py-0.5 font-semibold ${priCls}">${escapeHtml(pri)}</span>
                  </div>
                </div>
              </label>
              <button type="button" data-del-task="${escapeHtml(t.task_id || '')}" title="ลบงาน" class="shrink-0 rounded-lg p-1 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300">
                <i data-lucide="x" class="h-3.5 w-3.5"></i>
              </button>
            </div>`;
          }).join('');
          taskEl.querySelectorAll('[data-toggle-task]').forEach((cb) => {
            cb.addEventListener('change', async () => {
              const id = cb.getAttribute('data-toggle-task');
              const status = cb.checked ? 'Done' : 'Open';
              const r = await sendDashboardAction('task_toggle', { task_id: id, status });
              if (r.status === 'ok') {
                showToast(cb.checked ? 'ปิดงานแล้ว ✅' : 'เปิดงานกลับแล้ว');
                if (state.mode !== 'demo') fetchLiveData();
                else renderOverviewCalendarAndTasks();
              } else { cb.checked = !cb.checked; showToast('อัปเดตไม่สำเร็จ: ' + (r.error || r.status)); }
            });
          });
          taskEl.querySelectorAll('[data-del-task]').forEach((btn) => {
            btn.addEventListener('click', async () => {
              const id = btn.getAttribute('data-del-task');
              const r = await sendDashboardAction('task_delete', { task_id: id });
              if (r.status === 'ok') {
                showToast('ลบงานแล้ว');
                if (state.mode !== 'demo') fetchLiveData();
                else renderOverviewCalendarAndTasks();
              } else showToast('ลบไม่สำเร็จ');
            });
          });
        }
      }
      refreshIcons();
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
        const spent = spentMap[it.category] != null ? spentMap[it.category] : Number(it.spent || 0);
        const pct = limit > 0 ? (spent / limit) * 100 : 0;
        return { category: it.category, monthly_limit: limit, spent, pct };
      }).sort((a, c) => c.pct - a.pct);
      const totalLimit = items.reduce((s, i) => s + i.monthly_limit, 0) || Number(b.total_limit || 0);
      const totalSpent = Object.values(spentMap).reduce((s, v) => s + v, 0);
      const now = new Date();
      const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      const dayOfMonth = Math.max(1, now.getDate());
      const projected = (totalSpent / dayOfMonth) * daysInMonth;
      return { items, totalLimit, totalSpent, projected };
    }

    function renderBudgetsWidgets(monthTxs) {
      const view = computeMonthBudgetView(monthTxs);
      const ovBox = document.getElementById('ovBudgetsBox');
      const finBox = document.getElementById('fBudgetsList');
      const burnSub = document.getElementById('fBudgetBurnSub');
      if (burnSub) {
        const fc = state.data && state.data.financeForecast;
        const paceNote = fc && fc.month_progress_pct != null ? ` • ผ่านเดือน ${fc.month_progress_pct}% (${formatBaht(fc.daily_avg_spend)}/วัน)` : '';
        burnSub.textContent = `ใช้ไปแล้ว ${formatBahtExact(view.totalSpent)} • คาดการณ์สิ้นเดือน ~${formatBaht(view.projected)}` +
          (view.totalLimit > 0 ? ` (งบรวม ${formatBaht(view.totalLimit)})` : '') + paceNote;
      }
      const serverBudgetMap = {};
      ((state.data && state.data.budgets && state.data.budgets.items) || []).forEach((b) => {
        serverBudgetMap[b.category] = b;
      });
      const makeHtml = (list) => {
        if (!list.length) return '<div class="py-3 text-center text-xs text-slate-500">ยังไม่ได้ตั้งงบประมาณหมวดหมู่ (กด "+ ตั้งงบหมวด" ในแท็บการเงิน)</div>';
        return list.map((it) => {
          const sb = serverBudgetMap[it.category];
          const isOverPace = sb && sb.pace_status === 'OVER_PACE';
          const barW = Math.min(100, Math.round(it.pct));
          const cls = it.pct >= 100 ? 'bg-rose-500' : ((isOverPace || it.pct >= 80) ? 'bg-amber-400' : 'bg-emerald-400');
          const txtCls = it.pct >= 100 ? 'text-rose-300' : ((isOverPace || it.pct >= 80) ? 'text-amber-300' : 'text-slate-300');
          const paceTag = isOverPace ? '<span class="ml-1.5 rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">⚡เร็วกว่าเวลา</span>' : '';
          return `<div>
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-semibold text-white">${escapeHtml(it.category)}${paceTag}</span>
              <span class="${txtCls}">${formatBaht(it.spent)} / ${formatBaht(it.monthly_limit)} (${it.pct.toFixed(0)}%)</span>
            </div>
            <div class="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-800">
              <div class="h-full rounded-full ${cls} transition-all" style="width:${barW}%"></div>
            </div>
          </div>`;
        }).join('');
      };
      if (ovBox) {
        if (view.items.length) {
          ovBox.innerHTML = '<div class="space-y-2">' + makeHtml(view.items.slice(0, 2)) + '</div>';
        } else {
          const bills = (Array.isArray(state.data.recurringBills) ? state.data.recurringBills : []).filter((b) => b.enabled !== false);
          const billSum = bills.reduce((s, b) => s + (Number(b.amount) || 0), 0);
          const fc = state.data && state.data.financeForecast;
          const upCnt = fc && Array.isArray(fc.upcoming_bills_7d) ? fc.upcoming_bills_7d.length : 0;
          ovBox.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-1.5 text-slate-400">
            <span>คาดการณ์สิ้นเดือน: <strong class="text-amber-300">~${formatBaht(view.projected)}</strong></span>
            <span>บิลประจำ: <strong class="text-slate-200">${bills.length} บิล (${formatBaht(billSum)}/ด.)</strong>${upCnt ? ` • ใกล้ครบ ${upCnt}` : ''}</span>
          </div>`;
        }
      }
      if (finBox) finBox.innerHTML = makeHtml(view.items);
      renderRecurringBillsWidget();
    }

    function renderRecurringBillsWidget() {
      const box = document.getElementById('fRecurringBillsList');
      const sub = document.getElementById('fRecurringSub');
      if (!box) return;
      const bills = Array.isArray(state.data.recurringBills) ? state.data.recurringBills : [];
      const activeTotal = bills.filter((b) => b.enabled !== false).reduce((s, b) => s + (Number(b.amount) || 0), 0);
      const fc = state.data && state.data.financeForecast;
      const upcomingCnt = fc && Array.isArray(fc.upcoming_bills_7d) ? fc.upcoming_bills_7d.length : 0;
      if (sub) {
        sub.textContent = `ยอดประจำรวม: ${formatBahtExact(activeTotal)}/เดือน` + (upcomingCnt ? ` • ครบกำหนดใน 7 วัน: ${upcomingCnt} รายการ` : '');
      }
      if (!bills.length) {
        box.innerHTML = '<div class="py-4 text-center text-slate-500">ยังไม่มีบิลประจำ (กด "+ เพิ่มบิลประจำ" เพื่อวางแผนกระแสเงินสดรายเดือน)</div>';
        return;
      }
      box.innerHTML = bills.map((b) => {
        const active = b.enabled !== false;
        return `<div class="flex flex-wrap items-center justify-between gap-2 py-2.5">
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="font-semibold ${active ? 'text-white' : 'text-slate-500 line-through'}">${escapeHtml(b.name)}</span>
              <span class="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">${escapeHtml(b.category || 'อื่นๆ')}</span>
            </div>
            <p class="mt-0.5 text-[11px] text-slate-400">ครบกำหนดทุกวันที่ ${Number(b.due_day || 1)} • ${escapeHtml(b.payment_method || 'โอนเงิน')}</p>
          </div>
          <div class="flex items-center gap-2">
            <span class="font-bold ${active ? 'text-rose-300' : 'text-slate-500'}">${formatBahtExact(b.amount)}</span>
            <button type="button" data-rec-toggle="${escapeHtml(b.bill_id)}" data-rec-next="${active ? '0' : '1'}" class="rounded-lg border border-slate-700 px-2 py-1 text-[10px] font-semibold ${active ? 'text-emerald-300' : 'text-slate-400'}">${active ? 'เปิด' : 'พัก'}</button>
            <button type="button" data-rec-del="${escapeHtml(b.bill_id)}" class="rounded-lg p-1 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300"><i data-lucide="trash-2" class="h-3.5 w-3.5"></i></button>
          </div>
        </div>`;
      }).join('');

      box.querySelectorAll('[data-rec-toggle]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const bill_id = btn.getAttribute('data-rec-toggle');
          const enabled = btn.getAttribute('data-rec-next') === '1';
          const r = await sendDashboardAction('recurring_toggle', { bill_id, enabled });
          if (r.status === 'ok') {
            showToast(r.queued ? `เก็บเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : (enabled ? 'เปิดบิลประจำแล้ว' : 'พักบิลประจำแล้ว'));
            if (!r.demo && !r.queued) fetchLiveData(true); else renderRecurringBillsWidget();
          }
        });
      });
      box.querySelectorAll('[data-rec-del]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const bill_id = btn.getAttribute('data-rec-del');
          if (!bill_id || !confirm('ยืนยันลบบิลประจำรายการนี้?')) return;
          const r = await sendDashboardAction('recurring_delete', { bill_id });
          if (r.status === 'ok') {
            showToast(r.queued ? `เก็บเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : 'ลบบิลประจำแล้ว');
            if (!r.demo && !r.queued) fetchLiveData(true); else renderRecurringBillsWidget();
          }
        });
      });
      refreshIcons();
    }

    function syncFinanceMonthOptions(allTxs) {
      const sel = document.getElementById('financeMonthSelect');
      const monthSet = new Set();
      (allTxs || []).forEach((t) => {
        const d = String((t && t.date) || '');
        if (/^\d{4}-\d{2}/.test(d)) monthSet.add(d.slice(0, 7));
      });
      const curYm = getCurrentYearMonth();
      if (state.mode !== 'demo') monthSet.add(curYm);
      const months = Array.from(monthSet).sort((a, b) => b.localeCompare(a));
      if (!state.financeMonth || (state.financeMonth !== 'all' && !months.includes(state.financeMonth))) {
        state.financeMonth = (state.mode !== 'demo' && months.includes(curYm)) ? curYm : (months[0] || 'all');
      }
      if (sel) {
        sel.innerHTML = months.map((m) => `<option value="${escapeHtml(m)}">ประจำเดือน ${escapeHtml(formatThaiMonth(m))}</option>`).join('') +
          '<option value="all">ทุกเดือน (ทั้งหมด)</option>';
        sel.value = state.financeMonth;
      }
    }

    function getFinanceMonthTransactions(allTxs) {
      const sorted = sortByDateAsc(allTxs, 'date');
      const byMonth = state.financeMonth === 'all'
        ? sorted
        : sorted.filter((t) => String((t && t.date) || '').startsWith(state.financeMonth));
      return state.hideInternalTransfers ? byMonth.filter((t) => !isInternalTx(t)) : byMonth;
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
      if (monthEl) monthEl.textContent = 'ประจำ' + (monthLabel === 'ทุกเดือน (ทั้งหมด)' ? 'ทุกเดือน' : ('เดือน ' + monthLabel)) + ' • คลิกหมวดเพื่อกรองรายการด้านล่าง';
      if (totalEl) totalEl.textContent = `${totalCount} รายการ • ${formatBahtExact(totalExpense)}`;
      if (!box) return;
      if (!catStats.length) {
        box.innerHTML = '<div class="py-5 text-center text-xs text-slate-500">ไม่มีรายจ่ายในเดือนที่เลือก</div>';
        return;
      }
      const maxAmt = catStats[0].amount || 1;
      box.innerHTML = catStats.map((c, idx) => {
        const color = CAT_COLORS[c.category] || '#94a3b8';
        const barPct = Math.max(3, Math.round((c.amount / maxAmt) * 100));
        const isActive = state.categoryFilter === c.category;
        return `<button type="button" data-cat-pick="${escapeHtml(c.category)}" class="w-full py-2.5 text-left transition hover:bg-slate-900/60 ${isActive ? 'rounded-lg bg-sky-500/10 px-2' : ''}">
          <div class="flex items-center justify-between gap-2 text-xs sm:text-sm">
            <div class="flex min-w-0 items-center gap-2">
              <span class="w-6 shrink-0 text-xs font-bold text-slate-400">#${idx + 1}</span>
              <span class="h-2.5 w-2.5 shrink-0 rounded-full" style="background:${color}"></span>
              <span class="truncate font-semibold text-white">${escapeHtml(c.category)}</span>
              <span class="shrink-0 rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">${c.count}</span>
            </div>
            <div class="shrink-0 text-right">
              <span class="font-bold text-rose-300">${formatBahtExact(c.amount)}</span>
              <span class="ml-1 text-[11px] text-slate-400">(${c.pct.toFixed(1)}%)</span>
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
        el.innerHTML = '<p class="text-slate-500">ไม่มีรายจ่ายในช่วงนี้</p>';
        return;
      }
      const total = rows.reduce((s, r) => s + r[1], 0) || 1;
      el.innerHTML = rows.map(([name, amt]) => `<div class="flex items-center justify-between rounded-xl bg-slate-900/75 px-3 py-2">
        <span class="font-medium text-slate-200">${escapeHtml(name)}</span>
        <span class="font-semibold text-sky-300">${formatBaht(amt)} <span class="text-[10px] text-slate-400">(${((amt / total) * 100).toFixed(0)}%)</span></span>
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
        tbody.innerHTML = '<tr><td colspan="6" class="px-4 py-6 text-center text-slate-500">ไม่พบรายการที่ตรงกับตัวกรอง</td></tr>';
        return;
      }
      tbody.innerHTML = filtered.map((t, idx) => {
        const isInc = t.type === 'รายรับ';
        const canEdit = t.row_number != null;
        return `<tr class="hover:bg-slate-900/50">
          <td class="whitespace-nowrap px-4 py-3 text-slate-400">${escapeHtml(t.date)}</td>
          <td class="px-3 py-3"><span class="inline-block rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-200">${escapeHtml(t.category || 'อื่นๆ')}</span></td>
          <td class="px-3 py-3 font-medium text-slate-200">${escapeHtml(t.item || '-')}${t.note ? `<div class="text-[10px] text-slate-500">${escapeHtml(t.note)}</div>` : ''}</td>
          <td class="px-3 py-3 text-slate-400">${escapeHtml(t.payment || '-')}</td>
          <td class="whitespace-nowrap px-3 py-3 text-right font-semibold ${isInc ? 'text-emerald-400' : 'text-rose-400'}">${isInc ? '+' : '-'}${formatBahtExact(t.amount)}</td>
          <td class="whitespace-nowrap px-3 py-3 text-right">${canEdit ? `<button type="button" data-edit-tx="${idx}" class="rounded-lg bg-slate-800 px-2 py-1 text-[11px] text-sky-300 hover:bg-slate-700">แก้</button>` : '<span class="text-[10px] text-slate-600">-</span>'}</td>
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
        tbody.innerHTML = '<tr><td colspan="8" class="px-4 py-6 text-center text-slate-500">ยังไม่มีข้อมูลสุขภาพในช่วงเวลานี้</td></tr>';
        return;
      }
      tbody.innerHTML = rev.map((l) => {
        const sleepStr = l.sleep_hours ? (Number(l.sleep_hours).toFixed(1) + ' ชม.') : '-';
        const stageStr = (l.deep_min != null && l.rem_min != null) ? `<div class="text-[10px] text-slate-400">D${Number(l.deep_min)}/R${Number(l.rem_min)}m</div>` : '';
        const hrvBadge = l.hrv_status ? `<div class="text-[10px] text-slate-400">${escapeHtml(l.hrv_status)}</div>` : '';
        const bbHigh = l.body_battery != null && l.body_battery !== '' ? Number(l.body_battery) : null;
        const bbLow = l.bb_lowest != null && l.bb_lowest !== '' ? Number(l.bb_lowest) : null;
        const bbStr = bbHigh !== null ? (bbHigh + (bbLow !== null ? ' / ' + bbLow : '')) : '-';
        const intStr = l.intensity_min != null && l.intensity_min !== '' ? `<div class="text-[10px] font-semibold text-teal-300">${Number(l.intensity_min)} น. WHO</div>` : '';
        return `<tr class="hover:bg-slate-900/50">
          <td class="whitespace-nowrap px-4 py-3 font-medium text-slate-200">${escapeHtml(l.date)}</td>
          <td class="px-3 py-3 text-center font-semibold text-indigo-300">${sleepStr}${stageStr}</td>
          <td class="px-3 py-3 text-center text-sky-300">${l.hrv_ms != null && l.hrv_ms !== '' ? Number(l.hrv_ms) + ' ms' : '-'}${hrvBadge}</td>
          <td class="px-3 py-3 text-center text-rose-300">${l.resting_hr ? Number(l.resting_hr) + ' bpm' : '-'}</td>
          <td class="px-3 py-3 text-center text-teal-300">${bbStr}</td>
          <td class="px-3 py-3 text-center text-amber-300">${l.stress_avg != null && l.stress_avg !== '' ? Number(l.stress_avg) : '-'}</td>
          <td class="px-3 py-3 text-right text-slate-300">${l.steps ? Number(l.steps).toLocaleString('th-TH') : '-'}${intStr}</td>
          <td class="px-4 py-3 text-slate-300">${escapeHtml(l.exercise || '-')}</td>
        </tr>`;
      }).join('');
    }

    function updateBotHeartbeatBanner(bot) {
      const badge = document.getElementById('botLiveBadge');
      const hbText = document.getElementById('botHeartbeatText');
      if (!bot || !badge || !hbText) return;
      const st = String(bot.state || 'OFFLINE').toUpperCase();
      const parsed = parseIsoOrThDate(bot.updated_at);
      let isStale = false;
      let ageTxt = '';
      if (parsed) {
        const diffMin = Math.floor((Date.now() - parsed.getTime()) / 60000);
        ageTxt = formatRelativeTh(bot.updated_at);
        if (diffMin >= 10) isStale = true;
      }
      let badgeCls = 'bg-emerald-500/15 text-emerald-300';
      let badgeText = st;
      if (isStale) { badgeCls = 'bg-rose-500/20 text-rose-300'; badgeText = `OFFLINE • ${ageTxt}`; }
      else if (st.includes('PAUSED')) badgeCls = 'bg-amber-500/15 text-amber-300';
      else if (st.includes('KILL') || st.includes('BLACKOUT')) badgeCls = 'bg-rose-500/15 text-rose-300';
      else if (st.includes('OFF') || st.includes('WAIT')) badgeCls = 'bg-slate-700 text-slate-300';
      badge.className = 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ' + badgeCls;
      badge.textContent = badgeText;
      hbText.textContent = `อัปเดต: ${bot.updated_at || '-'} (${ageTxt || 'ไม่ทราบ'}) | สรุป LINE 06:11 น. (Morning Carousel)`;
    }

    function inferTradingSessionDate(updatedAtStr) {
      const m = String(updatedAtStr || '').trim().match(/^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}):(\d{2}))?/);
      if (!m) return new Date().toISOString().slice(0, 10);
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
        // Primary mode: real MT5 daily session snapshots from BotEquityHistory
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

        // Merge today's live BotStatus onto its exact trading session date (16:00-15:59 TH)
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
          const liveTrades = Math.max(
            Number(bot.trades_today) || 0,
            prev ? prev.trades_count : 0,
            td ? td.trades_count : 0
          );
          const liveWins = (Number(bot.wins_today) || 0) > 0
            ? Number(bot.wins_today)
            : Math.max(prev ? prev.wins : 0, td ? td.wins : 0);
          const liveLosses = (Number(bot.losses_today) || 0) > 0
            ? Number(bot.losses_today)
            : Math.max(prev ? prev.losses : 0, td ? td.losses : 0);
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

        // Backward-reconstruct only trades strictly BEFORE the earliest snapshot date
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
        // Fallback mode (before BotEquityHistory accumulates): pure calendar-date reconstruction
        // anchored to live MT5 balance & equity -> zero session/calendar double counting!
        const tradeDatesDesc = Object.keys(tradesByDate).sort().reverse();
        const liveCalDate = (bot && bot.updated_at && /^\d{4}-\d{2}-\d{2}/.test(String(bot.updated_at)))
          ? String(bot.updated_at).slice(0, 10)
          : new Date().toISOString().slice(0, 10);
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
          // If live today has open positions / floating PnL after the latest closed trade date, add today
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
        const latestDt = new Date(fullSeries[fullSeries.length - 1].date + 'T00:00:00');
        const cutoffDt = new Date(latestDt.getTime() - (daysNum - 1) * 86400000);
        const cutoffStr = cutoffDt.toISOString().slice(0, 10);
        series = fullSeries.filter((p) => p.date >= cutoffStr);
        if (!series.length) series = fullSeries.slice(-daysNum);
      }

      // Compute running peak & drawdown across selected range (starting from initial start_equity)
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
      // Allow +1 calendar day on upper bound when using session snapshots (overnight 00:00-05:30 closes)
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

      // Profit Factor, Avg Win/Loss, Expectancy, Streaks (prefer individual trades, fallback to daily PnLs)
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

      // Pair breakdown from rangeTrades + live open floating PnL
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
        cur,
        accountType,
        isCent,
        series,
        startEq,
        endEq,
        peakEq,
        netPnl,
        netReturnPct,
        maxDdPct,
        totalTrades,
        totalWins,
        totalLosses,
        winRatePct,
        grossProfit,
        grossLoss,
        profitFactor,
        avgWin,
        avgLoss,
        expectancy,
        useTradeLevelStats,
        maxWinStreak,
        maxLossStreak,
        bestDay,
        worstDay,
        avgTradesPerDay: series.length ? Number((totalTrades / series.length).toFixed(1)) : 0,
        todayTrades: series.length ? series[series.length - 1].trades_count : 0,
        pairStats,
        sourceLabel,
      };
    }

    function renderAccountEquitySection(bot) {
      const analytics = buildAccountEquityAnalytics(
        bot,
        state.data && state.data.trades,
        state.data && state.data.botEquityHistory
      );
      state.lastEquityAnalytics = analytics;

      // Sync active button styles for range & bar mode toggles
      const rangeWrap = document.getElementById('eqRangeTabs');
      if (rangeWrap) {
        const activeRange = state.eqRange || '30';
        rangeWrap.querySelectorAll('[data-eq-range]').forEach((btn) => {
          const active = btn.getAttribute('data-eq-range') === activeRange;
          btn.className = 'rounded-lg px-2 py-1 font-semibold transition ' + (active ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-white');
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

      if (!analytics.series.length) {
        if (metaEl) metaEl.textContent = 'ยังไม่มีข้อมูลบัญชีเทรด — รอการซิงก์จาก Auto-Bot';
        if (badgeEl) { badgeEl.textContent = '--'; badgeEl.className = 'rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-400'; }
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
        badgeEl.className = 'rounded-full px-3 py-1 text-xs font-semibold ' + (pos ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/20 text-rose-300');
      }

      if (kpiEl) {
        const netCls = analytics.netPnl >= 0 ? 'text-emerald-400' : 'text-rose-400';
        const pfCls = analytics.profitFactor >= 1.5 ? 'text-emerald-400' : (analytics.profitFactor >= 1.0 ? 'text-amber-300' : 'text-rose-400');
        const ddCls = analytics.maxDdPct > 15 ? 'text-rose-400' : (analytics.maxDdPct > 8 ? 'text-amber-300' : 'text-sky-300');
        const bestStr = analytics.bestDay ? `${fmtSigned(analytics.bestDay.daily_pnl)}` : '-';
        const worstStr = analytics.worstDay ? `${fmtSigned(analytics.worstDay.daily_pnl)}` : '-';
        kpiEl.innerHTML = `
          <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p class="text-[10px] text-slate-400">กำไร/ขาดทุนสุทธิ</p>
            <p class="mt-0.5 font-mono text-sm font-bold ${netCls}">${fmtSigned(analytics.netPnl)} <span class="text-[10px] font-normal">${escapeHtml(cur)}</span></p>
            <p class="mt-0.5 text-[10px] text-slate-400">${analytics.netReturnPct >= 0 ? '+' : ''}${analytics.netReturnPct.toFixed(2)}%${escapeHtml(fmtUsdEq(analytics.netPnl))}</p>
          </div>
          <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p class="text-[10px] text-slate-400">Win Rate</p>
            <p class="mt-0.5 font-mono text-sm font-bold text-sky-300">${analytics.winRatePct.toFixed(1)}%</p>
            <p class="mt-0.5 text-[10px] text-slate-400"><span class="text-emerald-400">${analytics.totalWins} ชนะ</span> / <span class="text-rose-400">${analytics.totalLosses} แพ้</span></p>
          </div>
          <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p class="text-[10px] text-slate-400">Profit Factor</p>
            <p class="mt-0.5 font-mono text-sm font-bold ${pfCls}">${analytics.profitFactor >= 9.99 ? '∞' : analytics.profitFactor.toFixed(2)}</p>
            <p class="mt-0.5 text-[10px] text-slate-400">+${fmtVal(analytics.grossProfit)} / -${fmtVal(analytics.grossLoss)}</p>
          </div>
          <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p class="text-[10px] text-slate-400">จำนวนไม้เข้า</p>
            <p class="mt-0.5 font-mono text-sm font-bold text-white">${analytics.totalTrades} ไม้</p>
            <p class="mt-0.5 text-[10px] text-slate-400">เฉลี่ย ${analytics.avgTradesPerDay}/วัน • วันนี้ ${analytics.todayTrades} ไม้</p>
          </div>
          <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p class="text-[10px] text-slate-400">Max Drawdown</p>
            <p class="mt-0.5 font-mono text-sm font-bold ${ddCls}">-${analytics.maxDdPct.toFixed(2)}%</p>
            <p class="mt-0.5 text-[10px] text-slate-400">Peak ${fmtVal(analytics.peakEq)} ${escapeHtml(cur)}</p>
          </div>
          <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
            <p class="text-[10px] text-slate-400">วันดีสุด / แย่สุด</p>
            <p class="mt-0.5 font-mono text-xs font-bold"><span class="text-emerald-400">${bestStr}</span> <span class="text-slate-500">/</span> <span class="text-rose-400">${worstStr}</span></p>
            <p class="mt-0.5 text-[10px] text-slate-400">${analytics.bestDay ? shortDate(analytics.bestDay.date) : '-'} / ${analytics.worstDay ? shortDate(analytics.worstDay.date) : '-'}</p>
          </div>
        `;
      }

      if (dailyCntBadge) dailyCntBadge.textContent = `${analytics.series.length} วัน`;
      if (dailyBody) {
        const rowsDesc = analytics.series.slice().reverse();
        dailyBody.innerHTML = rowsDesc.map((p) => {
          const pnlCls = p.daily_pnl > 0 ? 'text-emerald-400' : (p.daily_pnl < 0 ? 'text-rose-400' : 'text-slate-400');
          const wlHtml = (p.wins > 0 || p.losses > 0)
            ? `<span class="ml-1 text-[10px] text-slate-400">(${p.wins}W/${p.losses}L)</span>`
            : '';
          const liveDot = p.source === 'live'
            ? '<span class="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" title="Live วันนี้"></span>'
            : '';
          return `<tr class="hover:bg-slate-900/60">
            <td class="whitespace-nowrap px-3 py-2 font-medium text-slate-200">${escapeHtml(shortDate(p.date))}${liveDot}</td>
            <td class="whitespace-nowrap px-2 py-2 text-center"><span class="rounded bg-slate-800 px-1.5 py-0.5 font-semibold text-white">${Number(p.trades_count || 0)}</span>${wlHtml}</td>
            <td class="whitespace-nowrap px-2 py-2 text-right font-mono font-semibold ${pnlCls}">
              <div>${fmtSigned(p.daily_pnl)}</div>
              <div class="text-[10px] font-normal opacity-80">${p.daily_pnl_pct >= 0 ? '+' : ''}${Number(p.daily_pnl_pct || 0).toFixed(2)}%</div>
            </td>
            <td class="whitespace-nowrap px-2 py-2 text-right font-mono text-slate-300">${fmtVal(p.balance)}</td>
            <td class="whitespace-nowrap px-3 py-2 text-right font-mono font-semibold text-white">${fmtVal(p.equity)}</td>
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
              const isEur = pm.pair.toUpperCase().includes('EUR');
              const badgeCls = isEur ? 'bg-sky-500/15 text-sky-300' : 'bg-amber-500/15 text-amber-300';
              const netCls = pm.net >= 0 ? 'text-emerald-400' : 'text-rose-400';
              const pfCls = pm.profit_factor >= 1.2 ? 'text-emerald-400' : (pm.profit_factor >= 1.0 ? 'text-amber-300' : 'text-rose-400');
              const fltSub = pm.floating !== 0
                ? `<div class="text-[10px] ${pm.floating >= 0 ? 'text-sky-300' : 'text-amber-300'}">Float ${fmtSigned(pm.floating)}</div>`
                : '';
              return `<tr class="hover:bg-slate-900/60">
                <td class="px-3 py-2"><span class="rounded px-1.5 py-0.5 text-[11px] font-bold ${badgeCls}">${escapeHtml(pm.pair)}</span></td>
                <td class="px-2 py-2 text-right text-slate-200">${pm.trades} <span class="text-[10px] text-slate-400">(${pm.wins}W/${pm.losses}L)</span></td>
                <td class="px-2 py-2 text-right text-sky-300">${pm.win_rate_pct.toFixed(1)}%</td>
                <td class="px-2 py-2 text-right font-semibold ${pfCls}">${pm.profit_factor >= 9.99 ? '∞' : pm.profit_factor.toFixed(2)}</td>
                <td class="px-3 py-2 text-right font-mono font-semibold ${netCls}"><div>${fmtSigned(pm.net)} ${escapeHtml(cur)}</div>${fltSub}</td>
              </tr>`;
            }).join('');
      }

      if (extraEl) {
        const unitLabel = analytics.useTradeLevelStats ? 'ไม้' : 'วัน';
        const expCls = analytics.expectancy >= 0 ? 'text-emerald-400' : 'text-rose-400';
        extraEl.innerHTML = `
          <div>
            <p class="text-[10px] text-slate-400">เฉลี่ยกำไร / ${unitLabel}ชนะ</p>
            <p class="mt-0.5 font-mono font-bold text-emerald-400">+${fmtVal(analytics.avgWin)} ${escapeHtml(cur)}</p>
          </div>
          <div>
            <p class="text-[10px] text-slate-400">เฉลี่ยขาดทุน / ${unitLabel}แพ้</p>
            <p class="mt-0.5 font-mono font-bold text-rose-400">-${fmtVal(analytics.avgLoss)} ${escapeHtml(cur)}</p>
          </div>
          <div>
            <p class="text-[10px] text-slate-400">Expectancy / ${unitLabel}</p>
            <p class="mt-0.5 font-mono font-bold ${expCls}">${fmtSigned(analytics.expectancy)} ${escapeHtml(cur)}</p>
          </div>
          <div>
            <p class="text-[10px] text-slate-400">สถิติต่อเนื่องสูงสุด (${unitLabel})</p>
            <p class="mt-0.5 font-mono font-bold"><span class="text-emerald-400">${analytics.maxWinStreak} ชนะติด</span> <span class="text-slate-500">/</span> <span class="text-rose-400">${analytics.maxLossStreak} แพ้ติด</span></p>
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
          btn.className = 'rounded-lg px-2.5 py-1 font-semibold transition ' + (active ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-white');
        });
      }

      if (decBody) {
        decBody.innerHTML = !filtered.length
          ? '<tr><td colspan="7" class="px-4 py-6 text-center text-slate-500">ยังไม่มีบันทึกการวิเคราะห์ในคู่เงินที่เลือก</td></tr>'
          : filtered.map((d) => {
              const act = String(d.action || 'WAIT');
              const sym = String(d.symbol || 'XAUUSDc');
              const isEur = sym.toUpperCase().includes('EUR');
              const pxNum = Number(d.price || 0);
              const pxDigits = (isEur || (pxNum > 0 && pxNum < 20)) ? 5 : 2;
              let actCls = 'bg-slate-800 text-slate-300';
              if (act.includes('OPEN') || act.includes('DRY_RUN')) actCls = 'bg-emerald-500/20 text-emerald-300';
              else if (act.includes('BLOCKED') || act.includes('ERROR') || act.includes('FAIL')) actCls = 'bg-rose-500/20 text-rose-300';
              else if (act.includes('BE') || act.includes('TRAIL') || act.includes('PARTIAL') || act.includes('TIME_STOP')) actCls = 'bg-sky-500/20 text-sky-300';
              const symBadgeCls = isEur ? 'bg-sky-500/15 text-sky-300' : 'bg-amber-500/15 text-amber-300';
              return `<tr class="hover:bg-slate-900/60">
                <td class="whitespace-nowrap px-3 py-2 text-slate-400">${escapeHtml(d.timestamp || '-')}</td>
                <td class="whitespace-nowrap px-2 py-2"><span class="rounded px-1.5 py-0.5 text-[10px] font-bold ${symBadgeCls}">${escapeHtml(sym)}</span></td>
                <td class="whitespace-nowrap px-2 py-2 text-right font-mono text-slate-200">${pxNum.toFixed(pxDigits)}</td>
                <td class="whitespace-nowrap px-2 py-2 text-slate-300">${escapeHtml(d.strategy || '-')}</td>
                <td class="px-2 py-2 text-center font-semibold text-sky-300">${Number(d.score || 0)}</td>
                <td class="whitespace-nowrap px-2 py-2 text-center"><span class="rounded-full px-2 py-0.5 text-[10px] font-semibold ${actCls}">${escapeHtml(act)}</span></td>
                <td class="px-3 py-2 text-slate-300">${escapeHtml(d.reason || '-')}</td>
              </tr>`;
            }).join('');
      }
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
            cmdBadge.className = 'rounded-full px-2 py-0.5 text-[11px] font-semibold ' + (rc === 'PAUSED' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/15 text-emerald-300');
          }
          const pend = Array.isArray(state.data.botPendingCommands) ? state.data.botPendingCommands : [];
          if (pendingEl) pendingEl.textContent = pend.length ? `รอรับคำสั่ง: ${pend.map((p) => p.action).join(', ')}` : 'ไม่มีคำสั่งที่รอรับ';
        }
      }

      if (!bot) {
        if (badge) { badge.className = 'inline-flex rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-semibold text-slate-400'; badge.textContent = 'ยังไม่มีข้อมูล'; }
        if (modeBadge) modeBadge.textContent = '-';
        document.getElementById('botOpenPosList').innerHTML = '<div class="py-4 text-center text-slate-500">ไม่มีออเดอร์</div>';
      } else {
        updateBotHeartbeatBanner(bot);
        const cur = bot.currency || 'USD';
        const fmtMoney = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ' + cur;
        if (modeBadge) modeBadge.textContent = `${bot.account_type || 'DEMO'} • ${bot.mode || 'DEMO_LIVE'}`;

        document.getElementById('botBalance').textContent = fmtMoney(bot.balance);
        document.getElementById('botEquitySub').textContent = `Equity: ${fmtMoney(bot.equity)} (Float ${Number(bot.floating_pnl) >= 0 ? '+' : ''}${Number(bot.floating_pnl || 0).toFixed(2)})`;

        // Default kill-switch fallback aligned to Contract #12 (6.0%)
        const maxDailyLoss = Number(bot.max_daily_loss_pct) > 0 ? Number(bot.max_daily_loss_pct) : 6.0;
        const ksLabel = document.getElementById('botKillSwitchLabel');
        if (ksLabel) ksLabel.textContent = `Daily PnL (Kill-Switch -${maxDailyLoss.toFixed(0)}%)`;

        const dPct = Number(bot.daily_pnl_pct || 0);
        const dEl = document.getElementById('botDailyPnl');
        dEl.textContent = `${dPct >= 0 ? '+' : ''}${dPct.toFixed(2)}% (${Number(bot.daily_pnl) >= 0 ? '+' : ''}${Number(bot.daily_pnl || 0).toFixed(2)} ${cur})`;
        dEl.className = 'mt-1.5 text-lg font-bold sm:text-xl ' + (dPct >= 0 ? 'text-emerald-400' : 'text-rose-400');

        const lossRatio = dPct < 0 ? Math.min(100, (Math.abs(dPct) / maxDailyLoss) * 100) : 0;
        const gainRatio = dPct > 0 ? Math.min(100, (dPct / maxDailyLoss) * 100) : 0;
        const bar = document.getElementById('botLossBar');
        bar.style.width = (dPct < 0 ? lossRatio : gainRatio) + '%';
        bar.className = 'h-full rounded-full transition-all ' + (dPct > 0 ? 'bg-emerald-400' : (dPct === 0 ? 'bg-slate-600' : (lossRatio >= 75 ? 'bg-rose-500' : 'bg-amber-400')));

        document.getElementById('botPrice').textContent = `${bot.symbol || 'XAUUSD'} ${Number(bot.price || 0).toFixed(2)}`;
        document.getElementById('botPosSpreadSub').textContent = `ถือ ${bot.open_positions_count || 0}/${bot.max_open_positions || 2} ไม้ • Spread $${Number(bot.spread_usd || 0).toFixed(2)}`;
        document.getElementById('botScore').textContent = `${bot.confluence_score || 0} / 100`;
        document.getElementById('botStratSub').textContent = 'Strategy: ' + (bot.strategy_name || 'auto');
        document.getElementById('botRegimeBadge').textContent = bot.regime || 'Range';
        document.getElementById('botH4').textContent = bot.h4_trend || '-';
        document.getElementById('botH1').textContent = bot.h1_trend || '-';
        document.getElementById('botM15').textContent = bot.m15_signal || 'WAIT';
        document.getElementById('botLastReason').textContent = bot.last_message || '-';
        document.getElementById('botMacroBias').textContent = bot.macro_bias || 'Neutral';
        const algoEl = document.getElementById('botAlgoStatus');
        algoEl.textContent = bot.algo_enabled === false ? 'MT5 Algo: ปิดอยู่!' : 'MT5 Algo: พร้อมทำงาน';
        algoEl.className = bot.algo_enabled === false ? 'font-semibold text-rose-400' : 'text-emerald-400';

        // Multi-Pair Live Cards (XAUUSDc + EURUSDc)
        const symWrap = document.getElementById('botSymbolCards');
        if (symWrap) {
          const snaps = Array.isArray(bot.symbol_snapshots) && bot.symbol_snapshots.length
            ? bot.symbol_snapshots
            : [{
                symbol: bot.symbol || 'XAUUSDc',
                digits: 2,
                price: Number(bot.price || 0),
                spread_label: `$${Number(bot.spread_usd || 0).toFixed(2)}`,
                strategy: bot.strategy_name || 'auto',
                regime: bot.regime || 'Range',
                h4_trend: bot.h4_trend || '-',
                h1_trend: bot.h1_trend || '-',
                signal: bot.m15_signal || 'WAIT',
                score: Number(bot.confluence_score || 0),
                open_count: Number(bot.open_positions_count || 0),
                max_open: Number(bot.max_open_positions || 4),
                risk_pct: Number(bot.risk_per_trade_pct || 2.0),
                max_hold_hours: 0,
                news_status: bot.news_status || 'CLEAR',
                news_currencies: ['USD'],
                reason: bot.last_message || '-',
              }];
          symWrap.innerHTML = snaps.map((s) => {
            const isEur = String(s.symbol || '').toUpperCase().includes('EUR');
            const digits = Number(s.digits) || (isEur ? 5 : 2);
            const accentBorder = isEur ? 'border-sky-500/25' : 'border-amber-500/25';
            const titleColor = isEur ? 'text-sky-300' : 'text-amber-300';
            const badgeBg = isEur ? 'bg-sky-500/15 text-sky-300' : 'bg-amber-500/15 text-amber-300';
            const sig = String(s.signal || 'WAIT');
            const sigCls = sig === 'Buy' ? 'bg-emerald-500/20 text-emerald-300' : (sig === 'Sell' ? 'bg-rose-500/20 text-rose-300' : 'bg-slate-800 text-slate-300');
            const newsStat = String(s.news_status || 'CLEAR');
            const newsCls = newsStat === 'BLACKOUT_ACTIVE' ? 'bg-rose-500/20 text-rose-300' : (newsStat === 'CLEAR' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/20 text-amber-300');
            const ccyTxt = Array.isArray(s.news_currencies) && s.news_currencies.length ? s.news_currencies.join('+') : (isEur ? 'USD+EUR' : 'USD');
            return `<div class="glass-card rounded-2xl border ${accentBorder} p-4 space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="rounded-lg px-2 py-0.5 text-xs font-bold ${badgeBg}">${escapeHtml(s.symbol)}</span>
                  <span class="font-mono text-base font-bold ${titleColor}">${Number(s.price || 0).toFixed(digits)}</span>
                </div>
                <div class="flex items-center gap-1.5 text-[10px]">
                  <span class="rounded-full px-2 py-0.5 font-semibold ${sigCls}">${escapeHtml(sig)} (${Number(s.score || 0)})</span>
                  <span class="rounded-full px-2 py-0.5 font-semibold ${newsCls}">${escapeHtml(ccyTxt)} ${escapeHtml(newsStat)}</span>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400">
                <span>ถือ <strong class="text-white">${Number(s.open_count || 0)}/${Number(s.max_open || 2)}</strong> ไม้</span>
                <span>Risk <strong class="text-white">${Number(s.risk_pct || 0).toFixed(2)}%</strong></span>
                <span>Spread <strong class="text-slate-200">${escapeHtml(s.spread_label || '-')}</strong></span>
                <span>Strategy <strong class="text-slate-200">${escapeHtml(s.strategy || '-')}</strong></span>
                ${Number(s.max_hold_hours) > 0 ? `<span class="rounded bg-indigo-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-300">Time-Stop ≤${Number(s.max_hold_hours).toFixed(0)}h</span>` : ''}
              </div>
              <div class="grid grid-cols-3 gap-1.5 text-center text-[11px]">
                <div class="rounded-lg border border-slate-800 bg-slate-900/80 py-1"><span class="text-slate-400">H4:</span> <strong class="text-slate-100">${escapeHtml(s.h4_trend || '-')}</strong></div>
                <div class="rounded-lg border border-slate-800 bg-slate-900/80 py-1"><span class="text-slate-400">H1:</span> <strong class="text-slate-100">${escapeHtml(s.h1_trend || '-')}</strong></div>
                <div class="rounded-lg border border-slate-800 bg-slate-900/80 py-1"><span class="text-slate-400">Regime:</span> <strong class="text-indigo-300">${escapeHtml(s.regime || '-')}</strong></div>
              </div>
              <p class="truncate text-[11px] text-slate-400" title="${escapeHtml(s.reason || '')}">${escapeHtml(s.reason || '-')}</p>
            </div>`;
          }).join('');
        }

        // Open Positions
        const ops = Array.isArray(bot.open_positions) ? bot.open_positions : [];
        document.getElementById('botOpenPosCount').textContent = ops.length + ' ไม้';
        document.getElementById('botOpenPosList').innerHTML = !ops.length
          ? '<div class="py-4 text-center text-slate-500">ไม่มีออเดอร์ที่บอทถืออยู่</div>'
          : ops.map((p) => {
              const isBuy = String(p.side || '').toLowerCase() === 'buy';
              const fp = Number(p.floating_pnl || 0);
              const symTag = p.symbol ? String(p.symbol) : '';
              const pxDigits = (Number(p.entry || 0) > 0 && Number(p.entry || 0) < 20) ? 5 : 2;
              return `<div class="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-1 last:pb-1">
                <div>
                  <span class="font-bold text-white">#${escapeHtml(p.ticket || '-')}</span>
                  ${symTag ? `<span class="ml-1 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-200">${escapeHtml(symTag)}</span>` : ''}
                  <span class="ml-1.5 rounded px-1.5 py-0.5 text-[10px] font-semibold ${isBuy ? 'bg-sky-500/15 text-sky-300' : 'bg-amber-500/15 text-amber-300'}">${escapeHtml(p.side)} ${escapeHtml(p.lot)}</span>
                  <div class="mt-0.5 text-[11px] text-slate-400">เข้า ${Number(p.entry || 0).toFixed(pxDigits)} • SL ${Number(p.sl || 0).toFixed(pxDigits)} • TP ${Number(p.tp || 0).toFixed(pxDigits)}</div>
                </div>
                <div class="text-right">
                  <span class="font-semibold ${fp >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${fp >= 0 ? '+' : ''}${fp.toFixed(2)} ${escapeHtml(cur)}</span>
                  ${p.r_multiple != null ? `<div class="text-[10px] text-slate-400">${Number(p.r_multiple) >= 0 ? '+' : ''}${Number(p.r_multiple).toFixed(2)}R</div>` : ''}
                </div>
              </div>`;
            }).join('');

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
          ? '<div class="py-4 text-center text-slate-500">ไม่มีข่าว USD/EUR High/Medium ใกล้ๆ</div>'
          : events.map((ev) => {
              const isHigh = ev.impact === 'High';
              const evCcy = String(ev.currency || 'USD').toUpperCase();
              const ccyCls = evCcy === 'EUR' ? 'bg-sky-500/20 text-sky-300' : 'bg-slate-800 text-slate-300';
              const eta = ev.minutes_until != null ? (Number(ev.minutes_until) >= 0 ? `อีก ${Number(ev.minutes_until)} น.` : `${Math.abs(Number(ev.minutes_until))} น.ก่อน`) : '';
              return `<div class="flex items-center justify-between gap-2 py-2">
                <div class="min-w-0"><span class="mr-1 rounded px-1.5 py-0.5 text-[10px] font-bold ${ccyCls}">${escapeHtml(evCcy)}</span><span class="mr-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold ${isHigh ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/15 text-amber-300'}">${escapeHtml(ev.impact || '')}</span><span class="font-medium text-slate-200">${escapeHtml(ev.title || '')}</span></div>
                <div class="shrink-0 text-right text-slate-400"><span class="font-semibold text-slate-200">${escapeHtml(ev.hhmm || '')} น.</span>${eta ? `<div class="text-[10px]">${escapeHtml(eta)}</div>` : ''}</div>
              </div>`;
            }).join('');

        // Live Strategy Scorecard & Execution Slippage
        const slipBadge = document.getElementById('botAvgSlippageBadge');
        const scList = document.getElementById('botScorecardList');
        if (slipBadge) {
          const slip = Number(bot.execution_slippage_avg_usd || 0);
          slipBadge.textContent = `Avg Slippage: ${slip >= 0 ? '+' : ''}${slip.toFixed(3)} USD`;
          slipBadge.className = 'rounded-full px-2.5 py-1 text-xs font-semibold ' + (slip > 0.25 ? 'bg-rose-500/20 text-rose-300' : 'bg-slate-800 text-sky-300');
        }
        if (scList) {
          const sc = bot.strategy_scorecard && typeof bot.strategy_scorecard === 'object' ? bot.strategy_scorecard : {};
          const keys = Object.keys(sc);
          if (!keys.length) {
            scList.innerHTML = '<div class="col-span-full py-3 text-center text-slate-500">รอสะสมข้อมูลเทรดจริงรายกลยุทธ์จาก XAU Auto-Bot</div>';
          } else {
            scList.innerHTML = keys.map((k) => {
              const s = sc[k] || {};
              const muted = Boolean(s.muted);
              const pnl = Number(s.total_pnl || 0);
              return `<div class="rounded-xl border ${muted ? 'border-rose-500/40 bg-rose-950/20' : 'border-slate-800 bg-slate-900/80'} p-3 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="truncate font-bold text-white">${escapeHtml(k)}</span>
                  <span class="rounded-full px-2 py-0.5 text-[10px] font-semibold ${muted ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/15 text-emerald-300'}">${muted ? 'AUTO-MUTED' : 'ACTIVE'}</span>
                </div>
                <div class="flex items-center justify-between text-[11px] text-slate-400">
                  <span>${Number(s.trades || 0)} ไม้ • WR ${Number(s.win_rate_pct || 0).toFixed(1)}% • PF ${Number(s.profit_factor || 0).toFixed(2)}</span>
                  <span class="font-semibold ${pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}</span>
                </div>
                <div class="flex items-center justify-between text-[10px] text-slate-400">
                  <span>Min Score: ${Number(s.effective_min_score || 65)} (Weight ${Number(s.score_offset || 0) >= 0 ? '+' : ''}${Number(s.score_offset || 0)})</span>
                  <span>Slip: ${Number(s.avg_slippage_usd || 0) >= 0 ? '+' : ''}${Number(s.avg_slippage_usd || 0).toFixed(2)}</span>
                </div>
                ${muted && s.mute_reason ? `<p class="text-[10px] text-rose-300">เหตุผล: ${escapeHtml(s.mute_reason)}</p>` : ''}
              </div>`;
            }).join('');
          }
        }
      }

      // Auto-Bot Closed Trade History (TradeJournal)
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
        closedSumEl.className = 'text-xs font-semibold ' + (totalClosedPnl >= 0 ? 'text-emerald-400' : 'text-rose-400');
      }
      if (closedBody) {
        closedBody.innerHTML = !autoClosed.length
          ? '<tr><td colspan="6" class="px-4 py-5 text-center text-slate-500">ยังไม่มีประวัติปิดออเดอร์จาก Auto-Bot</td></tr>'
          : autoClosed.slice(0, 20).map((t) => {
              const pnl = Number(t.pnl_usd || 0);
              const isWin = String(t.outcome || '').toLowerCase() === 'win' || pnl > 0;
              const isLoss = String(t.outcome || '').toLowerCase() === 'loss' || pnl < 0;
              const outCls = isWin ? 'bg-emerald-500/15 text-emerald-300' : (isLoss ? 'bg-rose-500/15 text-rose-300' : 'bg-slate-800 text-slate-300');
              const isBuy = String(t.side || '').toLowerCase() === 'buy';
              return `<tr class="hover:bg-slate-900/60">
                <td class="whitespace-nowrap px-3 py-2 text-slate-400">${escapeHtml(shortDate(t.date))}</td>
                <td class="whitespace-nowrap px-2 py-2 font-semibold text-amber-300">${escapeHtml(t.pair || 'XAUUSD')}${t.is_cent ? 'c' : ''}</td>
                <td class="whitespace-nowrap px-2 py-2 text-center"><span class="rounded px-1.5 py-0.5 text-[10px] font-semibold ${isBuy ? 'bg-sky-500/15 text-sky-300' : 'bg-amber-500/15 text-amber-300'}">${escapeHtml(t.side || '-')} ${t.lot != null ? Number(t.lot).toFixed(2) : ''}</span></td>
                <td class="whitespace-nowrap px-2 py-2 text-right font-mono font-semibold ${pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${pnl >= 0 ? '+' : ''}$${pnl.toFixed(2)}</td>
                <td class="whitespace-nowrap px-2 py-2 text-center"><span class="rounded-full px-2 py-0.5 text-[10px] font-semibold ${outCls}">${escapeHtml(t.outcome || '-')}</span></td>
                <td class="px-3 py-2 text-slate-300">${escapeHtml(String(t.notes || '') + (t.setup ? ' • ' + String(t.setup).replace(/\[AutoBot\]\s*/gi, '') : ''))}</td>
              </tr>`;
            }).join('');
      }

      // Decisions Table (with symbol filter)
      renderBotDecisionsTable(decisions);

      // Trading Account Equity & Daily Performance Section
      renderAccountEquitySection(bot);
    }

    function renderActiveTabCharts() {
      const anchorDate = getSharedAnchorDate();
      const logs = filterByPeriod(state.data.lifeLogs || [], anchorDate);
      const txs = getFinanceMonthTransactions(state.data.transactions || []);
      const { catStats } = computeCatStats(txs);
      const catEntries = catStats.map((c) => [c.category, c.amount]);

      const labels = logs.map((l) => shortDate(l.date));
      const sleepVals = logs.map((l) => l.sleep_hours ?? null);
      const bbVals = logs.map((l) => l.body_battery ?? null);
      const rhrVals = logs.map((l) => l.resting_hr ?? null);
      const gridColor = 'rgba(148, 163, 184, 0.12)';
      const tickColor = '#94a3b8';

      if (state.activeTab === 'overview') {
        destroyChart('overviewHealthChart');
        state.charts.overviewHealthChart = new Chart(document.getElementById('overviewHealthChart'), {
          type: 'line',
          data: {
            labels,
            datasets: [
              { label: 'การนอน (ชม.)', data: sleepVals, borderColor: '#818cf8', backgroundColor: 'rgba(129,140,248,0.18)', fill: true, tension: 0.35, yAxisID: 'y' },
              { label: 'Body Battery', data: bbVals, borderColor: '#2dd4bf', borderDash: [5, 4], tension: 0.35, yAxisID: 'y1' },
            ],
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#cbd5e1', boxWidth: 12 } } },
            scales: {
              x: { ticks: { color: tickColor }, grid: { color: gridColor } },
              y: { position: 'left', min: 0, max: 12, ticks: { color: tickColor }, grid: { color: gridColor } },
              y1: { position: 'right', min: 0, max: 100, ticks: { color: '#2dd4bf' }, grid: { drawOnChartArea: false } },
            },
          },
        });
      }

      if (state.activeTab === 'health') {
        const hs = getActiveHealthSummary();
        const hasStages = logs.some((l) => l.deep_min != null && l.rem_min != null && l.sleep_hours != null);
        destroyChart('healthSleepChart');
        state.charts.healthSleepChart = new Chart(document.getElementById('healthSleepChart'), {
          type: 'bar',
          data: hasStages ? {
            labels,
            datasets: [
              { label: 'Deep (ชม.)', data: logs.map((l) => l.deep_min != null ? Number((Number(l.deep_min) / 60).toFixed(2)) : null), backgroundColor: '#4338ca', borderRadius: 4 },
              { label: 'REM (ชม.)', data: logs.map((l) => l.rem_min != null ? Number((Number(l.rem_min) / 60).toFixed(2)) : null), backgroundColor: '#a855f7', borderRadius: 4 },
              { label: 'Light (ชม.)', data: logs.map((l) => l.sleep_hours == null ? null : Number(Math.max(0, Number(l.sleep_hours) - ((Number(l.deep_min || 0) + Number(l.rem_min || 0)) / 60)).toFixed(2))), backgroundColor: '#60a5fa', borderRadius: 4 },
            ],
          } : { labels, datasets: [{ label: 'ชั่วโมงนอน', data: sleepVals, backgroundColor: '#6366f1', borderRadius: 6 }] },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: hasStages, labels: { color: '#cbd5e1', boxWidth: 12 } } }, scales: { x: { stacked: hasStages, ticks: { color: tickColor }, grid: { display: false } }, y: { stacked: hasStages, min: 0, max: 10, ticks: { color: tickColor }, grid: { color: gridColor } } } },
        });

        const hrvVals = logs.map((l) => l.hrv_ms != null && l.hrv_ms !== '' ? Number(l.hrv_ms) : null);
        const hrvDs = [
          { label: 'HRV (ms)', data: hrvVals, borderColor: '#38bdf8', tension: 0.3, yAxisID: 'y' },
          { label: 'RHR (bpm)', data: rhrVals, borderColor: '#fb7185', tension: 0.3, yAxisID: 'y1' },
        ];
        if (hs.baseline28d && hs.baseline28d.hrv && hs.baseline28d.hrv.mean != null) hrvDs.push({ label: 'HRV Base', data: labels.map(() => hs.baseline28d.hrv.mean), borderColor: 'rgba(56,189,248,0.4)', borderDash: [5, 5], pointRadius: 0, yAxisID: 'y' });
        if (hs.baseline28d && hs.baseline28d.rhr && hs.baseline28d.rhr.mean != null) hrvDs.push({ label: 'RHR Base', data: labels.map(() => hs.baseline28d.rhr.mean), borderColor: 'rgba(251,113,133,0.4)', borderDash: [5, 5], pointRadius: 0, yAxisID: 'y1' });
        destroyChart('healthHrChart');
        state.charts.healthHrChart = new Chart(document.getElementById('healthHrChart'), {
          type: 'line', data: { labels, datasets: hrvDs },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#cbd5e1', boxWidth: 12 } } }, scales: { x: { ticks: { color: tickColor }, grid: { color: gridColor } }, y: { position: 'left', ticks: { color: '#38bdf8' }, grid: { color: gridColor } }, y1: { position: 'right', ticks: { color: '#fb7185' }, grid: { drawOnChartArea: false } } } },
        });

        destroyChart('healthBbStressChart');
        state.charts.healthBbStressChart = new Chart(document.getElementById('healthBbStressChart'), {
          type: 'line',
          data: {
            labels,
            datasets: [
              { label: 'BB สูงสุด', data: bbVals, borderColor: '#2dd4bf', backgroundColor: 'rgba(45,212,191,0.12)', fill: true, tension: 0.3 },
              { label: 'BB ต่ำสุด', data: logs.map((l) => l.bb_lowest != null ? Number(l.bb_lowest) : null), borderColor: '#0d9488', borderDash: [4, 4], tension: 0.3 },
              { label: 'ความเครียด', data: logs.map((l) => l.stress_avg != null ? Number(l.stress_avg) : null), borderColor: '#fbbf24', tension: 0.3 },
            ],
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#cbd5e1', boxWidth: 12 } } }, scales: { x: { ticks: { color: tickColor }, grid: { color: gridColor } }, y: { min: 0, max: 100, ticks: { color: tickColor }, grid: { color: gridColor } } } },
        });
      }

      if (state.activeTab === 'finance') {
        const dailyMap = {};
        txs.filter((t) => t.type !== 'รายรับ').forEach((t) => { dailyMap[t.date] = (dailyMap[t.date] || 0) + (Number(t.amount) || 0); });
        const dDates = Object.keys(dailyMap).sort();
        destroyChart('financeDailyChart');
        state.charts.financeDailyChart = new Chart(document.getElementById('financeDailyChart'), {
          type: 'bar', data: { labels: dDates.map(shortDate), datasets: [{ label: 'รายจ่าย (฿)', data: dDates.map((d) => dailyMap[d]), backgroundColor: '#f43f5e', borderRadius: 6 }] },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: tickColor }, grid: { display: false } }, y: { ticks: { color: tickColor }, grid: { color: gridColor } } } },
        });
        destroyChart('financeCatChart');
        state.charts.financeCatChart = new Chart(document.getElementById('financeCatChart'), {
          type: 'doughnut',
          data: { labels: catEntries.length ? catEntries.map((e) => e[0]) : ['ไม่มีรายจ่าย'], datasets: [{ data: catEntries.length ? catEntries.map((e) => e[1]) : [1], backgroundColor: catEntries.length ? catEntries.map((e) => CAT_COLORS[e[0]] || '#64748b') : ['#334155'], borderWidth: 0 }] },
          options: { responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'right', labels: { color: '#cbd5e1', boxWidth: 12 } } } },
        });
      }

      if (state.activeTab === 'autobot') {
        const analytics = state.lastEquityAnalytics || buildAccountEquityAnalytics(
          state.data && state.data.botStatus,
          state.data && state.data.trades,
          state.data && state.data.botEquityHistory
        );
        const series = analytics && Array.isArray(analytics.series) ? analytics.series : [];
        destroyChart('botAccountEquityChart');
        const canvas = document.getElementById('botAccountEquityChart');
        if (canvas && series.length) {
          const cur = analytics.cur || 'USC';
          const barMode = state.eqBarMode || 'pnl';
          const initEq = analytics.startEq > 0 ? analytics.startEq : series[0].equity;
          const startAnchor = initEq > 0
            ? [{
                date: 'เริ่มต้น',
                label: 'เริ่มต้น',
                equity: initEq,
                balance: initEq,
                daily_pnl: 0,
                daily_pnl_pct: 0,
                trades_count: 0,
                wins: 0,
                losses: 0,
                dd_pct: 0,
              }]
            : [];
          const plotPoints = startAnchor.concat(series.map((p) => Object.assign({}, p, { label: shortDate(p.date) })));

          const eqPositive = analytics.netPnl >= 0;
          const lineColor = eqPositive ? '#38bdf8' : '#fb7185';
          const fillColor = eqPositive ? 'rgba(56, 189, 248, 0.13)' : 'rgba(251, 113, 133, 0.13)';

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
                  return v >= 0 ? 'rgba(16, 185, 129, 0.32)' : 'rgba(244, 63, 94, 0.36)';
                },
                borderColor: (ctx) => {
                  const v = ctx && ctx.raw != null ? Number(ctx.raw) : 0;
                  return v >= 0 ? 'rgba(16, 185, 129, 0.8)' : 'rgba(244, 63, 94, 0.82)';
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

          state.charts.botAccountEquityChart = new Chart(canvas, {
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
                  tension: 0.12,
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
                  tension: 0.12,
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
                legend: { labels: { color: '#cbd5e1', font: { size: 11 }, boxWidth: 12 } },
                tooltip: {
                  backgroundColor: 'rgba(15, 23, 42, 0.96)',
                  borderColor: 'rgba(56, 189, 248, 0.35)',
                  borderWidth: 1,
                  titleColor: '#f8fafc',
                  bodyColor: '#cbd5e1',
                  padding: 10,
                  callbacks: {
                    title: (items) => {
                      const idx = items && items[0] ? items[0].dataIndex : 0;
                      const pt = plotPoints[idx];
                      return pt ? (pt.date === 'เริ่มต้น' ? 'ทุนเริ่มต้นช่วงนี้' : `วันที่ ${pt.date}`) : '';
                    },
                    afterBody: (items) => {
                      const idx = items && items[0] ? items[0].dataIndex : 0;
                      const pt = plotPoints[idx];
                      if (!pt || pt.date === 'เริ่มต้น') return [];
                      const pnlSign = pt.daily_pnl >= 0 ? '+' : '';
                      const pctSign = pt.daily_pnl_pct >= 0 ? '+' : '';
                      const lines = [
                        `กำไร/ขาดทุนวันนั้น: ${pnlSign}${Number(pt.daily_pnl || 0).toFixed(2)} ${cur} (${pctSign}${Number(pt.daily_pnl_pct || 0).toFixed(2)}%)`,
                        `จำนวนไม้เข้าวันนั้น: ${Number(pt.trades_count || 0)} ไม้${(pt.wins || pt.losses) ? ` (ชนะ ${pt.wins} / แพ้ ${pt.losses})` : ''}`,
                      ];
                      if (pt.dd_pct > 0) lines.push(`Drawdown จาก Peak: -${pt.dd_pct.toFixed(2)}%`);
                      return lines;
                    },
                  },
                },
              },
              scales: {
                x: { ticks: { color: tickColor, maxTicksLimit: 10 }, grid: { display: false } },
                y: {
                  position: 'left',
                  suggestedMin: Math.max(0, Number((minEq - eqSpread * 0.32).toFixed(2))),
                  suggestedMax: Number((maxEq + eqSpread * 0.16).toFixed(2)),
                  ticks: { color: tickColor },
                  grid: { color: gridColor },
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
          });
        }
      }
    }

    function renderAll() {
      updateStatusUI();
      syncPeriodSelectVisibility();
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

      // MoM Expense Comparison
      const prevYm = getPrevYearMonth(state.financeMonth);
      const momEl = document.getElementById('fMoMText');
      if (momEl) {
        if (prevYm) {
          const prevExp = allTxs.filter((t) => String(t.date || '').startsWith(prevYm) && t.type !== 'รายรับ' && (!state.hideInternalTransfers || !isInternalTx(t))).reduce((a, b) => a + (Number(b.amount) || 0), 0);
          if (prevExp > 0) {
            const diffPct = ((expense - prevExp) / prevExp) * 100;
            momEl.textContent = `เทียบ ${formatThaiMonth(prevYm)}: ${diffPct >= 0 ? '+' : ''}${diffPct.toFixed(0)}% (${formatBaht(prevExp)})`;
            momEl.className = 'mt-0.5 text-[11px] ' + (diffPct > 10 ? 'text-rose-300' : (diffPct < -5 ? 'text-emerald-300' : 'text-slate-400'));
          } else momEl.textContent = `เทียบ ${formatThaiMonth(prevYm)}: ไม่มีข้อมูล`;
        } else momEl.textContent = 'กำลังแสดงรวมทุกเดือน';
      }

      document.getElementById('insightText').textContent = buildInsight(logs, txs, []);
      const pTag = state.period === 'all' ? '(ทั้งหมด)' : `(${state.period} วัน)`;
      document.getElementById('kpiPeriodTag1').textContent = pTag;

      const sleeps = logs.map((l) => Number(l.sleep_hours)).filter((n) => n > 0);
      const rhrs = logs.map((l) => Number(l.resting_hr)).filter((n) => n > 0);
      const bbs = logs.map((l) => Number(l.body_battery)).filter((n) => n > 0);
      const stepsArr = logs.map((l) => Number(l.steps)).filter((n) => n > 0);
      const avgSleep = sleeps.length ? (sleeps.reduce((a, b) => a + b, 0) / sleeps.length).toFixed(1) + ' ชม.' : '-';
      const avgRhr = rhrs.length ? Math.round(rhrs.reduce((a, b) => a + b, 0) / rhrs.length) + ' bpm' : '-';
      const avgBb = bbs.length ? Math.round(bbs.reduce((a, b) => a + b, 0) / bbs.length) : '-';
      const avgSteps = stepsArr.length ? Math.round(stepsArr.reduce((a, b) => a + b, 0) / stepsArr.length).toLocaleString('th-TH') : '-';

      document.getElementById('kpiSleep').textContent = avgSleep;
      document.getElementById('kpiSleepSub').textContent = `บันทึก ${sleeps.length} วัน`;
      const ovHrvs = logs.map((l) => Number(l.hrv_ms)).filter((n) => n > 0);
      const ovAvgHrv = ovHrvs.length ? `${Math.round(ovHrvs.reduce((a, b) => a + b, 0) / ovHrvs.length)} ms` : '-';
      document.getElementById('kpiHrBb').textContent = avgRhr;
      const ovHrvSubEl = document.getElementById('ovHrvSub');
      if (ovHrvSubEl) ovHrvSubEl.textContent = `HRV ${ovAvgHrv}`;
      const ovBbEl = document.getElementById('ovBbVal');
      if (ovBbEl) ovBbEl.textContent = avgBb === '-' ? '-' : `${avgBb}/100`;
      const ovStepsEl = document.getElementById('ovStepsSub');
      if (ovStepsEl) ovStepsEl.textContent = `${avgSteps} ก้าว/วัน`;

      document.getElementById('kpiExpenseLabel').textContent = state.financeMonth === 'all' ? 'สรุปรวมทุกเดือน' : `ประจำเดือน ${monthLabel}`;
      document.getElementById('kpiExpense').textContent = formatBahtExact(expense);
      document.getElementById('kpiExpenseSub').textContent = topCatStat ? `${topCatStat.category} (${formatBaht(topCatStat.amount)})` : 'ยังไม่มีรายจ่าย';
      document.getElementById('kpiNet').textContent = formatBahtExact(bankBalance);
      document.getElementById('kpiNet').className = 'text-lg font-bold sm:text-xl ' + (bankBalance >= 0 ? 'text-emerald-400' : 'text-rose-400');
      document.getElementById('kpiIncomeSub').textContent = formatBaht(income);
      const ovNetBadge = document.getElementById('ovFinNetBadge');
      if (ovNetBadge) {
        ovNetBadge.textContent = `สุทธิ ${net >= 0 ? '+' : ''}${formatBaht(net)}`;
        ovNetBadge.className = 'rounded-full px-2.5 py-0.5 text-[11px] font-semibold ' + (net >= 0 ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300');
      }

      // Sync Health, Calendar, Tasks, Budgets, Auto-Bot Overview & Schedules
      renderSyncHealthStrip();
      renderOverviewCalendarAndTasks();
      renderBudgetsWidgets(txs);
      renderOverviewBotAndSchedules();

      // Health tab metrics + Overview Readiness/WHO mirror
      const hs = getActiveHealthSummary();
      const rd = hs.readiness || { score: null, grade: 'Unknown', label: 'รอซิงก์ Garmin' };
      const ovRdPill = document.getElementById('ovReadinessPill');
      if (ovRdPill) {
        const isRdAlert = hs.anomalyLevel === 'ALERT';
        ovRdPill.textContent = rd.score != null ? `Readiness ${rd.score}/100` : 'รอซิงก์ Garmin';
        ovRdPill.className = 'rounded-full px-2.5 py-0.5 text-[11px] font-semibold ' + (isRdAlert || rd.grade === 'Recovery' ? 'bg-rose-500/20 text-rose-300' : (rd.grade === 'Moderate' ? 'bg-amber-500/20 text-amber-300' : 'bg-teal-500/15 text-teal-300'));
      }
      const ovFit = hs.weeklyFitness || { intensityMin: 0, whoTargetMin: 150, progressPct: 0 };
      const ovWhoTxt = document.getElementById('ovWhoText');
      const ovWhoBar = document.getElementById('ovWhoBar');
      if (ovWhoTxt) ovWhoTxt.textContent = `${ovFit.intensityMin} / ${ovFit.whoTargetMin || 150} น. (${ovFit.progressPct}%)`;
      if (ovWhoBar) ovWhoBar.style.width = Math.min(100, Number(ovFit.progressPct || 0)) + '%';
      document.getElementById('hReadinessScore').textContent = rd.score != null ? String(rd.score) : '--';
      const badgeEl = document.getElementById('hReadinessBadge');
      const ringEl = document.getElementById('hReadinessRing');
      const isAlert = hs.anomalyLevel === 'ALERT';
      badgeEl.textContent = rd.grade || 'Unknown';
      badgeEl.className = 'rounded-full px-2.5 py-0.5 text-xs font-semibold ' + (isAlert || rd.grade === 'Recovery' ? 'bg-rose-500/20 text-rose-300' : (rd.grade === 'Moderate' ? 'bg-amber-500/20 text-amber-300' : 'bg-teal-500/20 text-teal-300'));
      ringEl.className = 'flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border-2 ' + (isAlert || rd.grade === 'Recovery' ? 'border-rose-500/60 bg-rose-500/15' : (rd.grade === 'Moderate' ? 'border-amber-500/60 bg-amber-500/15' : 'border-teal-500/50 bg-teal-500/15'));
      document.getElementById('hReadinessLabel').textContent = rd.label || '';
      const dH = hs.deltas && hs.deltas.hrvPct;
      const dR = hs.deltas && hs.deltas.rhrBpm;
      document.getElementById('hHrvDeltaChip').textContent = dH != null ? `HRV vs Base: ${dH >= 0 ? '+' : ''}${dH}%` : 'HRV vs Base: เก็บข้อมูล';
      document.getElementById('hRhrDeltaChip').textContent = dR != null ? `RHR vs Base: ${dR >= 0 ? '+' : ''}${dR} bpm` : 'RHR vs Base: เก็บข้อมูล';
      const debt = Number(hs.sleepDebt7d || 0);
      const debtChip = document.getElementById('hSleepDebtChip');
      debtChip.textContent = `หนี้นอน 7 วัน: ${debt.toFixed(1)} ชม.`;
      debtChip.className = 'rounded-md px-2 py-0.5 ' + (debt >= 5 ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-300');
      const fit = hs.weeklyFitness || { intensityMin: 0, whoTargetMin: 150, progressPct: 0 };
      document.getElementById('hWhoText').textContent = `${fit.intensityMin} / ${fit.whoTargetMin || 150} นาที (${fit.progressPct}%)`;
      document.getElementById('hWhoBar').style.width = Math.min(100, Number(fit.progressPct || 0)) + '%';
      document.getElementById('hWhoSub').textContent = `ออกกำลัง ${fit.activeDaysCount || 0} วันใน 7 วันล่าสุด (เป้า WHO 150 น.)`;
      const anomBanner = document.getElementById('hAnomalyBanner');
      if (hs.anomalyLevel && hs.anomalyLevel !== 'NONE' && hs.anomalies && hs.anomalies.length) {
        anomBanner.classList.remove('hidden');
        document.getElementById('hAnomalyText').textContent = (hs.anomalyLevel === 'ALERT' ? '🚨 เตือนป่วย/ล้าสะสม: ' : '👀 เฝ้าระวัง: ') + hs.anomalies.join(' • ');
      } else anomBanner.classList.add('hidden');

      const deeps = logs.map((l) => Number(l.deep_min)).filter((n) => n > 0);
      const rems = logs.map((l) => Number(l.rem_min)).filter((n) => n > 0);
      const hrvs = logs.map((l) => Number(l.hrv_ms)).filter((n) => n > 0);
      const latestLog = logs.length ? logs[logs.length - 1] : null;
      document.getElementById('hSleep').textContent = avgSleep;
      document.getElementById('hSleepSub').textContent = (deeps.length && rems.length) ? `Deep ${Math.round(deeps.reduce((a, b) => a + b, 0) / deeps.length)}m / REM ${Math.round(rems.reduce((a, b) => a + b, 0) / rems.length)}m` : 'Deep / REM: รอซิงก์';
      document.getElementById('hHrv').textContent = hrvs.length ? `${Math.round(hrvs.reduce((a, b) => a + b, 0) / hrvs.length)} ms` : '-';
      document.getElementById('hHrvSub').textContent = 'สถานะล่าสุด: ' + ((latestLog && latestLog.hrv_status) || '-');
      document.getElementById('hRhr').textContent = avgRhr;
      const validStresses = logs.filter((l) => l.stress_avg != null && l.stress_avg !== '').map((l) => Number(l.stress_avg)).filter((n) => !isNaN(n) && n >= 0);
      document.getElementById('hStressSub').textContent = 'ความเครียดเฉลี่ย: ' + (validStresses.length ? Math.round(validStresses.reduce((a, b) => a + b, 0) / validStresses.length) : '-');
      document.getElementById('hBb').textContent = avgBb === '-' ? '-' : `${avgBb} / 100`;
      document.getElementById('hSteps').textContent = 'ก้าวเฉลี่ย: ' + avgSteps;

      // Finance KPIs & tables
      const fBankEl = document.getElementById('fBankBalance');
      fBankEl.textContent = formatBahtExact(bankBalance);
      fBankEl.className = 'mt-0.5 text-2xl font-bold tracking-tight ' + (bankBalance >= 0 ? 'text-white' : 'text-rose-400');
      document.getElementById('fIncome').textContent = formatBahtExact(income);
      document.getElementById('fIncomeSub').textContent = incomeItems.length + ' รายการ';
      document.getElementById('fExpense').textContent = formatBahtExact(expense);
      document.getElementById('fExpenseSub').textContent = expenseItems.length + ' รายการ';
      document.getElementById('fNet').textContent = `${net >= 0 ? '+' : ''}${formatBahtExact(net)}`;
      document.getElementById('fNet').className = 'mt-1.5 text-xl font-bold sm:text-2xl ' + (net >= 0 ? 'text-sky-300' : 'text-rose-400');
      document.getElementById('fNetSub').textContent = state.financeMonth === 'all' ? 'รวมทุกเดือน' : 'ประจำเดือน ' + monthLabel;
      document.getElementById('fTopCat').textContent = topCatStat ? topCatStat.category : '-';
      document.getElementById('fTopCatSub').textContent = topCatStat ? `${topCatStat.count} รายการ • ${formatBahtExact(topCatStat.amount)}` : 'ยังไม่มีรายจ่าย';
      renderFinanceCatStats(catStats, expense, monthLabel);
      renderPaymentBreakdown(txs);

      const catSelect = document.getElementById('catFilter');
      const allCats = Array.from(new Set(txs.map((t) => t.category || 'อื่นๆ')));
      const prevCat = state.categoryFilter;
      catSelect.innerHTML = '<option value="all">ทุกหมวดหมู่</option>' + allCats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
      catSelect.value = allCats.includes(prevCat) ? prevCat : 'all';
      state.categoryFilter = catSelect.value;

      renderAutobotSection(state.data.botStatus || null, state.data.botDecisions || []);
      renderHealthTable(logs);
      renderTxTable(txs);
      renderActiveTabCharts();
      refreshIcons();
    }

    function switchTab(tabName) {
      if (!['overview', 'health', 'finance', 'autobot'].includes(tabName)) tabName = 'overview';
      state.activeTab = tabName;
      document.querySelectorAll('.tab-btn').forEach((btn) => {
        const active = btn.dataset.tab === tabName;
        btn.classList.toggle('tab-btn-active', active);
        btn.classList.toggle('bg-slate-900/90', !active);
        btn.classList.toggle('text-slate-300', !active);
      });
      document.querySelectorAll('.bottom-nav-btn').forEach((btn) => {
        const active = btn.dataset.tab === tabName;
        btn.classList.toggle('bottom-nav-active', active);
        btn.classList.toggle('text-slate-400', !active);
      });
      ['overview', 'health', 'finance', 'autobot'].forEach((t) => {
        document.getElementById('tab-' + t).classList.toggle('hidden', t !== tabName);
      });
      syncPeriodSelectVisibility();
      // Only re-render charts for the newly active tab (avoid full DOM/table rebuild!)
      renderActiveTabCharts();
      if (tabName === 'autobot' && state.data.botStatus) updateBotHeartbeatBanner(state.data.botStatus);
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
        if (!silent) showToast('กรุณากรอก URL และรหัสลับในเมนูตั้งค่าก่อนครับ');
        return;
      }
      if (state.isLoading) return;
      state.isLoading = true;
      const btn = document.getElementById('refreshBtn');
      const icon = document.getElementById('refreshIcon');
      const skel = document.getElementById('loadingSkeleton');
      if (btn) btn.disabled = true;
      if (icon) icon.classList.add('animate-spin');
      if (state.mode === 'demo' && skel && !silent) skel.classList.remove('hidden');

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
        hideErrorBanner();
        renderAll();
        if (!silent) showToast('อัปเดตข้อมูลจริงเรียบร้อย!');
      } catch (err) {
        const msg = err && err.name === 'AbortError'
          ? 'หมดเวลาเชื่อมต่อ (18 วิ)'
          : ('ดึงข้อมูลไม่สำเร็จ: ' + (err.message || 'ตรวจสอบ URL / สิทธิ์ Deploy'));
        if (state.mode === 'cached') showErrorBanner('ออฟไลน์: แสดงแคชล่าสุด (' + msg + ')');
        else showErrorBanner(msg);
        if (!silent) showToast(msg);
      } finally {
        clearTimeout(timeoutId);
        state.isLoading = false;
        if (btn) btn.disabled = false;
        if (icon) icon.classList.remove('animate-spin');
        if (skel) skel.classList.add('hidden');
      }
    }

    // Modal Helpers
    function openModal(id) {
      const m = document.getElementById(id);
      if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
    }
    function closeModal(id) {
      const m = document.getElementById(id);
      if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
    }
    function populateCategorySelects() {
      const opts = ALL_CATEGORIES.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
      ['qTxCategory', 'eTxCategory', 'bCategory'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = opts;
      });
    }

    function switchQuickTab(tab) {
      document.querySelectorAll('.qtab-btn').forEach((b) => {
        const act = b.dataset.quickTab === tab;
        b.className = 'qtab-btn rounded-lg px-2 py-1.5 text-xs font-semibold ' + (act ? 'bg-sky-500 text-slate-950' : 'text-slate-300 hover:text-white');
      });
      ['tx', 'task', 'event'].forEach((k) => {
        const f = document.getElementById('quick' + k.charAt(0).toUpperCase() + k.slice(1) + 'Form');
        if (f) f.classList.toggle('hidden', k !== tab);
      });
    }
    function openQuickModal(tab = 'tx') {
      document.getElementById('qTxDate').value = getTodayIso();
      document.getElementById('qTaskDate').value = getTodayIso();
      const now = new Date();
      now.setMinutes(0, 0, 0);
      now.setHours(now.getHours() + 1);
      const localIso = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}T${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
      document.getElementById('qEvStart').value = localIso(now);
      const end = new Date(now.getTime() + 3600000);
      document.getElementById('qEvEnd').value = localIso(end);
      switchQuickTab(tab);
      openModal('quickModal');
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

    function registerServiceWorkerWithUpdatePrompt() {
      if (!('serviceWorker' in navigator)) return;
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        if (reg.waiting) {
          state.swWaitingWorker = reg.waiting;
          const b = document.getElementById('swUpdateBanner');
          if (b) { b.classList.remove('hidden'); b.classList.add('flex'); }
        }
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              state.swWaitingWorker = nw;
              const b = document.getElementById('swUpdateBanner');
              if (b) { b.classList.remove('hidden'); b.classList.add('flex'); }
            }
          });
        });
      }).catch(() => {});
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (registerServiceWorkerWithUpdatePrompt._reloading) return;
        registerServiceWorkerWithUpdatePrompt._reloading = true;
        window.location.reload();
      });
    }

    function init() {
      populateCategorySelects();
      refreshIcons();

      state.apiUrl = safeGetStorage('flower_api_url');
      state.secret = safeGetStorage('flower_secret');
      const forceDemo = safeGetStorage('flower_force_demo') === '1';

      // Navigation tabs (desktop + mobile bottom nav + overview pillar jump buttons)
      document.querySelectorAll('.tab-btn, .bottom-nav-btn').forEach((btn) => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
      });
      document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
        btn.addEventListener('click', () => switchTab(btn.getAttribute('data-jump-tab')));
      });

      // Header controls
      document.getElementById('periodSelect').addEventListener('change', (e) => { state.period = e.target.value; renderAll(); });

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
        if (state.apiUrl && state.secret && state.mode !== 'demo') fetchLiveData();
        else if (state.apiUrl && state.secret && safeGetStorage('flower_force_demo') !== '1') fetchLiveData();
        else { renderAll(); showToast('รีเฟรชโหมดตัวอย่างแล้ว'); }
      });
      document.getElementById('errorRetryBtn').addEventListener('click', () => fetchLiveData());
      document.getElementById('swReloadBtn').addEventListener('click', () => {
        if (state.swWaitingWorker) state.swWaitingWorker.postMessage({ type: 'SKIP_WAITING' });
        else window.location.reload();
      });

      // Ask Flower command bar
      document.querySelectorAll('[data-ask-chip]').forEach((chip) => {
        chip.addEventListener('click', () => {
          document.getElementById('askFlowerInput').value = chip.getAttribute('data-ask-chip');
          document.getElementById('askFlowerForm').dispatchEvent(new Event('submit', { cancelable: true }));
        });
      });
      document.getElementById('askFlowerCloseBtn').addEventListener('click', () => document.getElementById('askFlowerReplyBox').classList.add('hidden'));
      document.getElementById('askFlowerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const input = document.getElementById('askFlowerInput');
        const text = input.value.trim();
        if (!text) return;
        const btn = document.getElementById('askFlowerBtn');
        const box = document.getElementById('askFlowerReplyBox');
        const replyEl = document.getElementById('askFlowerReplyText');
        btn.disabled = true;
        box.classList.remove('hidden');
        replyEl.textContent = 'Flower กำลังคิดและดำเนินการ...';
        const res = await sendDashboardAction('ask_flower', { text }, { timeoutMs: 45000 });
        btn.disabled = false;
        if (res.status === 'ok') {
          replyEl.textContent = res.reply || 'ดำเนินการเรียบร้อยครับ';
          input.value = '';
          if (!res.demo) fetchLiveData(true);
        } else {
          replyEl.textContent = 'เกิดข้อผิดพลาด: ' + (res.error || res.status);
        }
      });

      // Inline quick task add
      document.getElementById('inlineTaskForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const inp = document.getElementById('inlineTaskInput');
        const title = inp.value.trim();
        if (!title) return;
        const res = await sendDashboardAction('task_add', { title, priority: 'Medium', category: 'personal' });
        if (res.status === 'ok') {
          inp.value = '';
          showToast(res.queued ? `เก็บงานเข้าคิวออฟไลน์แล้ว (${res.queueCount})` : ('เพิ่มงานเรียบร้อย ✅' + (res.demo ? ' (ตัวอย่าง)' : '')));
          if (!res.demo && !res.queued) fetchLiveData(true); else renderAll();
        } else showToast('เพิ่มงานไม่สำเร็จ: ' + (res.error || res.status));
      });

      // Finance controls (NO full renderAll on search/filter!)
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
        downloadCsv(`flower_transactions_${state.financeMonth || 'all'}.csv`, ['วันที่', 'ประเภท', 'หมวดหมู่', 'รายการ', 'จำนวนเงิน', 'ช่องทาง', 'หมายเหตุ'], rows);
        showToast(`Export CSV รายรับ-รายจ่ายแล้ว (${rows.length} รายการ)`);
      });

      // Quick Action Sheet
      document.getElementById('fabQuickBtn').addEventListener('click', () => openQuickModal('tx'));
      document.querySelectorAll('[data-open-quick]').forEach((b) => b.addEventListener('click', () => openQuickModal(b.getAttribute('data-open-quick'))));
      document.getElementById('closeQuickBtn').addEventListener('click', () => closeModal('quickModal'));
      document.querySelectorAll('.qtab-btn').forEach((b) => b.addEventListener('click', () => switchQuickTab(b.dataset.quickTab)));

      document.querySelectorAll('.tx-type-btn').forEach((b) => {
        b.addEventListener('click', () => {
          state.quickTxType = b.dataset.txType;
          document.querySelectorAll('.tx-type-btn').forEach((x) => {
            const act = x.dataset.txType === state.quickTxType;
            x.className = 'tx-type-btn rounded-xl border py-2 text-xs font-semibold ' + (act ? (state.quickTxType === 'รายรับ' ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-200' : 'border-rose-500/50 bg-rose-500/20 text-rose-200') : 'border-slate-700 bg-slate-900 text-slate-300');
          });
        });
      });
      document.querySelectorAll('.ev-cat-btn').forEach((b) => {
        b.addEventListener('click', () => {
          state.quickEvCat = b.dataset.evCat;
          document.querySelectorAll('.ev-cat-btn').forEach((x) => {
            const act = x.dataset.evCat === state.quickEvCat;
            x.className = 'ev-cat-btn rounded-xl border py-2 text-[11px] font-semibold ' + (act ? (state.quickEvCat === 'work' ? 'border-blue-500/50 bg-blue-500/20 text-blue-200' : 'border-purple-500/50 bg-purple-500/20 text-purple-200') : 'border-slate-700 bg-slate-900 text-slate-300');
          });
        });
      });
      const updateQuickEvPriorityUi = () => {
        document.querySelectorAll('.ev-pri-btn').forEach((x) => {
          const act = x.dataset.evPri === state.quickEvPriority;
          x.className = 'ev-pri-btn rounded-xl border py-2 text-[11px] font-semibold ' + (act ? (state.quickEvPriority === 'high' ? 'border-amber-400/70 bg-gradient-to-r from-amber-500/25 to-rose-500/25 text-amber-200 shadow-lg shadow-amber-500/20' : 'border-slate-500/60 bg-slate-800/90 text-white') : 'border-slate-700 bg-slate-900 text-slate-300');
        });
      };
      document.querySelectorAll('.ev-pri-btn').forEach((b) => {
        b.addEventListener('click', () => {
          state.quickEvPriority = b.dataset.evPri;
          updateQuickEvPriorityUi();
        });
      });
      document.getElementById('quickTxForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
          date: document.getElementById('qTxDate').value || getTodayIso(),
          type: state.quickTxType,
          category: document.getElementById('qTxCategory').value,
          item: document.getElementById('qTxItem').value.trim(),
          amount: Number(document.getElementById('qTxAmount').value),
          payment: document.getElementById('qTxPayment').value,
          note: document.getElementById('qTxNote').value.trim(),
        };
        const r = await sendDashboardAction('tx_add', payload);
        if (r.status === 'ok') {
          closeModal('quickModal'); e.target.reset();
          showToast(r.queued ? `เก็บรายการเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : ('บันทึกรายการเรียบร้อย ✅' + (r.budget_warning ? ' • ' + r.budget_warning : '')));
          if (!r.demo && !r.queued) fetchLiveData(true); else renderAll();
        } else showToast('บันทึกไม่สำเร็จ: ' + (r.error || r.status));
      });
      document.getElementById('quickTaskForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
          title: document.getElementById('qTaskTitle').value.trim(),
          due_date: document.getElementById('qTaskDate').value,
          due_time: document.getElementById('qTaskTime').value,
          priority: document.getElementById('qTaskPriority').value,
          category: document.getElementById('qTaskCategory').value,
          notes: document.getElementById('qTaskNotes').value.trim(),
        };
        const r = await sendDashboardAction('task_add', payload);
        if (r.status === 'ok') {
          closeModal('quickModal'); e.target.reset();
          showToast(r.queued ? `เก็บงานเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : 'เพิ่มงานเรียบร้อย ✅');
          if (!r.demo && !r.queued) fetchLiveData(true); else renderAll();
        } else showToast('เพิ่มงานไม่สำเร็จ: ' + (r.error || r.status));
      });
      document.getElementById('quickEventForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const startRaw = document.getElementById('qEvStart').value;
        const endRaw = document.getElementById('qEvEnd').value;
        const payload = {
          title: document.getElementById('qEvTitle').value.trim(),
          start_time: startRaw ? startRaw + ':00+07:00' : '',
          end_time: endRaw ? endRaw + ':00+07:00' : '',
          category: state.quickEvCat,
          priority: state.quickEvPriority,
          description: document.getElementById('qEvDesc').value.trim(),
        };
        const r = await sendDashboardAction('event_add', payload);
        if (r.status === 'ok') {
          closeModal('quickModal'); e.target.reset();
          state.quickEvPriority = 'normal';
          updateQuickEvPriorityUi();
          showToast(r.queued ? `เก็บนัดหมายเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : (payload.priority === 'high' ? 'สร้างนัดสำคัญมากลง Calendar แล้ว 🚨' : 'สร้างนัดหมาย Calendar แล้ว 📅'));
          if (!r.demo && !r.queued) fetchLiveData(true); else renderAll();
        } else showToast('สร้างนัดไม่สำเร็จ: ' + (r.error || r.status));
      });
      // Edit Tx modal
      document.getElementById('closeEditTxBtn').addEventListener('click', () => closeModal('editTxModal'));
      document.getElementById('editTxForm').addEventListener('submit', async (e) => {
        e.preventDefault();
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
          closeModal('editTxModal'); showToast('แก้ไขรายการเรียบร้อย ✅');
          if (!r.demo) fetchLiveData(true); else renderAll();
        } else showToast('แก้ไขไม่สำเร็จ: ' + (r.error || r.status));
      });
      document.getElementById('deleteTxBtn').addEventListener('click', async () => {
        const row = Number(document.getElementById('eTxRow').value);
        if (!row || !confirm('ยืนยันลบรายการนี้ถาวร?')) return;
        const r = await sendDashboardAction('tx_delete', { row_number: row });
        if (r.status === 'ok') {
          closeModal('editTxModal'); showToast('ลบรายการแล้ว');
          if (!r.demo) fetchLiveData(true); else renderAll();
        } else showToast('ลบไม่สำเร็จ: ' + (r.error || r.status));
      });

      // Budget modal
      document.getElementById('openBudgetModalBtn').addEventListener('click', () => openModal('budgetModal'));
      document.getElementById('closeBudgetBtn').addEventListener('click', () => closeModal('budgetModal'));
      document.getElementById('budgetForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const r = await sendDashboardAction('budget_upsert', {
          category: document.getElementById('bCategory').value,
          monthly_limit: Number(document.getElementById('bLimit').value),
        });
        if (r.status === 'ok') {
          closeModal('budgetModal');
          showToast(r.queued ? `เก็บเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : 'บันทึกงบประมาณแล้ว ✅');
          if (!r.demo && !r.queued) fetchLiveData(true); else renderAll();
        } else showToast('บันทึกไม่สำเร็จ: ' + (r.error || r.status));
      });

      // Recurring Bill modal
      const rCatSel = document.getElementById('rCategory');
      if (rCatSel) {
        rCatSel.innerHTML = ALL_CATEGORIES.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
      }
      const openRecBtn = document.getElementById('openRecurringModalBtn');
      if (openRecBtn) openRecBtn.addEventListener('click', () => openModal('recurringModal'));
      const closeRecBtn = document.getElementById('closeRecurringBtn');
      if (closeRecBtn) closeRecBtn.addEventListener('click', () => closeModal('recurringModal'));
      const recForm = document.getElementById('recurringForm');
      if (recForm) {
        recForm.addEventListener('submit', async (e) => {
          e.preventDefault();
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
            showToast(r.queued ? `เก็บเข้าคิวออฟไลน์แล้ว (${r.queueCount})` : 'บันทึกบิลประจำแล้ว ✅');
            if (!r.demo && !r.queued) fetchLiveData(true); else renderAll();
          } else showToast('บันทึกไม่สำเร็จ: ' + (r.error || r.status));
        });
      }

      // Offline Queue sync & Online auto-flush
      const oqBtn = document.getElementById('offlineQueueBtn');
      if (oqBtn) oqBtn.addEventListener('click', () => flushOfflineQueue(false));
      window.addEventListener('online', () => flushOfflineQueue(false));

      // Manual Drive Backup button inside Settings
      const bkBtn = document.getElementById('backupDriveBtn');
      if (bkBtn) {
        bkBtn.addEventListener('click', async () => {
          bkBtn.disabled = true;
          bkBtn.textContent = 'กำลังสำรอง...';
          const r = await sendDashboardAction('backup_now', {});
          bkBtn.disabled = false;
          bkBtn.textContent = 'สำรองข้อมูลตอนนี้';
          if (r.status === 'ok') {
            showToast(`สำรองข้อมูลลง Drive แล้ว (${r.file_name || 'JSON'}) ✅`);
            if (!r.demo) fetchLiveData(true);
          } else showToast('สำรองข้อมูลไม่สำเร็จ: ' + (r.error || r.status));
        });
      }

      // Auto-Bot controls
      document.getElementById('botAutoRefreshToggle').addEventListener('change', setupBotTimers);
      document.querySelectorAll('[data-bot-cmd]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const action = btn.getAttribute('data-bot-cmd');
          if (!confirm(`ยืนยันส่งคำสั่ง "${action}" ไปยัง XAU Auto-Bot?`)) return;
          const r = await sendDashboardAction('bot_command', { action, confirm: true });
          if (r.status === 'ok') {
            showToast(`ส่งคำสั่ง ${action} แล้ว (บอทจะรับในรอบถัดไป)`);
            if (!r.demo) fetchLiveData(true); else renderAll();
          } else showToast(r.message || r.error || r.status);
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
        showToast('สลับเป็นโหมดตัวอย่างแล้ว (รีโหลดก็จะยังอยู่โหมดนี้)');
      });
      document.getElementById('saveConnectBtn').addEventListener('click', () => {
        const url = document.getElementById('inputApiUrl').value.trim();
        const sec = document.getElementById('inputSecret').value.trim();
        if (!isValidAppsScriptUrl(url)) {
          showToast('URL ไม่ถูกต้อง ต้องเป็น https://script.google.com/.../exec');
          return;
        }
        if (!sec) { showToast('กรุณากรอกรหัสลับ'); return; }
        state.apiUrl = url;
        state.secret = sec;
        safeSetStorage('flower_api_url', url);
        safeSetStorage('flower_secret', sec);
        safeRemoveStorage('flower_force_demo');
        closeModal('settingsModal');
        fetchLiveData();
      });
      document.getElementById('logoutClearBtn').addEventListener('click', () => {
        if (!confirm('ลบ URL, รหัสลับ และแคชข้อมูลทั้งหมดออกจากเบราว์เซอร์เครื่องนี้?')) return;
        ['flower_api_url', 'flower_secret', 'flower_last_live_snapshot', 'flower_force_demo'].forEach(safeRemoveStorage);
        if (window.FlowerOfflineQueue) window.FlowerOfflineQueue.clear();
        updateOfflineQueueUI();
        state.apiUrl = ''; state.secret = ''; state.mode = 'demo'; state.data = cloneJson(DEMO_DATA);
        hideErrorBanner();
        closeModal('settingsModal');
        renderAll();
        showToast('ล้างข้อมูลและออกจากระบบเรียบร้อยแล้ว');
      });

      // Backdrop & ESC close for all modals
      ['quickModal', 'editTxModal', 'budgetModal', 'recurringModal', 'settingsModal'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', (e) => { if (e.target.id === id) closeModal(id); });
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          ['quickModal', 'editTxModal', 'budgetModal', 'recurringModal', 'settingsModal'].forEach(closeModal);
        }
      });

      // Register SW with update prompt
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
            }
          } catch (e) {}
        }
      }

      renderAll();
      if (state.apiUrl && state.secret && !forceDemo) {
        flushOfflineQueue(true);
        fetchLiveData();
      }
    }

    window.addEventListener('DOMContentLoaded', init);
