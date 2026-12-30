/**
 * tab-autobot.js — 4-Sleeve Structural Desk Read-Only Monitor, 24h Timeline, Equity Analytics & Decisions
 */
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

function renderAutobotSection(bot, decisions) {
  const badge = document.getElementById('botLiveBadge');
  const modeBadge = document.getElementById('botModeBadge');

  if (!bot) {
    if (badge) { badge.className = 'inline-flex rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-bold text-slate-400'; badge.textContent = '● OFFLINE'; }
    if (modeBadge) modeBadge.classList.add('hidden');
    render24hTimeline(null);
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

function renderAutobotTab() {
  renderAutobotSection(state.data.botStatus || null, state.data.botDecisions || []);
  state.dirtyTabs.autobot = false;
  refreshIcons(document.getElementById('tab-autobot'));
}
