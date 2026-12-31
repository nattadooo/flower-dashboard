export function formatTHB(value: number | null | undefined, stealth = false): string {
  if (stealth) return '฿•••••';
  const n = Number(value) || 0;
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatSignedTHB(value: number | null | undefined, stealth = false): string {
  if (stealth) return '฿•••••';
  const n = Number(value) || 0;
  const sign = n > 0 ? '+' : n < 0 ? '-' : '';
  return `${sign}฿${Math.abs(n).toLocaleString('th-TH', { maximumFractionDigits: 0 })}`;
}

export function formatCurrencyAmount(
  value: number | null | undefined,
  currency = 'USC',
  stealth = false
): string {
  if (stealth) return '••••';
  const n = Number(value) || 0;
  const cur = String(currency || 'USD').toUpperCase();
  const formatted = n.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return cur === 'USC' ? `${formatted} USC` : `$${formatted}`;
}

export function formatSignedBotPnl(
  value: number | null | undefined,
  currency = 'USC',
  stealth = false
): string {
  if (stealth) return '••••';
  const n = Number(value) || 0;
  const sign = n > 0 ? '+' : n < 0 ? '-' : '';
  const abs = Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const cur = String(currency || 'USD').toUpperCase();
  return cur === 'USC' ? `${sign}${abs} USC` : `${sign}$${abs}`;
}

export function formatTimeShort(isoOrStr?: string): string {
  if (!isoOrStr) return '';
  if (/^\d{2}:\d{2}/.test(isoOrStr)) return isoOrStr.slice(0, 5);
  const m = isoOrStr.match(/T(\d{2}:\d{2})/);
  if (m) return m[1];
  const m2 = isoOrStr.match(/\s(\d{2}:\d{2})/);
  if (m2) return m2[1];
  return isoOrStr;
}

export function formatThaiShortDate(dateStr?: string): string {
  if (!dateStr) return '-';
  const m = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return dateStr;
  const months = [
    'ม.ค.',
    'ก.พ.',
    'มี.ค.',
    'เม.ย.',
    'พ.ค.',
    'มิ.ย.',
    'ก.ค.',
    'ส.ค.',
    'ก.ย.',
    'ต.ค.',
    'พ.ย.',
    'ธ.ค.',
  ];
  const day = Number(m[3]);
  const mon = months[Number(m[2]) - 1] || m[2];
  return `${day} ${mon}`;
}

export function getTodayBangkokIso(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Bangkok',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}
