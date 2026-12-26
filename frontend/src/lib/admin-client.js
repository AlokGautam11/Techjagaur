'use client';

export async function adminRequest(url, options = {}) {
  const token = localStorage.getItem('adminToken');
  const response = await fetch(url, {
    ...options,
    cache: 'no-store',
    headers: {
      ...(token ? {
        Authorization: `Bearer ${token}`
      } : {}),
      ...options.headers
    }
  });
  const data = await response.json().catch(() => ({
    message: 'The server returned an unexpected response.'
  }));
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem('adminToken');
      window.dispatchEvent(new Event('academy-session-expired'));
    }
    throw new Error(data.message || 'The request could not be completed.');
  }
  return data;
}
export function academyUpdated() {
  window.dispatchEvent(new Event('academy-updated'));
}
