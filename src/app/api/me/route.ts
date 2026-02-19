// src/app/api/me/route.ts
import { NextResponse } from 'next/server';
import { getAccessTokenServer } from '@/lib/auth';
const API = process.env.BACKEND_URL || 'http://localhost:1234/api';

export async function GET() {
    const token = await getAccessTokenServer();
    if (!token) return NextResponse.json({ ok: false }, { status: 401 });

    const r = await fetch(`${API}/me`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
    });
    return NextResponse.json(await r.json(), { status: r.status });
}
