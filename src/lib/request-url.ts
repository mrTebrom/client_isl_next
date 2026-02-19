import { headers } from 'next/headers';

export async function getRequestUrl(): Promise<URL> {
    const h = await headers(); // <— ВАЖНО: await

    const proto = h.get('x-forwarded-proto') ?? 'http';
    const host = h.get('x-forwarded-host') ?? h.get('host')!;
    const pathQ = h.get('next-url') ?? '/';
    // console.log(pathQ, proto);
    return new URL(`${proto}://${host}${pathQ}`);
}

// Если нужен только путь:
export async function getPathname(): Promise<string> {
    return (await getRequestUrl()).pathname;
}
