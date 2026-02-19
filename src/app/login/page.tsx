// src/app/login/page.tsx (SERVER)
import { redirect } from 'next/navigation';
import LoginForm from '@/components/auth/LoginForm';
import { getCurrentUser } from '@/lib/current-user';

function safeNext(n?: string | string[]) {
    const val = Array.isArray(n) ? n[0] : n;
    if (!val || !val.startsWith('/') || val.startsWith('//')) return '/account';
    return val;
}

export default async function Page({
    searchParams,
}: {
    // в Next 15 это Promise
    searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
    const sp = await searchParams; // ← обязательно await
    const nextUrl = safeNext(sp.next);

    const me = await getCurrentUser();
    if (me) redirect(nextUrl);

    return (
        <main className='p-4 max-w-sm mx-auto'>
            <h1 className='text-xl font-semibold mb-4 text-center'>
                Авторизация
            </h1>
            <LoginForm nextUrl={nextUrl} />
            <p className='mt-3 text-center text-sm'>
                Нет аккаунта?{' '}
                <a
                    className='underline'
                    href={`/register?next=${encodeURIComponent(nextUrl)}`}
                >
                    Зарегистрироваться
                </a>
            </p>
        </main>
    );
}
