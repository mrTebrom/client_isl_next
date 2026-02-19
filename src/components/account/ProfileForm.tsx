// src/components/account/ProfileForm.tsx
'use client';

import { useState } from 'react';

type Profile = {
    displayName: string;
    email: string;
    phone: string;
    address: string;
    birthDate: string; // YYYY-MM-DD
};

export default function ProfileForm({ initial }: { initial: Profile }) {
    const [form, setForm] = useState<Profile>(initial);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState<string | null>(null);

    function set<K extends keyof Profile>(key: K, v: Profile[K]) {
        setForm((s) => ({ ...s, [key]: v }));
    }

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true);
        setMsg(null);
        const r = await fetch('/api/account/profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        });
        setSaving(false);
        if (r.ok) setMsg('Изменения сохранены');
        else setMsg('Не удалось сохранить изменения');
    }

    return (
        <section className='rounded-xl border bg-white p-4'>
            <h3 className='text-sm font-semibold text-gray-700 mb-3'>
                Персональная информация
            </h3>

            <form onSubmit={onSubmit} className='space-y-3'>
                <label className='block'>
                    <span className='text-xs text-gray-500'>
                        Как к вам обращаться
                    </span>
                    <input
                        className='mt-1 w-full h-10 rounded-md border px-3 text-sm'
                        value={form.displayName}
                        onChange={(e) => set('displayName', e.target.value)}
                        placeholder='Иван Иванов'
                    />
                </label>

                <label className='block'>
                    <span className='text-xs text-gray-500'>Email</span>
                    <input
                        type='email'
                        className='mt-1 w-full h-10 rounded-md border px-3 text-sm'
                        value={form.email}
                        onChange={(e) => set('email', e.target.value)}
                        placeholder='you@example.com'
                    />
                </label>

                <label className='block'>
                    <span className='text-xs text-gray-500'>
                        Номер телефона
                    </span>
                    <input
                        className='mt-1 w-full h-10 rounded-md border px-3 text-sm'
                        value={form.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        placeholder='+7 (___) ___-__-__'
                    />
                </label>

                <label className='block'>
                    <span className='text-xs text-gray-500'>
                        Адрес доставки
                    </span>
                    <input
                        className='mt-1 w-full h-10 rounded-md border px-3 text-sm'
                        value={form.address}
                        onChange={(e) => set('address', e.target.value)}
                        placeholder='Город, улица, дом, квартира'
                    />
                </label>

                <label className='block'>
                    <span className='text-xs text-gray-500'>Дата рождения</span>
                    <input
                        type='date'
                        className='mt-1 w-full h-10 rounded-md border px-3 text-sm'
                        value={form.birthDate}
                        onChange={(e) => set('birthDate', e.target.value)}
                    />
                </label>

                {msg && <p className='text-xs text-gray-500'>{msg}</p>}

                <button
                    className='w-full h-10 rounded-md bg-gray-800 text-white text-sm disabled:opacity-60'
                    disabled={saving}
                >
                    {saving ? 'Сохранение…' : 'Сохранить'}
                </button>
            </form>
        </section>
    );
}
