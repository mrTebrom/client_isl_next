// src/components/account/LogoutDangerZone.tsx
'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LogoutDangerZone() {
    const router = useRouter();
    const [busy, setBusy] = useState(false);

    async function logout() {
        setBusy(true);
        await fetch('/api/auth/logout', { method: 'POST' });
        setBusy(false);
        router.replace('/login');
        router.refresh();
    }

    async function removeAccount() {
        if (!confirm('Удалить аккаунт без возможности восстановления?')) return;
        setBusy(true);
        await fetch('/api/account/delete', { method: 'DELETE' });
        setBusy(false);
        router.replace('/');
        router.refresh();
    }

    return (
        <section className='space-y-2'>
            <button
                onClick={logout}
                disabled={busy}
                className='w-full h-10 rounded-md border text-gray-700 disabled:opacity-60'
            >
                Выйти
            </button>
            <button
                onClick={removeAccount}
                disabled={busy}
                className='w-full h-10 rounded-md border border-red-300 text-red-600 disabled:opacity-60'
            >
                Удалить аккаунт
            </button>
        </section>
    );
}
