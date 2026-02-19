// src/middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import { ACCESS } from './lib/auth';

export function middleware(req: NextRequest) {
    const isProtected = req.nextUrl.pathname.startsWith('/account');
    if (!isProtected) return NextResponse.next();

    const token = req.cookies.get(ACCESS)?.value;
    if (!token) {
        const url = new URL('/login', req.url);
        url.searchParams.set('next', req.nextUrl.pathname);
        return NextResponse.redirect(url);
    }
    return NextResponse.next();
}

export const config = {
    matcher: ['/account/:path*'],
};
