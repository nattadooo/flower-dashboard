import type { TransactionItem } from '@/types/flower';

function sanitizeCsvCell(value: unknown): string {
  const raw = String(value ?? '');
  const trimmedStart = raw.replace(/^\s+/, '');
  const safe =
    /^[=+\-@\t\r]/.test(trimmedStart) && !/^[+-]?\d+(?:\.\d+)?$/.test(raw.trim())
      ? `'${raw}`
      : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function exportTransactionsCsv(txs: TransactionItem[], filename = 'flower-transactions.csv'): void {
  const headers = ['วันที่', 'ประเภท', 'หมวดหมู่', 'รายการ', 'จำนวนเงิน', 'ช่องทาง', 'หมายเหตุ'];
  const rows = txs.map((t) =>
    [
      t.date,
      t.type,
      t.category,
      t.item,
      t.amount,
      t.payment || t.payment_method || '',
      t.note || '',
    ]
      .map(sanitizeCsvCell)
      .join(',')
  );

  const csv = '\uFEFF' + [headers.map(sanitizeCsvCell).join(','), ...rows].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
