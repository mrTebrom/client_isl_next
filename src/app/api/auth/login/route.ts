// src/app/api/auth/login/route.ts
import { NextResponse } from 'next/server';
import { setAuthCookies } from '@/lib/auth';

const API = process.env.BACKEND_URL || 'http://localhost:1234/api';

export async function POST(req: Request) {
    const body = await req.json(); // { email, password }
    const r = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    if (!r.ok) return NextResponse.json({ ok: false }, { status: 401 });
    const data = await r.json(); // { accessToken, refreshToken }
    // console.log(data);
    const res = NextResponse.json({ ok: true });
    setAuthCookies(res, {
        access: data.accessToken,
        refresh: data.refreshToken,
    });
    return res;
}
