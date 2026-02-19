// app/api/account/avatar/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerApiUrl } from '@/lib/api-config';

const API_URL = getServerApiUrl();

export async function POST(req: NextRequest) {
    const form = await req.formData(); // ожидаем поле file
    const r = await fetch(`${API_URL}/uploads`, {
        method: 'POST',
        body: form,
        // пробрось куки/заголовки при необходимости
    });

    // просто прокинем ответ как есть
    return new NextResponse(r.body, {
        status: r.status,
        headers: {
            'content-type': r.headers.get('content-type') ?? 'text/plain',
        },
    });
}
