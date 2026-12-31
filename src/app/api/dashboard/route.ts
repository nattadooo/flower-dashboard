import { after, NextResponse } from 'next/server';
import { DEMO_SNAPSHOT } from '@/lib/demo-data';
import { isGasConfigured, postToGas } from '@/lib/gas-client';
import { getSupabaseServerClient } from '@/lib/supabase-server';
import { mapBotLiveRowToStatus, type BotLiveRow } from '@/lib/bot-mapper';
import type { FlowerSnapshot } from '@/types/flower';

export const dynamic = 'force-dynamic';

async function fetchFreshFromGas(
  scope: string,
  txLimit: number,
  clientCacheVersion?: string,
  allowNotModified = false
): Promise<FlowerSnapshot | { status: 'not_modified'; cacheVersion?: string }> {
  return postToGas<FlowerSnapshot | { status: 'not_modified'; cacheVersion?: string }>({
    source: 'dashboard',
    scope,
    tx_limit: txLimit,
    client_cache_version: clientCacheVersion,
    allow_not_modified: allowNotModified,
    force_fresh: !allowNotModified,
  });
}

async function upsertSnapshotCache(scope: string, snapshot: FlowerSnapshot): Promise<void> {
  const sb = getSupabaseServerClient();
  if (!sb) return;
  try {
    await sb.from('flower_snapshots').upsert(
      {
        scope,
        cache_version: String(snapshot.cacheVersion || ''),
        payload: snapshot,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'scope' }
    );
  } catch (err) {
    console.warn('Supabase snapshot upsert skipped:', err);
  }
}

async function overlayLiveBotFromSupabase(snapshot: FlowerSnapshot): Promise<FlowerSnapshot> {
  const sb = getSupabaseServerClient();
  if (!sb) return snapshot;
  try {
    const { data } = await sb
      .from('bot_live_status')
      .select('*')
      .eq('id', 'primary')
      .maybeSingle();
    if (data) {
      const mapped = mapBotLiveRowToStatus(data as BotLiveRow);
      if (mapped && (mapped.balance > 0 || mapped.equity > 0 || mapped.updated_at)) {
        return {
          ...snapshot,
          botStatus: {
            ...(snapshot.botStatus || {}),
            ...mapped,
          },
          dataSource: snapshot.dataSource === 'supabase_cache' ? 'supabase_cache' : 'hybrid',
        };
      }
    }
  } catch (err) {
    console.warn('Supabase bot overlay skipped:', err);
  }
  return snapshot;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const scope = searchParams.get('scope') || 'full';
  const fresh = searchParams.get('fresh') === '1';
  const txLimit = Math.min(Math.max(Number(searchParams.get('tx_limit') || 300), 10), 2000);

  if (!isGasConfigured()) {
    const overlaid = await overlayLiveBotFromSupabase({
      ...DEMO_SNAPSHOT,
      demo: true,
      dataSource: 'demo',
    });
    return NextResponse.json(overlaid, {
      headers: { 'Cache-Control': 'no-store' },
    });
  }

  const sb = getSupabaseServerClient();

  // Fast-path: return Supabase cached snapshot (<150ms) and revalidate GAS in background
  if (!fresh && sb) {
    try {
      const { data: cachedRow } = await sb
        .from('flower_snapshots')
        .select('payload, cache_version, updated_at')
        .eq('scope', scope)
        .maybeSingle();

      if (cachedRow?.payload) {
        const cachedPayload = cachedRow.payload as FlowerSnapshot;
        const enriched = await overlayLiveBotFromSupabase({
          ...cachedPayload,
          dataSource: 'supabase_cache',
          demo: false,
        });

        after(async () => {
          try {
            const res = await fetchFreshFromGas(scope, txLimit, cachedRow.cache_version, true);
            if (res && res.status !== 'not_modified') {
              await upsertSnapshotCache(scope, {
                ...(res as FlowerSnapshot),
                demo: false,
                dataSource: 'gas_live',
              });
            }
          } catch (e) {
            console.warn('Background GAS revalidation failed:', e);
          }
        });

        return NextResponse.json(enriched, {
          headers: { 'Cache-Control': 'no-store' },
        });
      }
    } catch (err) {
      console.warn('Supabase cache read failed, falling back to GAS:', err);
    }
  }

  // Fresh fetch from Apps Script
  try {
    const gasData = (await fetchFreshFromGas(scope, txLimit, undefined, false)) as FlowerSnapshot;
    const normalized: FlowerSnapshot = {
      ...gasData,
      demo: false,
      dataSource: 'gas_live',
      botRemoteControlEnabled: false,
    };

    if (sb) {
      after(async () => {
        await upsertSnapshotCache(scope, normalized);
      });
    }

    const enriched = await overlayLiveBotFromSupabase(normalized);
    return NextResponse.json(enriched, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    console.error('GAS dashboard fetch error:', err);
    // Last-resort fallback to stale Supabase snapshot if GAS temporarily hiccups
    if (sb) {
      try {
        const { data: staleRow } = await sb
          .from('flower_snapshots')
          .select('payload')
          .eq('scope', scope)
          .maybeSingle();
        if (staleRow?.payload) {
          return NextResponse.json(
            {
              ...(staleRow.payload as FlowerSnapshot),
              dataSource: 'supabase_cache',
              demo: false,
            },
            { headers: { 'Cache-Control': 'no-store' } }
          );
        }
      } catch {}
    }

    return NextResponse.json(
      {
        status: 'error',
        error: err instanceof Error ? err.message : 'ไม่สามารถเชื่อมต่อ Apps Script ได้',
      },
      { status: 502 }
    );
  }
}
