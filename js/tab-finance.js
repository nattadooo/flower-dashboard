/**
 * tab-finance.js — Payday-Cycle Budgets, Recurring Bills, Category Stats, Payment Breakdown & Transactions Table
 */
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
