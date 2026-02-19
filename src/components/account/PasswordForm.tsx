//src/components/account/PasswordForm.tsx
'use client';

import { useState } from 'react';

export default function PasswordForm() {
    const [currentPassword, setCurrent] = useState('');
    const [newPassword, setNew] = useState('');
    const [confirm, setConfirm] = useState('');
    const [msg, setMsg] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setMsg(null);
        if (newPassword !== confirm) {
            setMsg('Пароли не совпадают');
            return;
        }
        setSaving(true);
        const r = await fetch('/api/account/password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ currentPassword, newPassword }),
        });
        setSaving(false);
        if (r.ok) {
            setMsg('Пароль обновлён');
            setCurrent('');
            setNew('');
            setConfirm('');
        } else {
            setMsg('Не удалось обновить пароль');
        }
    }

    return (
        <section className='rounded-xl border bg-white p-4'>
            <h3 className='text-sm font-semibold text-gray-700 mb-3'>
                Изменить пароль
            </h3>

            <form onSubmit={onSubmit} className='space-y-3'>
                <label className='block'>
                    <span className='text-xs text-gray-500'>
                        Текущий пароль
                    </span>
                    <input
                        type='password'
                        className='mt-1 w-full h-10 rounded-md border px-3 text-sm'
                        value={currentPassword}
                        onChange={(e) => setCurrent(e.target.value)}
                        placeholder='Введите текущий пароль'
                    />
                </label>

                <label className='block'>
                    <span className='text-xs text-gray-500'>Новый пароль</span>
                    <input
                        type='password'
                        className='mt-1 w-full h-10 rounded-md border px-3 text-sm'
                        value={newPassword}
                        onChange={(e) => setNew(e.target.value)}
                        placeholder='Введите новый пароль'
                    />
                </label>

                <label className='block'>
                    <span className='text-xs text-gray-500'>
                        Подтвердите пароль
                    </span>
                    <input
                        type='password'
                        className='mt-1 w-full h-10 rounded-md border px-3 text-sm'
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        placeholder='Повторите новый пароль'
                    />
                </label>

                <p className='text-[11px] text-gray-500'>
                    Длина пароля не менее 8 символов, смешайте заглавные и
                    строчные буквы и цифры.
                </p>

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
