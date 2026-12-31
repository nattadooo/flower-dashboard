'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { DEMO_SNAPSHOT } from '@/lib/demo-data';
import { mapBotLiveRowToStatus, type BotLiveRow } from '@/lib/bot-mapper';
import {
  clearOfflineQueue,
  enqueueOfflineAction,
  flushOfflineQueue,
  isQueueableAction,
  loadOfflineQueue,
  removeOfflineAction,
  type QueuedActionItem,
} from '@/lib/offline-queue';
import { getSupabaseBrowserClient } from '@/lib/supabase-browser';
import type { FlowerSnapshot, ThemeMode } from '@/types/flower';

export interface ToastNotice {
  id: string;
  message: string;
  tone?: 'default' | 'success' | 'error' | 'warn';
}

export function useFlowerData() {
  const [data, setData] = useState<FlowerSnapshot>(DEMO_SNAPSHOT);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [realtimeState, setRealtimeState] = useState<'connecting' | 'live' | 'standby'>('standby');
  const [lastRealtimeAt, setLastRealtimeAt] = useState<string | null>(null);
  const [stealth, setStealth] = useState<boolean>(false);
  const [theme, setTheme] = useState<ThemeMode>('system');
  const [offlineQueue, setOfflineQueue] = useState<QueuedActionItem[]>([]);
  const [toasts, setToasts] = useState<ToastNotice[]>([]);
  const mountedRef = useRef(true);

  const pushToast = useCallback((message: string, tone: ToastNotice['tone'] = 'default') => {
    const id = `T_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  // Apply adaptive theme class to <html>
  const applyTheme = useCallback((mode: ThemeMode) => {
    if (typeof window === 'undefined') return;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = mode === 'system' ? (prefersDark ? 'dark' : 'light') : mode;
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.classList.toggle('dark', resolved === 'dark');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', resolved === 'dark' ? '#09090B' : '#F7F8FA');
    }
  }, []);

  const updateTheme = useCallback(
    (next: ThemeMode) => {
      setTheme(next);
      try {
        window.localStorage.setItem('flower_bento_theme', next);
      } catch {}
      applyTheme(next);
    },
    [applyTheme]
  );

  const toggleStealth = useCallback(() => {
    setStealth((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('flower_stealth_mode', next ? '1' : '0');
      } catch {}
      return next;
    });
  }, []);

  const fetchDashboard = useCallback(
    async (opts?: { fresh?: boolean; silent?: boolean }) => {
      const fresh = Boolean(opts?.fresh);
      const silent = Boolean(opts?.silent);
      if (!silent) setRefreshing(true);

      try {
        const res = await fetch(`/api/dashboard?scope=full&fresh=${fresh ? '1' : '0'}`, {
          cache: 'no-store',
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as FlowerSnapshot;
        if (mountedRef.current && json && json.status !== 'error') {
          setData(json);
          // If we got instant Supabase cache on initial open, silently fetch live GAS once
          if (!fresh && json.dataSource === 'supabase_cache') {
            fetch('/api/dashboard?scope=full&fresh=1', { cache: 'no-store' })
              .then((r) => (r.ok ? r.json() : null))
              .then((freshJson: FlowerSnapshot | null) => {
                if (mountedRef.current && freshJson && freshJson.status !== 'error') {
                  setData(freshJson);
                }
              })
              .catch(() => {});
          }
        }
      } catch (err) {
        if (!silent) {
          pushToast(
            err instanceof Error ? `โหลดข้อมูลไม่สำเร็จ: ${err.message}` : 'เชื่อมต่อไม่สำเร็จ',
            'error'
          );
        }
      } finally {
        if (mountedRef.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [pushToast]
  );

  const dispatchAction = useCallback(
    async (
      action: string,
      payload: Record<string, unknown> = {},
      options?: { silentToast?: boolean; skipRefresh?: boolean; skipQueue?: boolean }
    ): Promise<{ ok: boolean; data?: Record<string, unknown>; queued?: boolean; networkError?: boolean }> => {
      // Offline check before firing
      if (
        !options?.skipQueue &&
        typeof navigator !== 'undefined' &&
        navigator.onLine === false &&
        isQueueableAction(action)
      ) {
        const q = enqueueOfflineAction(action, payload);
        setOfflineQueue(loadOfflineQueue());
        pushToast(`ออฟไลน์อยู่ — บันทึกลงคิวรอซิงก์ (${q.count})`, 'warn');
        return { ok: true, queued: true };
      }

      try {
        const res = await fetch('/api/action', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action, payload }),
        });
        const json = (await res.json()) as Record<string, unknown>;
        if (!res.ok || json.status === 'error') {
          const msg = String(json.error || `Action failed (${res.status})`);
          if (!options?.silentToast) pushToast(msg, 'error');
          return { ok: false, data: json };
        }

        if (!options?.skipRefresh && action !== 'ask_flower' && action !== 'ping') {
          void fetchDashboard({ fresh: true, silent: true });
        }
        return { ok: true, data: json };
      } catch {
        if (!options?.skipQueue && isQueueableAction(action)) {
          const q = enqueueOfflineAction(action, payload);
          setOfflineQueue(loadOfflineQueue());
          pushToast(`เครือข่ายขัดข้อง — เก็บลงคิวออฟไลน์แล้ว (${q.count})`, 'warn');
          return { ok: true, queued: true, networkError: true };
        }
        if (!options?.silentToast) pushToast('เชื่อมต่อเซิร์ฟเวอร์ไม่ได้', 'error');
        return { ok: false, networkError: true };
      }
    },
    [fetchDashboard, pushToast]
  );

  const syncOfflineQueue = useCallback(async () => {
    const res = await flushOfflineQueue(async (action, payload) => {
      const r = await dispatchAction(action, payload, {
        silentToast: true,
        skipRefresh: true,
        skipQueue: true,
      });
      return { ok: r.ok, networkError: r.networkError };
    });
    setOfflineQueue(loadOfflineQueue());
    if (res.flushed > 0) {
      pushToast(`ซิงก์รายการออฟไลน์สำเร็จ ${res.flushed} รายการ`, 'success');
      void fetchDashboard({ fresh: true, silent: true });
    }
  }, [dispatchAction, fetchDashboard, pushToast]);

  const removeQueuedItem = useCallback((id: string) => {
    setOfflineQueue(removeOfflineAction(id));
  }, []);

  const clearQueuedItems = useCallback(() => {
    clearOfflineQueue();
    setOfflineQueue([]);
  }, []);

  // Init theme, stealth, offline queue, initial data load, and SW registration
  useEffect(() => {
    mountedRef.current = true;
    try {
      const savedTheme = (window.localStorage.getItem('flower_bento_theme') as ThemeMode) || 'system';
      setTheme(savedTheme);
      applyTheme(savedTheme);
      setStealth(window.localStorage.getItem('flower_stealth_mode') === '1');
    } catch {}

    setOfflineQueue(loadOfflineQueue());
    void fetchDashboard({ fresh: false, silent: false });

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onMediaChange = () => {
      const current = (window.localStorage.getItem('flower_bento_theme') as ThemeMode) || 'system';
      if (current === 'system') applyTheme('system');
    };
    mq.addEventListener('change', onMediaChange);

    const onOnline = () => {
      void syncOfflineQueue();
    };
    window.addEventListener('online', onOnline);

    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    return () => {
      mountedRef.current = false;
      mq.removeEventListener('change', onMediaChange);
      window.removeEventListener('online', onOnline);
    };
  }, [applyTheme, fetchDashboard, syncOfflineQueue]);

  // Supabase Realtime WebSocket subscription on sanitized bot_live_status
  useEffect(() => {
    const sb = getSupabaseBrowserClient();
    if (!sb) {
      setRealtimeState('standby');
      return;
    }

    setRealtimeState('connecting');
    const channel = sb
      .channel('flower-bot-live')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'bot_live_status',
          filter: 'id=eq.primary',
        },
        (payload) => {
          const nextRow = payload.new as BotLiveRow | undefined;
          const mapped = mapBotLiveRowToStatus(nextRow);
          if (!mapped) return;
          setLastRealtimeAt(
            new Intl.DateTimeFormat('th-TH', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false,
            }).format(new Date())
          );
          setData((prev) => ({
            ...prev,
            botStatus: {
              ...(prev.botStatus || {}),
              ...mapped,
            },
          }));
        }
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          setRealtimeState('live');
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setRealtimeState('standby');
        }
      });

    return () => {
      void sb.removeChannel(channel);
    };
  }, []);

  return {
    data,
    setData,
    loading,
    refreshing,
    realtimeState,
    lastRealtimeAt,
    stealth,
    toggleStealth,
    theme,
    updateTheme,
    offlineQueue,
    syncOfflineQueue,
    removeQueuedItem,
    clearQueuedItems,
    toasts,
    pushToast,
    fetchDashboard,
    dispatchAction,
  };
}
