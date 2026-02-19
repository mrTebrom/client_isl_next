// src/app/register/page.tsx (SERVER)
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/current-user';
import RegisterForm from '@/components/auth/RegisterForm';

function safeNext(n?: string | string[]) {
    const val = Array.isArray(n) ? n[0] : n;
    if (!val || !val.startsWith('/') || val.startsWith('//')) return '/account';
    return val;
}

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
    const sp = await searchParams;
    const nextUrl = safeNext(sp.next);

    const me = await getCurrentUser();
    if (me) redirect(nextUrl);

    return (
        <main className='p-4 max-w-sm mx-auto'>
            <h1 className='text-xl font-semibold mb-4 text-center'>
                Регистрация
            </h1>
            <RegisterForm nextUrl={nextUrl} />
            <p className='mt-3 text-center text-sm'>
                Уже есть аккаунт?{' '}
                <a
                    className='underline'
                    href={`/login?next=${encodeURIComponent(nextUrl)}`}
                >
                    Войти
                </a>
            </p>
        </main>
    );
}
