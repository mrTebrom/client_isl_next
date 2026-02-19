// src/app/api/auth/refresh/route.ts
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { setAuthCookies, REFRESH } from '@/lib/auth';
const API = process.env.BACKEND_URL || 'http://localhost:1234/api';

export async function POST() {
    const store = await cookies(); // ← await
    const refresh = store.get(REFRESH)?.value; // или 'refresh_token'
    if (!refresh) return NextResponse.json({ ok: false }, { status: 401 });

    const r = await fetch(`${API}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // формат под ваш бэкенд
        body: JSON.stringify({ refreshToken: refresh }),
    });

    if (!r.ok) return NextResponse.json({ ok: false }, { status: 401 });

    const data = await r.json(); // { accessToken, refreshToken }
    const res = NextResponse.json({ ok: true });
    setAuthCookies(res, {
        access: data.accessToken,
        refresh: data.refreshToken,
    });
    return res;
}
