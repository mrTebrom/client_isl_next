// src/components/auth/LoginForm.tsx (CLIENT)
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginForm({
    nextUrl = '/account',
}: {
    nextUrl?: string;
}) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [err, setErr] = useState<string | null>(null);
    const router = useRouter();

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErr(null);
        const r = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        const data = await r.json().catch(() => null);
        if (!r.ok) {
            setErr(data?.message || 'Не удалось войти');
            return;
        }
        router.replace(nextUrl); // ← на аккаунт/next
        router.refresh();
    }

    return (
        <form onSubmit={onSubmit} className='space-y-3'>
            <input
                className='w-full border rounded px-3 h-10'
                placeholder='Email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                className='w-full border rounded px-3 h-10'
                placeholder='Пароль'
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            {err && <p className='text-sm text-red-600'>{err}</p>}
            <button className='w-full h-10 rounded bg-gray-800 text-white'>
                Войти
            </button>
        </form>
    );
}
