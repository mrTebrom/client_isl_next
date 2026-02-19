// src/app/api/auth/register/route.ts (SERVER)
import { NextResponse } from 'next/server';
import { setAuthCookies } from '@/lib/auth';

const API = process.env.BACKEND_URL || 'http://localhost:1234/api';

export async function POST(req: Request) {
    const body = await req.json();
    const r = await fetch(`${API}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

    const data = await r.json().catch(() => null);

    if (!r.ok) {
        return NextResponse.json(
            { ok: false, message: data?.message || 'Регистрация не удалась' },
            { status: r.status },
        );
    }

    // Если бэк сразу отдаёт токены — ставим куки
    const res = NextResponse.json({ ok: true });
    if (data?.accessToken && data?.refreshToken) {
        setAuthCookies(res, {
            access: data.accessToken,
            refresh: data.refreshToken,
        });
        return res;
    }

    // Если токенов нет — логинимся теми же данными (fallback)
    try {
        const lr = await fetch(`${API}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: body.email,
                password: body.password,
            }),
        });
        const ld = await lr.json().catch(() => null);
        if (lr.ok && ld?.accessToken && ld?.refreshToken) {
            setAuthCookies(res, {
                access: ld.accessToken,
                refresh: ld.refreshToken,
            });
        }
    } catch {}

    return res;
}
