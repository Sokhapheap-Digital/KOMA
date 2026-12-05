/*
 * API client utilities for KOMA frontend.
 * Provides functions to interact with the backend at https://koma-backend-xcek.onrender.com/
 * Override with VITE_API_URL at build time (Vite only exposes variables prefixed with VITE_).
 */

import { Child, DueReminderItem, BotConnectivityStatus, ParentProfile, VaccineDose, GrowthRecord } from './types';

export const API_BASE_URL = (
  import.meta.env.REACT_APP_API_URL ||
  import.meta.env.VITE_API_URL ||
  'https://koma-backend-xcek.onrender.com'
).replace(/\/+$/, ''); // strip trailing slash

export const TELEGRAM_BOT_USERNAME = import.meta.env.VITE_TELEGRAM_BOT_USERNAME || 'koma_login_bot';

/** Fired on window when the refresh token is rejected, so the app can return to the login screen. */
export const SESSION_EXPIRED_EVENT = 'koma:session-expired';

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Helper to get stored access token */
export function getAccessToken(): string | null {
  return localStorage.getItem('koma_access_token');
}

/** Helper to get stored refresh token */
export function getRefreshToken(): string | null {
  return localStorage.getItem('koma_refresh_token');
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

let refreshPromise: Promise<string | null> | null = null;

/** Refreshes the access token once, however many requests hit a 401 at the same time. */
function refreshAccessToken(): Promise<string | null> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return Promise.resolve(null);

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const refreshRes = await fetch(`${API_BASE_URL}/api/v1/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        });

        if (!refreshRes.ok) {
          clearTokens();
          window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
          return null;
        }

        const data = await refreshRes.json();
        setTokens(data.accessToken, data.refreshToken);
        return data.accessToken as string;
      } catch {
        // Network failure: keep the tokens so the session survives a brief offline period.
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}

/** Generic fetch wrapper that includes Authorization header when token is available and handles token refresh */
export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string> || {}),
  };

  // Only set Content-Type to application/json if body is not FormData
  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const token = getAccessToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  let response = await fetch(url, { ...options, headers });

  // Handle 401 Unauthorized by attempting to refresh token
  if (response.status === 401 && !path.startsWith('/api/v1/auth/')) {
    const retryToken = await refreshAccessToken();
    if (retryToken) {
      headers['Authorization'] = `Bearer ${retryToken}`;
      response = await fetch(url, { ...options, headers });
    }
  }

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    const detail = Array.isArray(err.details) && err.details[0]
      ? `: ${err.details[0].field ? `${err.details[0].field} - ` : ''}${err.details[0].message}`
      : '';
    throw new ApiError(`${err.error || `HTTP ${response.status}`}${detail}`, response.status);
  }
  return response.json();
}

/** The backend accepts http(s) URLs and compressed image data URLs; anything else (e.g. blob:) is dropped. */
function withStorablePhoto<T extends { photoUrl?: string | null }>(data: T): T {
  const photoUrl = data.photoUrl;
  if (photoUrl && !/^https?:\/\//i.test(photoUrl) && !/^data:image\//i.test(photoUrl)) {
    const { photoUrl: _unsupported, ...rest } = data;
    return rest as T;
  }
  return data;
}

/** Authentication: Telegram widget payload */
export async function loginWithTelegram(payload: any) {
  const result = await apiFetch<{
    success: boolean;
    accessToken: string;
    refreshToken: string;
    parent?: ParentProfile;
    profile?: ParentProfile;
  }>('/api/v1/auth/telegram', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  if (result.accessToken && result.refreshToken) {
    setTokens(result.accessToken, result.refreshToken);
  }
  return result.parent || result.profile;
}

/** Demo login (active when DEMO_MODE=true on backend or developer mode) */
export async function loginDemo(customId?: number, customUsername?: string, name?: string, nameKh?: string) {
  const body: Record<string, any> = {};
  if (customId) {
    body.telegramId = customId;
    if (customUsername) body.telegramUsername = customUsername;
  }
  if (name) body.name = name;
  if (nameKh) body.nameKh = nameKh;

  const result = await apiFetch<{
    success: boolean;
    accessToken: string;
    refreshToken: string;
    parent: ParentProfile;
  }>('/api/v1/auth/demo-login', {
    method: 'POST',
    body: JSON.stringify(body),
  });
  if (result.accessToken && result.refreshToken) {
    setTokens(result.accessToken, result.refreshToken);
  }
  return result.parent;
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

/** Logout */
export async function logout() {
  const refreshToken = getRefreshToken();
  try {
    if (refreshToken) {
      await apiFetch('/api/v1/auth/logout', {
        method: 'POST',
        body: JSON.stringify({ refreshToken }),
      });
    }
  } catch (e) {
    console.error('Logout error:', e);
  } finally {
    clearTokens();
  }
}

/** Parent profile */
export async function getParentProfile(): Promise<ParentProfile> {
  return apiFetch<ParentProfile>('/api/v1/parent/profile');
}

export async function updateParentProfile(data: Partial<ParentProfile>) {
  return apiFetch<ParentProfile>('/api/v1/parent/profile', {
    method: 'PUT',
    body: JSON.stringify(withStorablePhoto(data)),
  });
}

/** PIN Management */
export async function updatePin(currentPin: string | undefined, newPin: string) {
  return apiFetch<{ success: boolean; message: string }>('/api/v1/parent/pin', {
    method: 'PUT',
    body: JSON.stringify({ currentPin, newPin }),
  });
}

export async function verifyPin(pin: string) {
  return apiFetch<{ valid: boolean; error?: string }>('/api/v1/parent/pin/verify', {
    method: 'POST',
    body: JSON.stringify({ pin }),
  });
}

/** Children */
export async function fetchChildById(childId: string): Promise<Child> {
  return apiFetch<Child>(`/api/v1/children/${childId}`);
}

export async function fetchChildren(limit?: number, offset?: number): Promise<Child[]> {
  const qp = new URLSearchParams();
  if (limit !== undefined) qp.append('limit', limit.toString());
  if (offset !== undefined) qp.append('offset', offset.toString());
  const path = `/api/v1/children${qp.toString() ? '?' + qp.toString() : ''}`;
  const res = await apiFetch<any>(path);
  const children = Array.isArray(res) ? res : (res?.children || []);

  // Fetch full details (vaccines & growthRecords) for each child if not already embedded
  const fullChildren = await Promise.all(
    children.map(async (c: any) => {
      if (Array.isArray(c.vaccines) && c.vaccines.length > 0) {
        return c;
      }
      try {
        const full = await fetchChildById(c.id);
        return {
          ...c,
          ...full,
          vaccines: full.vaccines || [],
          growthRecords: full.growthRecords || [],
        };
      } catch {
        return {
          ...c,
          vaccines: c.vaccines || [],
          growthRecords: c.growthRecords || [],
        };
      }
    })
  );

  return fullChildren;
}

export async function createChild(childData: any): Promise<Child> {
  return apiFetch<Child>('/api/v1/children', {
    method: 'POST',
    body: JSON.stringify(withStorablePhoto(childData)),
  });
}

export async function updateChild(childId: string, data: any): Promise<Child> {
  return apiFetch<Child>(`/api/v1/children/${childId}`, {
    method: 'PUT',
    body: JSON.stringify(withStorablePhoto(data)),
  });
}

export async function deleteChild(childId: string): Promise<{ success: boolean; message: string }> {
  return apiFetch<{ success: boolean; message: string }>(`/api/v1/children/${childId}`, {
    method: 'DELETE',
  });
}

/** Vaccines */
export async function fetchVaccines(childId: string, filter?: string) {
  const path = `/api/v1/children/${childId}/vaccines${filter ? `?filter=${encodeURIComponent(filter)}` : ''}`;
  return apiFetch<{ vaccines: any[] }>(path);
}

export async function completeVaccine(childId: string, vaccineId: string, payload: {
  completedDate: string;
  hospital: string;
  lotNumber?: string;
  notes?: string;
}) {
  return apiFetch<VaccineDose>(
    `/api/v1/children/${childId}/vaccines/${vaccineId}/complete`,
    { method: 'PUT', body: JSON.stringify(payload) }
  );
}

export async function uncompleteVaccine(childId: string, vaccineId: string) {
  return apiFetch<VaccineDose>(
    `/api/v1/children/${childId}/vaccines/${vaccineId}/uncomplete`,
    { method: 'PUT' }
  );
}

export async function updateVaccineDueDate(childId: string, vaccineId: string, dueDate: string) {
  return apiFetch<VaccineDose>(
    `/api/v1/children/${childId}/vaccines/${vaccineId}/due-date`,
    { method: 'PUT', body: JSON.stringify({ dueDate }) }
  );
}

export async function addCustomVaccine(childId: string, vaccine: any) {
  return apiFetch<VaccineDose>(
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
  return apiFetch<{ growthRecords: any[] }>(`/api/v1/children/${childId}/growth`);
}

export async function addGrowth(childId: string, record: any) {
  return apiFetch<GrowthRecord>(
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

/** Reminders & Connectivity */
export async function fetchDueReminders(): Promise<{ dueReminders: DueReminderItem[] }> {
  return apiFetch<{ dueReminders: DueReminderItem[] }>('/api/v1/reminders/due');
}

export async function markReminderAsRead(reminderId: string) {
  return apiFetch<{ success: boolean; message: string; reminder?: any }>(
    `/api/v1/reminders/${reminderId}/read`,
    { method: 'PUT' }
  );
}

export async function checkBotConnectivity(): Promise<BotConnectivityStatus> {
  return apiFetch<BotConnectivityStatus>('/api/v1/reminders/connectivity');
}

export async function sendDeveloperReminder(payload: {
  telegramId: number;
  childName: string;
  vaccineName: string;
  dueDate: string;
  daysRemaining: number;
  reminderId?: string;
  language?: 'en' | 'kh';
  customMessage?: string;
}) {
  return apiFetch<{ success: boolean; message: string; result?: any }>('/api/v1/reminders/developer-send', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function triggerReminderCron() {
  return apiFetch<{ success: boolean; message: string; result?: any }>('/api/v1/reminders/trigger-cron', {
    method: 'POST',
  });
}

/** Media / File Upload */
export async function uploadMedia(file: File): Promise<{ url: string; thumbnailUrl: string }> {
  const formData = new FormData();
  formData.append('file', file);
  return apiFetch<{ url: string; thumbnailUrl: string }>('/api/v1/media/upload', {
    method: 'POST',
    body: formData,
  });
}

/** Reference Data */
export async function fetchHospitals(): Promise<{ hospitals: Array<{ en: string; kh: string } | string> }> {
  return apiFetch<{ hospitals: Array<{ en: string; kh: string } | string> }>('/api/v1/reference/hospitals');
}

export async function fetchWhoGrowthStandards(): Promise<{ whoStandards: any }> {
  return apiFetch<{ whoStandards: any }>('/api/v1/reference/who-growth-standards');
}
