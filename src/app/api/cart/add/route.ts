import { NextRequest, NextResponse } from 'next/server';
import { getServerApiUrl } from '@/lib/api-config';

const API_URL = getServerApiUrl();

// клиент бьёт сюда → next (server) бьёт на твой Nest
export async function POST(req: NextRequest) {
    const body = await req.json();
    const r = await fetch(`${API_URL}/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    return new NextResponse(r.body, {
        status: r.status,
        headers: {
            'content-type': r.headers.get('content-type') ?? 'application/json',
        },
    });
}
