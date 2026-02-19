// src/lib/current-user.ts
import { getAccessTokenServer } from './auth';

const API = (process.env.BACKEND_URL || 'http://localhost:1234/api').replace(
    /\/$/,
    '',
);
// API сейчас: http://localhost:1234/api

export async function getCurrentUser() {
    const token = await getAccessTokenServer();
    if (!token) return null;

    // если у тебя endpoint именно /auth/me — оставь '/auth/me'
    // если /me без префикса — поменяй на `${API}/me`
    const r = await fetch(`${API}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
    });

    if (!r.ok) return null;
    return r.json();
}
