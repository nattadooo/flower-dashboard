'use client';

import { useEffect, useState } from 'react';
import { Calendar as CalendarIcon, CheckSquare, Wallet, X } from 'lucide-react';
import { ALL_CATEGORIES } from '@/lib/demo-data';
import { getTodayBangkokIso } from '@/lib/format';
import type { TransactionItem } from '@/types/flower';

interface QuickAddModalProps {
  open: boolean;
  initialMode: 'tx' | 'task' | 'event';
  editingTx: TransactionItem | null;
  onClose: () => void;
  onAction: (
    action: string,
    payload?: Record<string, unknown>
  ) => Promise<{ ok: boolean; data?: Record<string, unknown> }>;
  onToast: (msg: string, tone?: 'default' | 'success' | 'error' | 'warn') => void;
}

export function QuickAddModal({
  open,
  initialMode,
  editingTx,
  onClose,
  onAction,
  onToast,
}: QuickAddModalProps) {
  const [mode, setMode] = useState<'tx' | 'task' | 'event'>(initialMode);
  const [submitting, setSubmitting] = useState(false);

  // Tx state
  const [txType, setTxType] = useState<'รายจ่าย' | 'รายรับ'>('รายจ่าย');
  const [txDate, setTxDate] = useState(getTodayBangkokIso());
  const [txCategory, setTxCategory] = useState('อาหาร');
  const [txItem, setTxItem] = useState('');
  const [txAmount, setTxAmount] = useState('');
  const [txPayment, setTxPayment] = useState('โอนเงิน');
  const [txNote, setTxNote] = useState('');

  // Task state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDueDate, setTaskDueDate] = useState(getTodayBangkokIso());
  const [taskDueTime, setTaskDueTime] = useState('19:00');
  const [taskPriority, setTaskPriority] = useState('Medium');
  const [taskCat, setTaskCat] = useState('general');

  // Event state
  const [evTitle, setEvTitle] = useState('');
  const [evDate, setEvDate] = useState(getTodayBangkokIso());
  const [evStart, setEvStart] = useState('10:00');
  const [evEnd, setEvEnd] = useState('11:00');
  const [evType, setEvType] = useState<'work' | 'personal'>('work');

  useEffect(() => {
    if (!open) return;
    if (editingTx) {
      setMode('tx');
      setTxType(editingTx.type === 'รายรับ' ? 'รายรับ' : 'รายจ่าย');
      setTxDate(String(editingTx.date || getTodayBangkokIso()).slice(0, 10));
      setTxCategory(editingTx.category || 'อาหาร');
      setTxItem(editingTx.item || '');
      setTxAmount(String(editingTx.amount || ''));
      setTxPayment(editingTx.payment || editingTx.payment_method || 'โอนเงิน');
      setTxNote(editingTx.note || '');
    } else {
      setMode(initialMode);
      setTxItem('');
      setTxAmount('');
      setTxNote('');
      setTaskTitle('');
      setEvTitle('');
    }
  }, [open, initialMode, editingTx]);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === 'tx') {
        const amt = Number(txAmount);
        if (!txItem.trim() || !amt || amt <= 0) return;
        const payload = {
          row_number: editingTx?.row_number,
          date: txDate,
          type: txType,
          category: txCategory,
          item: txItem.trim(),
          amount: amt,
          payment_method: txPayment,
          note: txNote.trim(),
        };
        const res = await onAction(editingTx ? 'tx_update' : 'tx_add', payload);
        if (res.ok) {
          onToast(editingTx ? 'อัปเดตรายการเงินแล้ว' : `บันทึก "${txItem.trim()}" เรียบร้อย`, 'success');
          onClose();
        }
      } else if (mode === 'task') {
        if (!taskTitle.trim()) return;
        const res = await onAction('task_add', {
          title: taskTitle.trim(),
          due_date: taskDueDate,
          due_time: taskDueTime,
          priority: taskPriority,
          category: taskCat,
        });
        if (res.ok) {
          onToast(`เพิ่มงาน "${taskTitle.trim()}" แล้ว`, 'success');
          onClose();
        }
      } else {
        if (!evTitle.trim()) return;
        const res = await onAction('event_add', {
          summary: evTitle.trim(),
          start: `${evDate}T${evStart}:00+07:00`,
          end: `${evDate}T${evEnd}:00+07:00`,
          event_type: evType,
        });
        if (res.ok) {
          onToast(`ลงนัดหมาย "${evTitle.trim()}" ใน Google Calendar แล้ว`, 'success');
          onClose();
        }
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="bento-card w-full max-w-md rounded-b-none p-5 sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold">
            {editingTx ? 'แก้ไขรายการธุรกรรม' : 'เพิ่มรายการด่วน'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="rounded-lg p-1.5 transition hover:opacity-70"
            style={{ color: 'var(--ink-muted)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!editingTx && (
          <div className="mb-4 grid grid-cols-3 gap-1.5 rounded-xl p-1" style={{ background: 'var(--surface-muted)' }}>
            {(
              [
                { id: 'tx', label: 'การเงิน', icon: Wallet },
                { id: 'task', label: 'งานค้าง', icon: CheckSquare },
                { id: 'event', label: 'นัดหมาย', icon: CalendarIcon },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className="flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition"
                  style={{
                    background: active ? 'var(--surface)' : 'transparent',
                    color: active ? 'var(--ink)' : 'var(--ink-muted)',
                    boxShadow: active ? 'var(--shadow-card)' : 'none',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          {mode === 'tx' && (
            <>
              <div className="grid grid-cols-2 gap-2">
                {(['รายจ่าย', 'รายรับ'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTxType(t)}
                    className="rounded-xl py-2 font-semibold transition"
                    style={{
                      background:
                        txType === t
                          ? t === 'รายรับ'
                            ? 'var(--positive-soft)'
                            : 'var(--negative-soft)'
                          : 'var(--surface-muted)',
                      color:
                        txType === t
                          ? t === 'รายรับ'
                            ? 'var(--positive)'
                            : 'var(--negative)'
                          : 'var(--ink-muted)',
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={txDate}
                  onChange={(e) => setTxDate(e.target.value)}
                  className="bento-input px-3 py-2"
                  required
                />
                <input
                  type="number"
                  step="0.01"
                  value={txAmount}
                  onChange={(e) => setTxAmount(e.target.value)}
                  placeholder="จำนวนเงิน (บาท)"
                  className="bento-input font-mono-num px-3 py-2"
                  required
                />
              </div>
              <input
                type="text"
                value={txItem}
                onChange={(e) => setTxItem(e.target.value)}
                placeholder="ชื่อรายการ เช่น กาแฟ, เติมน้ำมัน"
                className="bento-input w-full px-3 py-2"
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={txCategory}
                  onChange={(e) => setTxCategory(e.target.value)}
                  className="bento-input px-3 py-2"
                >
                  {ALL_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <select
                  value={txPayment}
                  onChange={(e) => setTxPayment(e.target.value)}
                  className="bento-input px-3 py-2"
                >
                  <option value="โอนเงิน">โอนเงิน</option>
                  <option value="พร้อมเพย์">พร้อมเพย์</option>
                  <option value="บัตรเครดิต">บัตรเครดิต</option>
                  <option value="เงินสด">เงินสด</option>
                </select>
              </div>
              <input
                type="text"
                value={txNote}
                onChange={(e) => setTxNote(e.target.value)}
                placeholder="หมายเหตุเพิ่มเติม (ไม่บังคับ)"
                className="bento-input w-full px-3 py-2"
              />
            </>
          )}

          {mode === 'task' && (
            <>
              <input
                type="text"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="ชื่องานที่ต้องทำ..."
                className="bento-input w-full px-3 py-2.5"
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={taskDueDate}
                  onChange={(e) => setTaskDueDate(e.target.value)}
                  className="bento-input px-3 py-2"
                />
                <input
                  type="time"
                  value={taskDueTime}
                  onChange={(e) => setTaskDueTime(e.target.value)}
                  className="bento-input px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={taskPriority}
                  onChange={(e) => setTaskPriority(e.target.value)}
                  className="bento-input px-3 py-2"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
                <select
                  value={taskCat}
                  onChange={(e) => setTaskCat(e.target.value)}
                  className="bento-input px-3 py-2"
                >
                  <option value="general">ทั่วไป</option>
                  <option value="finance">การเงิน</option>
                  <option value="work">งาน</option>
                  <option value="health">สุขภาพ</option>
                  <option value="trade">เทรด</option>
                </select>
              </div>
            </>
          )}

          {mode === 'event' && (
            <>
              <input
                type="text"
                value={evTitle}
                onChange={(e) => setEvTitle(e.target.value)}
                placeholder="ชื่อนัดหมาย เช่น ประชุม, เข้าเวร, ตีกอล์ฟ..."
                className="bento-input w-full px-3 py-2.5"
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setEvType('work')}
                  className="rounded-xl py-2 font-semibold"
                  style={{
                    background: evType === 'work' ? 'var(--negative-soft)' : 'var(--surface-muted)',
                    color: evType === 'work' ? 'var(--negative)' : 'var(--ink-muted)',
                  }}
                >
                  งาน (สีแดง · เตือน 1 วัน)
                </button>
                <button
                  type="button"
                  onClick={() => setEvType('personal')}
                  className="rounded-xl py-2 font-semibold"
                  style={{
                    background: evType === 'personal' ? 'var(--positive-soft)' : 'var(--surface-muted)',
                    color: evType === 'personal' ? 'var(--positive)' : 'var(--ink-muted)',
                  }}
                >
                  ส่วนตัว (สีเขียว · เตือน 1 ชม.)
                </button>
              </div>
              <input
                type="date"
                value={evDate}
                onChange={(e) => setEvDate(e.target.value)}
                className="bento-input w-full px-3 py-2"
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="time"
                  value={evStart}
                  onChange={(e) => setEvStart(e.target.value)}
                  className="bento-input px-3 py-2"
                />
                <input
                  type="time"
                  value={evEnd}
                  onChange={(e) => setEvEnd(e.target.value)}
                  className="bento-input px-3 py-2"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 w-full rounded-xl py-2.5 text-sm font-semibold transition hover:opacity-90 disabled:opacity-50"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            {submitting ? 'กำลังบันทึก...' : editingTx ? 'บันทึกการแก้ไข' : 'บันทึกข้อมูล'}
          </button>
        </form>
      </div>
    </div>
  );
}
