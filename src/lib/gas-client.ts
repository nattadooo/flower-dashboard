// Server-only Google Apps Script client — NEVER import in client components

export function isGasConfigured(): boolean {
  return Boolean(process.env.GAS_WEBAPP_URL && process.env.GARMIN_SYNC_SECRET);
}

export async function postToGas<T = Record<string, unknown>>(
  body: Record<string, unknown>,
  timeoutMs = 20000
): Promise<T> {
  if (typeof window !== 'undefined') {
    throw new Error('gas-client must only be called on the server');
  }
  const url = process.env.GAS_WEBAPP_URL;
  const secret = process.env.GARMIN_SYNC_SECRET;
  if (!url || !secret) {
    throw new Error('GAS_WEBAPP_URL or GARMIN_SYNC_SECRET is not configured');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...body, secret }),
      redirect: 'follow',
      cache: 'no-store',
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`GAS HTTP ${res.status}`);
    }

    const text = await res.text();
    try {
      return JSON.parse(text) as T;
    } catch {
      throw new Error('GAS returned non-JSON response');
    }
  } finally {
    clearTimeout(timer);
  }
}
