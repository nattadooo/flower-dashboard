'use client';

import { useEffect, useState } from 'react';
import {
  Activity,
  Bot,
  CloudUpload,
  Download,
  Eye,
  EyeOff,
  LayoutGrid,
  Monitor,
  Moon,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Sun,
  Wallet,
  X,
} from 'lucide-react';
import { useFlowerData } from '@/hooks/useFlowerData';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';
import { evaluateBotLiveHealth } from '@/lib/bot-status';
import { OverviewTab } from '@/components/tabs/OverviewTab';
import { FinanceTab } from '@/components/tabs/FinanceTab';
import { HealthTab } from '@/components/tabs/HealthTab';
import { AutoBotTab } from '@/components/tabs/AutoBotTab';
import { QuickAddModal } from '@/components/modals/QuickAddModal';
import { AskFlowerDrawer } from '@/components/modals/AskFlowerDrawer';
import { CommandPalette } from '@/components/modals/CommandPalette';
import type { TabId, ThemeMode, TransactionItem } from '@/types/flower';

const NAV_ITEMS: Array<{ id: TabId; label: string; short: string; icon: typeof LayoutGrid }> = [
  { id: 'overview', label: 'ภาพรวมวันนี้', short: 'ภาพรวม', icon: LayoutGrid },
  { id: 'finance', label: 'การเงิน & งบ', short: 'การเงิน', icon: Wallet },
  { id: 'health', label: 'สุขภาพ Garmin', short: 'สุขภาพ', icon: Activity },
  { id: 'autobot', label: 'Auto-Bot สด', short: 'Auto-Bot', icon: Bot },
];

