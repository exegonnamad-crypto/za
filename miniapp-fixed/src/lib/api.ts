// src/lib/api.ts

// Hardcoded fallback — if the env var is missing (e.g. Netlify forgot), still works
const BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  'https://edscds-production.up.railway.app'
).replace(/\/$/, '');

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('jwt');
}

async function req<T>(method: string, path: string, body?: unknown, auth = true): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (auth) {
    const t = getToken();
    if (t) headers['Authorization'] = `Bearer ${t}`;
  }

  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Network error — check your connection and try again.');
  }

  const contentType = res.headers.get('content-type') || '';
  let data: any;

  if (contentType.includes('application/json')) {
    try { data = await res.json(); }
    catch { throw new Error(`Server error (${res.status}). Please try again.`); }
  } else {
    await res.text().catch(() => '');
    if (res.status === 401) throw new Error('Session expired. Please restart the app.');
    if (res.status === 404) throw new Error('API endpoint not found. Check your app URL config.');
    if (res.status >= 500) throw new Error('Server is temporarily unavailable. Please try again.');
    throw new Error(`Unexpected server response (${res.status}). Please try again.`);
  }

  if (!res.ok) {
    if (res.status === 401 && typeof window !== 'undefined') localStorage.removeItem('jwt');
    throw new Error(data?.message || data?.error || `Request failed (${res.status})`);
  }

  return data;
}

export const api = {
  get:        <T>(path: string)                => req<T>('GET',    path),
  post:       <T>(path: string, body: unknown) => req<T>('POST',   path, body),
  put:        <T>(path: string, body: unknown) => req<T>('PUT',    path, body),
  delete:     <T>(path: string)                => req<T>('DELETE', path),
  postPublic: <T>(path: string, body: unknown) => req<T>('POST',   path, body, false),
};
