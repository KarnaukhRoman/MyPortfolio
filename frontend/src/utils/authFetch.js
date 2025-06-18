import { useAuth } from '../context/AuthContext';

export async function authFetch(url, options = {}, auth) {
  let accessToken = auth?.accessToken || localStorage.getItem('token');
  let refreshToken = auth?.refreshToken || localStorage.getItem('refresh_token');
  let response;

  // Добавляем access token в заголовки, если есть
  const headers = {
    ...(options.headers || {}),
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
  };

  try {
    response = await fetch(url, { ...options, headers });
    if (response.status !== 401) {
      return response;
    }
    // Если 401 — пробуем обновить токен
    if (!refreshToken) throw new Error('No refresh token');
    const refreshRes = await fetch(`${import.meta.env.VITE_API_URL}/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `refresh_token=${encodeURIComponent(refreshToken)}`,
    });
    if (!refreshRes.ok) throw new Error('Refresh failed');
    const refreshData = await refreshRes.json();
    // Сохраняем новый access token
    localStorage.setItem('token', refreshData.access_token);
    if (auth?.login) auth.login(refreshData.access_token, refreshToken);
    // Повторяем исходный запрос с новым токеном
    const retryHeaders = {
      ...headers,
      Authorization: `Bearer ${refreshData.access_token}`,
    };
    return await fetch(url, { ...options, headers: retryHeaders });
  } catch (err) {
    if (auth?.logout) auth.logout();
    throw err;
  }
} 