export function CommandCenter() {
  const {
    data,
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
    toasts,
    pushToast,
    fetchDashboard,
    dispatchAction,
  } = useFlowerData();

  const { canNativeInstall, isStandalone, triggerInstall } = useInstallPrompt();

  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [quickAddMode, setQuickAddMode] = useState<'tx' | 'task' | 'event'>('tx');
  const [editingTx, setEditingTx] = useState<TransactionItem | null>(null);
  const [askOpen, setAskOpen] = useState(false);
  const [askPreset, setAskPreset] = useState<string | undefined>(undefined);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [installHelpOpen, setInstallHelpOpen] = useState(false);
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
    const id = setInterval(() => setNowMs(Date.now()), 15_000);
    return () => clearInterval(id);
  }, []);

  const botPower = evaluateBotLiveHealth(
    data.botStatus,
    data.syncHealth,
    nowMs ?? Date.parse('2026-12-31T09:45:00+07:00'),
    Boolean(data.demo) || nowMs === null
  );

  async function handleInstallWindowsApp() {
    const outcome = await triggerInstall();
    if (outcome === 'accepted') {
      pushToast('กำลังติดตั้งแอป Flower ลง Windows แล้วครับ!', 'success');
    } else if (outcome === 'manual') {
      setInstallHelpOpen(true);
    }
  }

  // URL shortcut params (?ask=1, ?tab=autobot) & Global keyboard shortcuts
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab') as TabId | null;
    if (tabParam && ['overview', 'finance', 'health', 'autobot'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
    if (params.get('ask') === '1') {
      setAskOpen(true);
    }

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
        return;
      }
      if (e.key === 'Escape') {
        setCmdOpen(false);
        setQuickAddOpen(false);
        setAskOpen(false);
        return;
      }
      if (isInput) return;

      if (e.key === '/') {
        e.preventDefault();
        setCmdOpen(true);
      } else if (e.key.toLowerCase() === 'p') {
        toggleStealth();
      } else if (e.key.toLowerCase() === 'r') {
        void fetchDashboard({ fresh: true });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fetchDashboard, toggleStealth]);

  function openQuickAdd(mode: 'tx' | 'task' | 'event' = 'tx') {
    setEditingTx(null);
    setQuickAddMode(mode);
    setQuickAddOpen(true);
  }

  function openEditTx(tx: TransactionItem) {
    setEditingTx(tx);
    setQuickAddMode('tx');
    setQuickAddOpen(true);
  }

  function openAskFlower(preset?: string) {
    setAskPreset(preset);
    setAskOpen(true);
  }

  function cycleTheme() {
    const resolvedCurrent =
      typeof document !== 'undefined'
        ? document.documentElement.getAttribute('data-theme')
        : theme;
    const next: ThemeMode = resolvedCurrent === 'dark' ? 'light' : 'dark';
    updateTheme(next);
    pushToast(
      next === 'light'
        ? 'ธีม Daylight Paper (สว่าง)'
        : 'ธีม Midnight Carbon (มืด)',
      'default'
    );
  }

  const currentNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];

  const sourceLabel =
    data.demo
      ? 'Demo Mode'
      : data.dataSource === 'supabase_cache'
        ? 'Supabase Fast Cache'
        : 'Live Hybrid';

  return (
    <div className="min-h-screen" style={{ background: 'var(--canvas)', color: 'var(--ink)' }}>
      {/* Desktop Left Sidebar Rail */}
      <aside
        className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col justify-between border-r p-4 md:flex"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="space-y-6">
          {/* Brand */}
          <div className="flex items-center gap-3 px-2 pt-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icon-192.png?v=2"
              alt="Flower"
              className="h-9 w-9 rounded-xl border object-cover"
              style={{ borderColor: 'var(--border-strong)' }}
            />
            <div className="min-w-0">
              <p className="text-sm font-bold tracking-tight">Flower</p>
              <p className="truncate text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                Command Center v2
              </p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition"
                  style={{
                    background: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                  {item.id === 'autobot' && (
                    <span
                      title={botPower.badgeText}
                      className={`ml-auto h-2 w-2 rounded-full ${
                        botPower.power === 'OFFLINE'
                          ? 'bg-rose-500'
                          : botPower.power === 'PAUSED'
                            ? 'bg-amber-400'
                            : 'animate-pulse bg-emerald-500'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Ask Flower Card */}
          <button
            type="button"
            onClick={() => openAskFlower()}
            className="flex w-full items-center gap-2.5 rounded-2xl p-3 text-left transition hover:opacity-90"
            style={{ background: 'var(--surface-muted)', border: '1px solid var(--border)' }}
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
              style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold">ถาม Flower AI</p>
              <p className="truncate text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                0 LINE Push · วิเคราะห์ทันที
              </p>
            </div>
          </button>
        </div>

        {/* Bottom Status & Windows App Install Card */}
        <div className="space-y-2">
          {!isStandalone && (
            <button
              type="button"
              onClick={() => void handleInstallWindowsApp()}
              className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition hover:opacity-85"
              style={{
                background: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid var(--border)',
              }}
            >
              <Download className="h-3.5 w-3.5" />
              <span>{canNativeInstall ? 'ติดตั้งแอป Windows' : 'วิธีติดตั้งแอป Windows'}</span>
            </button>
          )}
          <div className="rounded-xl p-3 text-[11px]" style={{ background: 'var(--surface-muted)' }}>
            <div className="flex items-center justify-between">
              <span style={{ color: 'var(--ink-muted)' }}>สถานะข้อมูล</span>
              <span
                className="inline-flex items-center gap-1 font-semibold"
                style={{ color: data.demo ? 'var(--warning)' : 'var(--positive)' }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: data.demo ? 'var(--warning)' : 'var(--positive)' }}
                />
                {sourceLabel}
              </span>
            </div>
            <p className="font-mono-num mt-1 truncate text-[10px]" style={{ color: 'var(--ink-muted)' }}>
              อัปเดต: {data.updatedAt}
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="md:pl-60">
        {/* Sticky Top Utility Bar */}
        <header
          className="sticky top-0 z-20 border-b backdrop-blur-md"
          style={{
            background: 'var(--nav-glass)',
            borderColor: 'var(--border)',
            paddingTop: 'env(safe-area-inset-top)',
          }}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icon-192.png?v=2"
                alt="Flower"
                className="h-8 w-8 rounded-xl border object-cover md:hidden"
                style={{ borderColor: 'var(--border-strong)' }}
              />
              <div className="min-w-0">
                <h1 className="truncate text-base font-bold tracking-tight">{currentNav.label}</h1>
                <p className="truncate text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {sourceLabel} · {data.updatedAt}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {offlineQueue.length > 0 && (
                <button
                  type="button"
                  onClick={() => void syncOfflineQueue()}
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold"
                  style={{ background: 'var(--warning-soft)', color: 'var(--warning)' }}
                >
                  <CloudUpload className="h-3.5 w-3.5" />
                  <span>{offlineQueue.length}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                aria-label="เปิด Command Palette"
                className="bento-pill hidden items-center gap-2 px-3 py-1.5 text-xs transition hover:opacity-80 sm:inline-flex"
                style={{ color: 'var(--ink-muted)' }}
              >
                <Search className="h-3.5 w-3.5" />
                <span>ค้นหา</span>
                <kbd className="font-mono-num text-[10px]">⌘K</kbd>
              </button>

              <button
                type="button"
                onClick={() => openAskFlower()}
                aria-label="ถาม Flower"
                className="bento-pill flex h-9 w-9 items-center justify-center transition hover:opacity-80 md:hidden"
                style={{ color: 'var(--accent)' }}
              >
                <Sparkles className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={toggleStealth}
                title="ซ่อน/แสดงตัวเลขการเงิน (P)"
                aria-label="สลับโหมดส่วนตัว"
                className="bento-pill flex h-9 w-9 items-center justify-center transition hover:opacity-80"
                style={{ color: stealth ? 'var(--accent)' : 'var(--ink-secondary)' }}
              >
                {stealth ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={cycleTheme}
                title={`ธีมปัจจุบัน: ${theme} (คลิกเพื่อสลับ)`}
                aria-label="สลับธีมสว่าง/มืด"
                className="bento-pill flex h-9 w-9 items-center justify-center transition hover:opacity-80"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {theme === 'light' ? (
                  <Sun className="h-4 w-4" />
                ) : theme === 'dark' ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Monitor className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => void fetchDashboard({ fresh: true })}
                title="รีเฟรชข้อมูล (R)"
                aria-label="รีเฟรชข้อมูล"
                className="bento-pill flex h-9 w-9 items-center justify-center transition hover:opacity-80"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => openQuickAdd('tx')}
                className="hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition hover:opacity-90 sm:inline-flex"
                style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <Plus className="h-3.5 w-3.5" />
                เพิ่มด่วน
              </button>
            </div>
          </div>
        </header>

        {/* Tab Body */}
        <main className="mx-auto max-w-6xl px-4 pb-28 pt-5 sm:px-6 md:pb-10">
          {loading && !data ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="bento-card h-36 animate-pulse" />
              ))}
            </div>
          ) : (
            <>
              {activeTab === 'overview' && (
                <OverviewTab
                  data={data}
                  stealth={stealth}
                  realtimeState={realtimeState}
                  onNavigateTab={setActiveTab}
                  onAction={dispatchAction}
                  onOpenQuickAdd={openQuickAdd}
                  onOpenAskFlower={openAskFlower}
                  onToast={pushToast}
                />
              )}
              {activeTab === 'finance' && (
                <FinanceTab
                  data={data}
                  stealth={stealth}
                  onAction={dispatchAction}
                  onOpenQuickAdd={openQuickAdd}
                  onEditTx={openEditTx}
                  onToast={pushToast}
                />
              )}
              {activeTab === 'health' && <HealthTab data={data} />}
              {activeTab === 'autobot' && (
                <AutoBotTab
                  data={data}
                  stealth={stealth}
                  realtimeState={realtimeState}
                  lastRealtimeAt={lastRealtimeAt}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* Mobile Floating iOS-Style Bottom Navigation Pill */}
      <nav
        aria-label="เมนูหลักมือถือ"
        className="fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-3 md:hidden"
        style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        <div className="floating-nav-glass flex w-full max-w-sm items-center justify-around rounded-full px-2 py-1.5">
          {NAV_ITEMS.slice(0, 2).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className="flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10px] font-semibold transition"
                style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}
              >
                <Icon className="h-4 w-4" />
                <span>{item.short}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => openQuickAdd('tx')}
            aria-label="เพิ่มรายการด่วน"
            className="flex h-11 w-11 items-center justify-center rounded-full shadow-md transition active:scale-95"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            <Plus className="h-5 w-5" />
          </button>

          {NAV_ITEMS.slice(2).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className="relative flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10px] font-semibold transition"
                style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}
              >
                <Icon className="h-4 w-4" />
                <span>{item.short}</span>
                {item.id === 'autobot' && (
                  <span
                    title={botPower.badgeText}
                    className={`absolute right-2 top-1 h-2 w-2 rounded-full ${
                      botPower.power === 'OFFLINE'
                        ? 'bg-rose-500'
                        : botPower.power === 'PAUSED'
                          ? 'bg-amber-400'
                          : 'animate-pulse bg-emerald-500'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Global Modals & Drawers */}
      <QuickAddModal
        open={quickAddOpen}
        initialMode={quickAddMode}
        editingTx={editingTx}
        onClose={() => {
          setQuickAddOpen(false);
          setEditingTx(null);
        }}
        onAction={dispatchAction}
        onToast={pushToast}
      />

      <AskFlowerDrawer
        open={askOpen}
        presetPrompt={askPreset}
        onClose={() => setAskOpen(false)}
        onAction={dispatchAction}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={setActiveTab}
        onQuickAdd={openQuickAdd}
        onAskFlower={() => openAskFlower()}
        onToggleStealth={toggleStealth}
        onSetTheme={updateTheme}
        onRefresh={() => void fetchDashboard({ fresh: true })}
      />

      {/* Windows Desktop App Install Help Modal */}
      {installHelpOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          onClick={() => setInstallHelpOpen(false)}
        >
          <div
            className="bento-card w-full max-w-md p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Download className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <h3 className="text-sm font-bold">ติดตั้ง Flower เป็นแอปบน Windows</h3>
              </div>
              <button
                type="button"
                onClick={() => setInstallHelpOpen(false)}
                aria-label="ปิดหน้าต่าง"
                className="rounded-lg p-1"
                style={{ color: 'var(--ink-muted)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ol className="space-y-2.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              <li>
                <strong>1. บน Microsoft Edge หรือ Google Chrome (Windows):</strong> มองหาไอคอน{' '}
                <strong style={{ color: 'var(--ink)' }}>ติดตั้งแอป (Install / หน้าจอมีลูกศรลง)</strong>{' '}
                ที่มุมขวาของช่อง URL ด้านบน
              </li>
              <li>
                <strong>2. หรือกดเมนูจุด 3 จุด (⋮) มุมขวาบน:</strong> เลือก{' '}
                <strong style={{ color: 'var(--ink)' }}>Apps → Install Flower Command Center</strong>{' '}
                (หรือ Save and Share → Install page as app)
              </li>
              <li>
                <strong>3. ปักหมุดลง Taskbar / Desktop:</strong> หลังติดตั้งแล้วจะเปิดเป็นหน้าต่างแอป Windows แยกเดี่ยว (ไม่มีแถบเบราว์เซอร์) และกดปักหมุดไว้ที่ Taskbar หรือ Start Menu ได้เลยครับ
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setInstallHelpOpen(false)}
              className="mt-4 w-full rounded-xl py-2 text-xs font-semibold"
              style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              เข้าใจแล้ว
            </button>
          </div>
        </div>
      )}

      {/* Toast Stack */}
      {toasts.length > 0 && (
        <div className="fixed bottom-20 right-4 z-50 flex flex-col gap-2 md:bottom-5">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="floating-nav-glass rounded-xl px-3.5 py-2.5 text-xs font-medium"
              style={{
                color:
                  t.tone === 'error'
                    ? 'var(--negative)'
                    : t.tone === 'success'
                      ? 'var(--positive)'
                      : t.tone === 'warn'
                        ? 'var(--warning)'
                        : 'var(--ink)',
              }}
            >
              {t.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
