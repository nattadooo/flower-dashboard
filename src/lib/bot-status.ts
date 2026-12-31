import type { BotStatus, SyncHealth } from '@/types/flower';

export type BotPowerStatus = 'ONLINE_ACTIVE' | 'ONLINE_STANDBY' | 'PAUSED' | 'OFFLINE';

export interface BotLiveHealth {
  power: BotPowerStatus;
  isOnline: boolean;
  badgeText: string;
  shortLabel: string;
  detailText: string;
  ageSeconds: number | null;
  lastHeartbeatRaw: string;
}

const OFFLINE_THRESHOLD_SEC = 10 * 60; // 10 minutes without heartbeat -> Bot is Offline/Stopped

export function parseBangkokTimestampMs(raw?: string | null): number | null {
  if (!raw) return null;
  const s = String(raw).trim();
  if (!s) return null;

  // ISO with explicit timezone (Z or +HH:MM)
  if (/Z$|[+-]\d{2}:\d{2}$/.test(s)) {
    const t = Date.parse(s);
    return Number.isNaN(t) ? null : t;
  }

  // "YYYY-MM-DD HH:mm:ss" or "YYYY-MM-DD HH:mm" in Asia/Bangkok (+07:00)
  const m = s.match(/^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2})(?::(\d{2}))?/);
  if (m) {
    const iso = `${m[1]}T${m[2]}:${m[3] || '00'}+07:00`;
    const t = Date.parse(iso);
    return Number.isNaN(t) ? null : t;
  }

  const fallback = Date.parse(s);
  return Number.isNaN(fallback) ? null : fallback;
}

export function formatAgeThai(ageSec: number | null): string {
  if (ageSec === null || !Number.isFinite(ageSec)) return 'ไม่ทราบเวลาล่าสุด';
  if (ageSec < 0) return 'เพิ่งอัปเดตเมื่อสักครู่';
  if (ageSec < 60) return `${Math.max(1, Math.round(ageSec))} วินาทีที่แล้ว`;
  const mins = Math.floor(ageSec / 60);
  if (mins < 60) return `${mins} นาทีที่แล้ว`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} ชม. ${mins % 60} นาทีที่แล้ว`;
  const days = Math.floor(hrs / 24);
  return `${days} วันที่แล้ว`;
}

export function evaluateBotLiveHealth(
  bot: BotStatus | null | undefined,
  syncHealth?: SyncHealth | null,
  nowMs: number = Date.now(),
  isDemo = false
): BotLiveHealth {
  const rawTs = bot?.updated_at || syncHealth?.bot_last_heartbeat || '';
  const state = String(bot?.state || '').trim().toUpperCase();
  const algoEnabled = bot?.algo_enabled !== false;

  if (!bot) {
    return {
      power: 'OFFLINE',
      isOnline: false,
      badgeText: 'บอทปิดใช้งาน (ออฟไลน์)',
      shortLabel: 'ปิดใช้งาน',
      detailText: 'ยังไม่มีข้อมูล Heartbeat จาก MT5',
      ageSeconds: null,
      lastHeartbeatRaw: '',
    };
  }

  const tsMs = parseBangkokTimestampMs(rawTs);
  const ageSec = tsMs !== null ? Math.floor((nowMs - tsMs) / 1000) : null;

  // Explicit stopped/error state always reports OFFLINE
  if (state === 'STOPPED' || state === 'OFFLINE' || state === 'ERROR' || state === 'SHUTDOWN') {
    return {
      power: 'OFFLINE',
      isOnline: false,
      badgeText: 'บอทปิดใช้งาน (STOPPED)',
      shortLabel: 'ปิดใช้งาน',
      detailText: `หยุดทำงาน · ล่าสุด ${formatAgeThai(ageSec)}`,
      ageSeconds: ageSec,
      lastHeartbeatRaw: rawTs,
    };
  }

  // Heartbeat freshness check (skip timeout only in Demo mode)
  if (!isDemo && (ageSec === null || ageSec > OFFLINE_THRESHOLD_SEC)) {
    return {
      power: 'OFFLINE',
      isOnline: false,
      badgeText: 'บอทปิดใช้งาน (ออฟไลน์)',
      shortLabel: 'ปิดใช้งาน',
      detailText:
        ageSec !== null
          ? `ขาดการติดต่อ ${formatAgeThai(ageSec)}`
          : 'ไม่พบสัญญาณ Heartbeat จากเครื่อง MT5',
      ageSeconds: ageSec,
      lastHeartbeatRaw: rawTs,
    };
  }

  if (state === 'PAUSED' || !algoEnabled) {
    return {
      power: 'PAUSED',
      isOnline: true,
      badgeText: 'บอทเปิดอยู่ · หยุดพักชั่วคราว',
      shortLabel: 'หยุดพัก',
      detailText: `MT5 ออนไลน์ · ${!algoEnabled ? 'Algo ปิดอยู่' : 'PAUSED'} · ${formatAgeThai(ageSec)}`,
      ageSeconds: ageSec,
      lastHeartbeatRaw: rawTs,
    };
  }

  if (state === 'OFF_HOURS' || state === 'WAIT' || state === 'STANDBY' || state === 'IDLE') {
    return {
      power: 'ONLINE_STANDBY',
      isOnline: true,
      badgeText: 'บอทเปิดใช้งานอยู่ · นอกรอบเทรด',
      shortLabel: 'เปิดใช้งาน',
      detailText: `MT5 ออนไลน์ (${state}) · อัปเดต ${isDemo ? 'Demo' : formatAgeThai(ageSec)}`,
      ageSeconds: ageSec,
      lastHeartbeatRaw: rawTs,
    };
  }

  return {
    power: 'ONLINE_ACTIVE',
    isOnline: true,
    badgeText: 'บอทเปิดใช้งานอยู่ (RUNNING)',
    shortLabel: 'เปิดใช้งาน',
    detailText: `กำลังเฝ้าตลาด · อัปเดต ${isDemo ? 'Demo' : formatAgeThai(ageSec)}`,
    ageSeconds: ageSec,
    lastHeartbeatRaw: rawTs,
  };
}
