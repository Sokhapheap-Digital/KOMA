/*
 * API client utilities for KOMA frontend.
 * Provides functions to interact with the backend at https://koma-backend-xcek.onrender.com/
 * Uses the environment variable REACT_APP_API_URL if defined, otherwise defaults to the production URL.
 */

export const API_BASE_URL = ((import.meta.env.VITE_API_URL) || (import.meta.env.REACT_APP_API_URL) || 'https://koma-backend-xcek.onrender.com').replace(/\/+$/, ''); // strip trailing slash

/** Helper to get stored access token */
export function getAccessToken(): string | null {
  return localStorage.getItem('koma_access_token');
}

/** Helper to set stored tokens */
export function setTokens(accessToken: string, refreshToken: string) {
  localStorage.setItem('koma_access_token', accessToken);
  localStorage.setItem('koma_refresh_token', refreshToken);
}

/** Helper to clear tokens (e.g., on logout) */
export function clearTokens() {
  localStorage.removeItem('koma_access_token');
  localStorage.removeItem('koma_refresh_token');
}

/** Generic fetch wrapper that includes Authorization header when token is available */
export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  const token = getAccessToken();
  if (token) {
    (headers as any)['Authorization'] = `Bearer ${token}`;
  }
  const response = await fetch(url, { ...options, headers });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${response.status}`);
  }
  return response.json();
}

/** Authentication: Telegram payload */
export async function loginWithTelegram(payload: any) {
  const result = await apiFetch<{ accessToken: string; refreshToken: string; profile: any }>(
    '/api/v1/auth/telegram',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
  setTokens(result.accessToken, result.refreshToken);
  return result.profile;
}

/** Refresh token */
export async function refreshAuth(refreshToken: string) {
  const result = await apiFetch<{ accessToken: string; refreshToken: string }>(
    '/api/v1/auth/refresh',
    {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    }
  );
  setTokens(result.accessToken, result.refreshToken);
  return result;
}

/** Parent profile */
export async function getParentProfile() {
  return apiFetch<any>('/api/v1/parent/profile');
}

export async function updateParentProfile(data: Partial<any>) {
  return apiFetch<any>('/api/v1/parent/profile', { method: 'PUT', body: JSON.stringify(data) });
}

/** Children */
export async function fetchChildren(limit?: number, offset?: number) {
  const qp = new URLSearchParams();
  if (limit !== undefined) qp.append('limit', limit.toString());
  if (offset !== undefined) qp.append('offset', offset.toString());
  const path = `/api/v1/children${qp.toString() ? '?' + qp.toString() : ''}`;
  return apiFetch<any>(path);
}

export async function createChild(childData: any) {
  return apiFetch<any>('/api/v1/children', { method: 'POST', body: JSON.stringify(childData) });
}

export async function updateChild(childId: string, data: any) {
  return apiFetch<any>(`/api/v1/children/${childId}`, { method: 'PUT', body: JSON.stringify(data) });
}

export async function deleteChild(childId: string) {
  return apiFetch<any>(`/api/v1/children/${childId}`, { method: 'DELETE' });
}

/** Vaccines */
export async function completeVaccine(childId: string, vaccineId: string, payload: any) {
  return apiFetch<any>(
    `/api/v1/children/${childId}/vaccines/${vaccineId}/complete`,
    { method: 'PUT', body: JSON.stringify(payload) }
  );
}

export async function uncompleteVaccine(childId: string, vaccineId: string) {
  return apiFetch<any>(
    `/api/v1/children/${childId}/vaccines/${vaccineId}/uncomplete`,
    { method: 'PUT' }
  );
}

export async function addCustomVaccine(childId: string, vaccine: any) {
  return apiFetch<any>(
    `/api/v1/children/${childId}/vaccines/custom`,
    { method: 'POST', body: JSON.stringify(vaccine) }
  );
}

export async function deleteVaccine(childId: string, vaccineId: string) {
  return apiFetch<any>(
    `/api/v1/children/${childId}/vaccines/${vaccineId}`,
    { method: 'DELETE' }
  );
}

/** Growth */
export async function fetchGrowth(childId: string) {
  return apiFetch<any>(`/api/v1/children/${childId}/growth`);
}

export async function addGrowth(childId: string, record: any) {
  return apiFetch<any>(
    `/api/v1/children/${childId}/growth`,
    { method: 'POST', body: JSON.stringify(record) }
  );
}

export async function deleteGrowth(childId: string, growthId: string) {
  return apiFetch<any>(
    `/api/v1/children/${childId}/growth/${growthId}`,
    { method: 'DELETE' }
  );
}
