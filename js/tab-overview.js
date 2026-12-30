/**
 * tab-overview.js — Overview Hub, Sync Health Strip, Cross-Domain Radar, UserMemory Manager, Calendar & Tasks
 */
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

function renderCrossDomainRadarStrip() {
  const wrap = document.getElementById('crossDomainRadarStrip');
  if (!wrap) return;
  const radarAlerts = Array.isArray(state.data && state.data.crossDomainAlerts) ? state.data.crossDomainAlerts : [];
  const syncAlerts = Array.isArray(state.data && state.data.syncHealth && state.data.syncHealth.sync_alerts)
    ? state.data.syncHealth.sync_alerts
    : [];
  const combined = radarAlerts.concat(syncAlerts).slice(0, 4);
  if (!combined.length) {
    wrap.classList.add('hidden');
    wrap.innerHTML = '';
    return;
  }
  wrap.classList.remove('hidden');
  const hasHigh = combined.some((a) => a.severity === 'high');
  wrap.innerHTML = `
    <div class="glass-card rounded-2xl border ${hasHigh ? 'border-rose-500/40 bg-rose-950/20' : 'border-amber-500/35 bg-amber-950/15'} px-3.5 py-2.5">
      <div class="mb-1.5 flex items-center justify-between gap-2">
        <div class="flex items-center gap-1.5 text-xs font-bold ${hasHigh ? 'text-rose-300' : 'text-amber-300'}">
          <i data-lucide="radar" class="h-3.5 w-3.5"></i>
          <span>Proactive Risk &amp; Sync Radar (${combined.length})</span>
        </div>
        <span class="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10.5px] text-slate-400">0 Push</span>
      </div>
      <div class="space-y-1">
        ${combined.map((a) => `
          <div class="flex items-start gap-1.5 text-xs leading-snug ${a.severity === 'high' ? 'text-rose-200' : 'text-slate-200'}">
            <span class="mt-0.5 shrink-0">${a.severity === 'high' ? '🔴' : '🟡'}</span>
            <span>${escapeHtml(a.message || '')}</span>
          </div>`).join('')}
      </div>
    </div>`;
  refreshIcons(wrap);
}

function renderUserMemoryCard() {
  const listEl = document.getElementById('ovMemoryList');
  const countEl = document.getElementById('ovMemoryCount');
  if (!listEl) return;
  const mems = Array.isArray(state.data && state.data.userMemories) ? state.data.userMemories : [];
  if (countEl) countEl.textContent = `${mems.length} ข้อ`;
  if (!mems.length) {
    listEl.innerHTML = '<p class="py-2 text-center text-xs text-slate-500">ยังไม่มีความจำระยะยาว — พิมพ์เพิ่มด้านบนหรือคุยกับ Flower ใน LINE ได้เลยครับ</p>';
    return;
  }
  const catColors = {
    goal: 'bg-emerald-500/15 text-emerald-300',
    finance: 'bg-amber-500/15 text-amber-300',
    health: 'bg-teal-500/15 text-teal-300',
    routine: 'bg-sky-500/15 text-sky-300',
    preference: 'bg-violet-500/15 text-violet-300',
    general: 'bg-slate-700/60 text-slate-300',
  };
  listEl.innerHTML = mems.slice().reverse().slice(0, 20).map((m) => {
    const cCls = catColors[m.category] || catColors.general;
    const isAuto = m.source === 'auto';
    return `
      <div class="flex items-start justify-between gap-2 py-2 first:pt-0.5 last:pb-0.5">
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase ${cCls}">${escapeHtml(m.category || 'general')}</span>
            <span class="rounded-md px-1.5 py-0.5 text-[10px] ${isAuto ? 'bg-indigo-500/15 text-indigo-300' : 'bg-slate-800 text-slate-400'}">${isAuto ? 'Auto' : 'Manual'}</span>
            ${m._pendingSync ? '<span class="text-[10px] text-amber-400">รอซิงก์</span>' : ''}
          </div>
          <p class="mt-1 text-xs leading-snug text-slate-200">${escapeHtml(m.fact || '')}</p>
        </div>
        <button type="button" data-del-mem="${escapeHtml(m.memory_id || '')}" title="ลบความจำนี้" class="shrink-0 rounded-lg p-1 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300">
          <i data-lucide="trash-2" class="h-3.5 w-3.5"></i>
        </button>
      </div>`;
  }).join('');
  listEl.querySelectorAll('[data-del-mem]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const memId = btn.getAttribute('data-del-mem');
      if (!memId) return;
      await sendOptimisticAction('memory_delete', { memory_id: memId }, {
        toastSuccess: 'ลบความจำเรียบร้อย 🗑️',
        silentRefresh: true,
      });
    });
  });
  refreshIcons(listEl);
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
  renderCrossDomainRadarStrip();
  renderOverviewCalendarAndTasks();
  renderBudgetsWidgets(ctx.txs);
  renderOverviewBotAndSchedules();
  renderOverviewSparklines(ctx.logs, ctx.allTxs, state.data && state.data.botStatus);
  renderUserMemoryCard();
  state.dirtyTabs.overview = false;
  refreshIcons(document.getElementById('tab-overview'));
}
