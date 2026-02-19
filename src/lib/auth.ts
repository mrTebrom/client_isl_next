// src/lib/auth.ts
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const ACCESS = 'access_token';
export const REFRESH = 'refresh_token';

export function setAuthCookies(
    res: NextResponse,
    tokens: { access: string; refresh: string },
) {
    const base = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax' as const,
        path: '/',
    };
    res.cookies.set(ACCESS, tokens.access, { ...base, maxAge: 60 * 15 });
    res.cookies.set(REFRESH, tokens.refresh, {
        ...base,
        maxAge: 60 * 60 * 24 * 30,
    });
}

export function clearAuthCookies(res: NextResponse) {
    res.cookies.set(ACCESS, '', { path: '/', maxAge: 0 });
    res.cookies.set(REFRESH, '', { path: '/', maxAge: 0 });
}

// В Next 15 cookies() — асинхронная
export async function getAccessTokenServer(): Promise<string | null> {
    const store = await cookies();
    return store.get(ACCESS)?.value ?? null;
}
