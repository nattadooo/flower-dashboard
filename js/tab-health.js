/**
 * tab-health.js — Garmin Health Intelligence, Doctor Daily Summary & Biometrics History Table
 */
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
