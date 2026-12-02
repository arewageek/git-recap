import type { RawWrappedPayload } from './types';

export interface RecapApiResponse {
  current: RawWrappedPayload;
  previous: RawWrappedPayload;
  source: 'graphql' | 'public';
}

const API_BASE =
  (import.meta.env.VITE_API_BASE as string | undefined)?.replace(/\/+$/, '') ?? '';

export async function fetchLiveRecap(
  username: string,
  year = 2026,
  signal?: AbortSignal,
): Promise<RecapApiResponse> {
  const qs = new URLSearchParams({
    username,
    year: String(year),
  });
  const url = `${API_BASE}/api/recap?${qs.toString()}`;

  let res: Response;
  try {
    res = await fetch(url, { signal, cache: 'no-store' });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    throw new Error("Couldn't reach the recap server. Make sure ../chart is running.");
  }

  let body: { error?: string } & Partial<RecapApiResponse>;
  try {
    body = (await res.json()) as { error?: string } & Partial<RecapApiResponse>;
  } catch {
    throw new Error('Unexpected response from recap server.');
  }

  if (!res.ok) {
    throw new Error(body.error || `Failed to load @${username} (${res.status}).`);
  }

  if (!body.current || !body.previous) {
    throw new Error('Incomplete recap data returned from server.');
  }

  return {
    current: body.current,
    previous: body.previous,
    source: body.source ?? 'public',
  };
}
