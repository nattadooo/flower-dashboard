/**
 * app.js — Charts, 2-Stage Live Fetcher, Modals, Ask Flower Concierge, Command Palette & App Lifecycle
 */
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

async function fetchLiveDetailsStage_(prevDetailsVer, hasLocalDetails) {
  if (!state.apiUrl || !state.secret) return;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 18000);
  try {
    const res = await fetch(state.apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        source: 'dashboard',
        secret: state.secret,
        scope: 'details',
        tx_limit: 300,
        client_cache_version: prevDetailsVer || undefined,
        allow_not_modified: Boolean(hasLocalDetails && prevDetailsVer),
      }),
      signal: controller.signal,
    });
    if (!res.ok) return;
    const det = await res.json();
    if (det.status === 'not_modified') {
      state.detailsCacheVersion = det.cacheVersion || prevDetailsVer;
      return;
    }
    if (det.status !== 'ok') return;
    state.data = Object.assign({}, state.data, {
      lifeLogs: Array.isArray(det.lifeLogs) ? det.lifeLogs : (state.data.lifeLogs || []),
      lifeLogsPartial: false,
      transactions: Array.isArray(det.transactions) ? det.transactions : (state.data.transactions || []),
      transactionsTotalCount: det.transactionsTotalCount != null ? det.transactionsTotalCount : state.data.transactionsTotalCount,
      trades: Array.isArray(det.trades) ? det.trades : (state.data.trades || []),
      openTrades: Array.isArray(det.openTrades) ? det.openTrades : (state.data.openTrades || []),
      botDecisions: Array.isArray(det.botDecisions) ? det.botDecisions : (state.data.botDecisions || []),
      botEquityHistory: Array.isArray(det.botEquityHistory) ? det.botEquityHistory : (state.data.botEquityHistory || []),
      backtestReport: det.backtestReport !== undefined ? det.backtestReport : state.data.backtestReport,
      backtestReports: det.backtestReports !== undefined ? det.backtestReports : state.data.backtestReports,
      cacheVersion: det.cacheVersion || state.data.cacheVersion,
    });
    state.detailsCacheVersion = det.cacheVersion || state.data.cacheVersion || null;
    safeSetStorage('flower_last_live_snapshot', JSON.stringify(state.data));
    replayOfflineQueueLocally();
    renderAll();
  } catch (e) {
    // Background stage failure is non-fatal; Stage 1 Core data is already visible
  } finally {
    clearTimeout(timeoutId);
  }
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

  const prevData = state.mode === 'demo' ? {} : (state.data || {});
  const prevDetailsVer = state.detailsCacheVersion || prevData.cacheVersion || null;
  const hasLocalDetails = Array.isArray(prevData.transactions) && prevData.transactions.length > 0 && !prevData.lifeLogsPartial;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 16000);
  try {
    // Stage 1: Fast Core payload (skips heavy historical tables for rapid first paint)
    const res = await fetch(state.apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ source: 'dashboard', secret: state.secret, scope: 'core', tx_limit: 300 }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    if (json.status !== 'ok') throw new Error(json.error || json.status);
    state.mode = 'live';
    if (json.scope === 'core') {
      // Merge Stage 1 Core over preserved Stage 2 details while background fetch refreshes them
      state.data = Object.assign(
        {
          transactions: Array.isArray(prevData.transactions) ? prevData.transactions : [],
          trades: Array.isArray(prevData.trades) ? prevData.trades : [],
          openTrades: Array.isArray(prevData.openTrades) ? prevData.openTrades : [],
          botDecisions: Array.isArray(prevData.botDecisions) ? prevData.botDecisions : [],
          botEquityHistory: Array.isArray(prevData.botEquityHistory) ? prevData.botEquityHistory : [],
          backtestReport: prevData.backtestReport || null,
          backtestReports: prevData.backtestReports || {},
        },
        json,
        {
          lifeLogs: (hasLocalDetails && Array.isArray(prevData.lifeLogs) && prevData.lifeLogs.length > (json.lifeLogs || []).length)
            ? prevData.lifeLogs
            : (json.lifeLogs || []),
        }
      );
    } else {
      // Backwards-compatible full snapshot fallback
      state.data = json;
      state.detailsCacheVersion = json.cacheVersion || null;
    }
    safeRemoveStorage('flower_force_demo');
    safeSetStorage('flower_last_live_snapshot', JSON.stringify(state.data));
    replayOfflineQueueLocally();
    hideErrorBanner();
    if (showInitialSkeleton) setInitialLoading(false);
    renderAll();
    if (!silent) showToast('อัปเดตข้อมูลจริงเรียบร้อย!', { type: 'success' });

    // Stage 2: Lazy background fetch for full historical tables & charts
    if (json.scope === 'core') {
      fetchLiveDetailsStage_(prevDetailsVer, hasLocalDetails);
    }
  } catch (err) {
    const msg = err && err.name === 'AbortError'
      ? 'หมดเวลาเชื่อมต่อ (16 วิ)'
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

  // Auto-Bot auto-refresh toggle (Read-Only 100%)
  document.getElementById('botAutoRefreshToggle').addEventListener('change', setupBotTimers);

  // Inline AI Long-Term Memory Manager form
  const inlineMemForm = document.getElementById('inlineMemoryForm');
  if (inlineMemForm) {
    inlineMemForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const factInp = document.getElementById('inlineMemoryInput');
      const catSel = document.getElementById('inlineMemoryCat');
      const fact = factInp ? factInp.value.trim() : '';
      const category = catSel ? catSel.value : 'general';
      if (!fact || fact.length < 4) {
        showToast('กรุณาพิมพ์ข้อความความจำอย่างน้อย 4 ตัวอักษร', { type: 'warn' });
        return;
      }
      if (factInp) factInp.value = '';
      await sendOptimisticAction('memory_add', { category, fact }, {
        toastSuccess: 'บันทึกความจำให้ Flower แล้ว 🧠',
        silentRefresh: true,
      });
    });
  }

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

