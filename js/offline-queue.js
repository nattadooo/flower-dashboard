/**
 * offline-queue.js — Persistent Offline Write Queue for Flower Dashboard PWA
 * Queues mutating dashboard_action calls when offline/network-unreachable and auto-flushes FIFO when online.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'flower_offline_write_queue_v1';
  const QUEUEABLE_ACTIONS = new Set([
    'tx_add',
    'tx_update',
    'tx_delete',
    'task_add',
    'task_update',
    'task_toggle',
    'task_delete',
    'event_add',
    'event_delete',
    'budget_upsert',
    'recurring_upsert',
    'recurring_toggle',
    'recurring_pay',
    'recurring_delete',
    'memory_add',
    'memory_delete',
  ]);

  function loadQueue() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveQueue(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify((list || []).slice(-100)));
    } catch (e) {}
  }

  function isQueueable(action) {
    return QUEUEABLE_ACTIONS.has(String(action || '').trim().toLowerCase());
  }

  function enqueue(action, payload) {
    const q = loadQueue();
    const item = {
      id: 'OQ_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      action: String(action || '').trim().toLowerCase(),
      payload: payload && typeof payload === 'object' ? payload : {},
      queuedAt: new Date().toISOString(),
    };
    q.push(item);
    saveQueue(q);
    return { queued: true, item, count: q.length };
  }

  function getCount() {
    return loadQueue().length;
  }

  function removeById(id) {
    if (!id) return false;
    const q = loadQueue();
    const target = String(id);
    const next = q.filter((item) => String(item && item.id) !== target);
    if (next.length === q.length) return false;
    saveQueue(next);
    return true;
  }

  function clear() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  async function flush(senderFn) {
    const q = loadQueue();
    if (!q.length) return { flushed: 0, remaining: 0, failed: 0 };
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return { flushed: 0, remaining: q.length, failed: 0, offline: true };
    }

    let flushed = 0;
    const remaining = [];
    let stopOnNetworkError = false;

    for (let i = 0; i < q.length; i++) {
      const item = q[i];
      if (stopOnNetworkError) {
        remaining.push(item);
        continue;
      }
      try {
        const res = await senderFn(item.action, item.payload, { skipOfflineQueue: true });
        if (res && res.status === 'ok') {
          flushed++;
        } else if (res && res._networkError) {
          remaining.push(item);
          stopOnNetworkError = true;
        } else {
          // Drop permanent validation error so queue doesn't block forever
          console.warn('Dropped rejected offline queue item:', item, res);
        }
      } catch (err) {
        remaining.push(item);
        stopOnNetworkError = true;
      }
    }

    saveQueue(remaining);
    return { flushed, remaining: remaining.length, failed: remaining.length };
  }

  global.FlowerOfflineQueue = {
    STORAGE_KEY,
    isQueueable,
    enqueue,
    loadQueue,
    removeById,
    getCount,
    clear,
    flush,
  };
})(window);
