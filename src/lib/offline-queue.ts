export interface QueuedActionItem {
  id: string;
  action: string;
  payload: Record<string, unknown>;
  queuedAt: string;
}

const STORAGE_KEY = 'flower_offline_write_queue_v2';

// High-risk / real-time actions (bot_command, backup_now, ask_flower, tx_reconcile) are intentionally excluded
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

export function isQueueableAction(action: string): boolean {
  return QUEUEABLE_ACTIONS.has(String(action || '').trim().toLowerCase());
}

export function loadOfflineQueue(): QueuedActionItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOfflineQueue(items: QueuedActionItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(-100)));
  } catch {}
}

export function enqueueOfflineAction(
  action: string,
  payload: Record<string, unknown>
): { item: QueuedActionItem; count: number } {
  const list = loadOfflineQueue();
  const item: QueuedActionItem = {
    id: `OQ_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    action: String(action).trim().toLowerCase(),
    payload,
    queuedAt: new Date().toISOString(),
  };
  list.push(item);
  saveOfflineQueue(list);
  return { item, count: list.length };
}

export function removeOfflineAction(id: string): QueuedActionItem[] {
  const next = loadOfflineQueue().filter((x) => x.id !== id);
  saveOfflineQueue(next);
  return next;
}

export function clearOfflineQueue(): void {
  saveOfflineQueue([]);
}

export async function flushOfflineQueue(
  sender: (action: string, payload: Record<string, unknown>) => Promise<{ ok: boolean; networkError?: boolean }>
): Promise<{ flushed: number; remaining: number }> {
  const list = loadOfflineQueue();
  if (!list.length) return { flushed: 0, remaining: 0 };
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { flushed: 0, remaining: list.length };
  }

  let flushed = 0;
  const remaining: QueuedActionItem[] = [];
  let stop = false;

  for (const item of list) {
    if (stop) {
      remaining.push(item);
      continue;
    }
    try {
      const res = await sender(item.action, item.payload);
      if (res.ok) {
        flushed++;
      } else if (res.networkError) {
        remaining.push(item);
        stop = true;
      }
    } catch {
      remaining.push(item);
      stop = true;
    }
  }

  saveOfflineQueue(remaining);
  return { flushed, remaining: remaining.length };
}
