// src/components/auth/RegisterForm.tsx (CLIENT)
'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function RegisterForm({
    nextUrl = '/account',
}: {
    nextUrl?: string;
}) {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [phone, setPhone] = useState('');
    const [err, setErr] = useState<string | null>(null);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErr(null);
        const r = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, username, phone }), // подстрой под свой бек
        });
        const data = await r.json().catch(() => null);
        if (!r.ok) {
            setErr(data?.message || 'Не удалось зарегистрироваться');
            return;
        }
        router.replace(nextUrl);
        router.refresh();
    }

    return (
        <form onSubmit={onSubmit} className='space-y-3'>
            <input
                className='w-full border rounded px-3 h-10'
                placeholder='Имя'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <input
                className='w-full border rounded px-3 h-10'
                placeholder='Email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                className='w-full border rounded px-3 h-10'
                placeholder='Телефон'
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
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
                Создать аккаунт
            </button>
        </form>
    );
}
