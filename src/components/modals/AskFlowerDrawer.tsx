'use client';

import { useEffect, useState } from 'react';
import { Send, Sparkles, X } from 'lucide-react';

interface ChatMsg {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface AskFlowerDrawerProps {
  open: boolean;
  presetPrompt?: string;
  onClose: () => void;
  onAction: (
    action: string,
    payload?: Record<string, unknown>
  ) => Promise<{ ok: boolean; data?: Record<string, unknown> }>;
}

const QUICK_PROMPTS = [
  'สรุปสถานะการเงินและงบรอบนี้ให้หน่อย',
  'วันนี้ความพร้อมร่างกายจาก Garmin เป็นยังไงบ้าง',
  'สรุปผล Auto-Bot และความเสี่ยงวันนี้',
  'วันนี้มีนัดหรือคิวงานอะไรสำคัญบ้าง',
];

export function AskFlowerDrawer({
  open,
  presetPrompt,
  onClose,
  onAction,
}: AskFlowerDrawerProps) {
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'สวัสดีครับ Flower พร้อมช่วยวิเคราะห์การเงิน สุขภาพ ปฏิทิน และ Auto-Bot โดยไม่ใช้โควตา LINE Push (0 Push) ถามได้เลยครับ',
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (open && presetPrompt) {
      setInput(presetPrompt);
    }
  }, [open, presetPrompt]);

  if (!open) return null;

  async function sendMessage(textRaw: string) {
    const text = textRaw.trim();
    if (!text || sending) return;
    setInput('');
    const userMsg: ChatMsg = { id: `u_${Date.now()}`, role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setSending(true);
    try {
      const res = await onAction('ask_flower', { text });
      const reply = String(
        res.data?.reply ||
          res.data?.message ||
          (res.ok ? 'ดำเนินการเรียบร้อยครับ' : 'ขออภัย ไม่สามารถเชื่อมต่อ Flower ได้ชั่วคราว')
      );
      setMessages((prev) => [...prev, { id: `a_${Date.now()}`, role: 'assistant', text: reply }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l p-5"
        style={{
          background: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-xl"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold">Ask Flower</h3>
              <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                AI Concierge · 0 LINE Push
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างถาม Flower"
            className="rounded-lg p-1.5"
            style={{ color: 'var(--ink-muted)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-3 flex flex-wrap gap-1.5">
          {QUICK_PROMPTS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => void sendMessage(chip)}
              className="bento-pill px-2.5 py-1 text-[11px] font-medium transition hover:opacity-80"
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto pr-1">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className="max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed"
                style={
                  m.role === 'user'
                    ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                    : { background: 'var(--surface-muted)', color: 'var(--ink)' }
                }
              >
                {m.text}
              </div>
            </div>
          ))}
          {sending && (
            <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              Flower กำลังคิด...
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="mt-3 flex gap-2 pt-3"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="พิมพ์คำถามถึง Flower..."
            className="bento-input flex-1 px-3 py-2.5 text-xs"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition disabled:opacity-40"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
            aria-label="ส่งข้อความ"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </aside>
    </div>
  );
}
