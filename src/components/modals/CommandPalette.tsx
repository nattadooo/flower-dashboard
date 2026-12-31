'use client';

import { useMemo, useState } from 'react';
import {
  Activity,
  Bot,
  Eye,
  LayoutGrid,
  Moon,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Sun,
  Wallet,
} from 'lucide-react';
import type { TabId, ThemeMode } from '@/types/flower';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (tab: TabId) => void;
  onQuickAdd: (mode: 'tx' | 'task' | 'event') => void;
  onAskFlower: () => void;
  onToggleStealth: () => void;
  onSetTheme: (mode: ThemeMode) => void;
  onRefresh: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onQuickAdd,
  onAskFlower,
  onToggleStealth,
  onSetTheme,
  onRefresh,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  const items = useMemo(
    () => [
      { id: 'tab_overview', label: 'ไปที่หน้า Overview (ภาพรวมวันนี้)', icon: LayoutGrid, run: () => onNavigate('overview') },
      { id: 'tab_finance', label: 'ไปที่หน้า Finance (รายรับ-รายจ่าย & งบ)', icon: Wallet, run: () => onNavigate('finance') },
      { id: 'tab_health', label: 'ไปที่หน้า Health (Garmin Readiness)', icon: Activity, run: () => onNavigate('health') },
      { id: 'tab_autobot', label: 'ไปที่หน้า Auto-Bot (Realtime Telemetry)', icon: Bot, run: () => onNavigate('autobot') },
      { id: 'add_tx', label: 'จดรายรับ-รายจ่ายใหม่', icon: Plus, run: () => onQuickAdd('tx') },
      { id: 'add_task', label: 'เพิ่มงานค้างใหม่', icon: Plus, run: () => onQuickAdd('task') },
      { id: 'add_ev', label: 'ลงนัดหมาย Google Calendar', icon: Plus, run: () => onQuickAdd('event') },
      { id: 'ask', label: 'เปิด Ask Flower Concierge', icon: Sparkles, run: onAskFlower },
      { id: 'stealth', label: 'สลับโหมดส่วนตัว (ซ่อนตัวเลขการเงิน)', icon: Eye, run: onToggleStealth },
      { id: 'light', label: 'เปลี่ยนเป็นโหมดสว่าง (Daylight Paper)', icon: Sun, run: () => onSetTheme('light') },
      { id: 'dark', label: 'เปลี่ยนเป็นโหมดมืด (Midnight Carbon)', icon: Moon, run: () => onSetTheme('dark') },
      { id: 'refresh', label: 'รีเฟรชข้อมูลสดจาก Apps Script', icon: RefreshCw, run: onRefresh },
    ],
    [onNavigate, onQuickAdd, onAskFlower, onToggleStealth, onSetTheme, onRefresh]
  );

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = q ? items.filter((i) => i.label.toLowerCase().includes(q)) : items;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 p-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bento-card w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-4 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
          <Search className="h-4 w-4" style={{ color: 'var(--ink-muted)' }} />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="พิมพ์คำสั่งหรือหน้าที่ต้องการไป..."
            className="w-full bg-transparent text-sm focus:outline-none"
          />
          <kbd className="bento-pill px-2 py-0.5 text-[10px]" style={{ color: 'var(--ink-muted)' }}>
            ESC
          </kbd>
        </div>
        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.run();
                  onClose();
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition hover:opacity-80"
                style={{ color: 'var(--ink)' }}
              >
                <Icon className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
