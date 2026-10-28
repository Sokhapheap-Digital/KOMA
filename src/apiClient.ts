/*
 * API client utilities for KOMA frontend.
 * Provides functions to interact with the backend at https://koma-backend-xcek.onrender.com/
 * Uses the environment variable VITE_API_URL or REACT_APP_API_URL if defined.
 */

import { Child, DueReminderItem, BotConnectivityStatus, ParentProfile } from './types';

export const API_BASE_URL = ((import.meta.env.VITE_API_URL) || (import.meta.env.REACT_APP_API_URL) || 'https://koma-backend-xcek.onrender.com').replace(/\/+$/, ''); // strip trailing slash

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

let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

function subscribeTokenRefresh(cb: (token: string) => void) {
  refreshSubscribers.push(cb);
}

function onRefreshed(token: string) {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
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
  if (response.status === 401 && !path.includes('/auth/')) {
    const refreshToken = getRefreshToken();
    if (refreshToken) {
      if (!isRefreshing) {
        isRefreshing = true;
        try {
          const refreshRes = await fetch(`${API_BASE_URL}/api/v1/auth/refresh`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refreshToken }),
          });

          if (refreshRes.ok) {
            const data = await refreshRes.json();
            setTokens(data.accessToken, data.refreshToken);
            onRefreshed(data.accessToken);
          } else {
            clearTokens();
          }
        } catch {
          clearTokens();
        } finally {
          isRefreshing = false;
        }
      }

      // Wait for refresh to complete if ongoing
      const retryToken = await new Promise<string | null>((resolve) => {
        if (!isRefreshing) {
          resolve(getAccessToken());
        } else {
          subscribeTokenRefresh((newToken) => resolve(newToken));
        }
      });

      if (retryToken) {
        headers['Authorization'] = `Bearer ${retryToken}`;
        response = await fetch(url, { ...options, headers });
      }
    }
  }

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${response.status}`);
  }
  return response.json();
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
    body: JSON.stringify(data),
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
  const sanitized = { ...childData };
  // Ensure photoUrl is either a valid URL or empty string for backend zod validator
  if (sanitized.photoUrl && !sanitized.photoUrl.startsWith('http')) {
    delete sanitized.photoUrl;
  }
  return apiFetch<Child>('/api/v1/children', {
    method: 'POST',
    body: JSON.stringify(sanitized),
  });
}

export async function updateChild(childId: string, data: any): Promise<Child> {
  const sanitized = { ...data };
  if (sanitized.photoUrl && !sanitized.photoUrl.startsWith('http')) {
    delete sanitized.photoUrl;
  }
  return apiFetch<Child>(`/api/v1/children/${childId}`, {
    method: 'PUT',
    body: JSON.stringify(sanitized),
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

export async function updateVaccineDueDate(childId: string, vaccineId: string, dueDate: string) {
  return apiFetch<any>(
    `/api/v1/children/${childId}/vaccines/${vaccineId}/due-date`,
    { method: 'PUT', body: JSON.stringify({ dueDate }) }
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
  return apiFetch<{ growthRecords: any[] }>(`/api/v1/children/${childId}/growth`);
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
