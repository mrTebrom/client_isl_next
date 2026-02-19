// src/components/account/AvatarPicker.tsx
'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { API_URL, IMAGE_URL } from '@/var/api';

const API_BASE = API_URL;

type Props = {
    userId: number;
    avatar?: string | null;
    initials: string;
};

export default function AvatarPicker({ userId, avatar, initials }: Props) {
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(
        avatar ? IMAGE_URL + avatar : null,
    );
    const [, setBusy] = useState(false);
    const [err, setErr] = useState<string | null>(null);

    function pickFile() {
        inputRef.current?.click();
    }

    async function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            setErr('Можно загружать только изображения');
            e.target.value = '';
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            setErr('Файл слишком большой (макс. 5 МБ)');
            e.target.value = '';
            return;
        }

        setBusy(true);
        setErr(null);

        try {
            // 1) upload
            const fd = new FormData();
            fd.append('pictures', file); // <-- совпадает с FileInterceptor('pictures')

            const up = await fetch(`${API_BASE}/uploads`, {
                method: 'POST',
                body: fd,
                credentials: 'include',
            });
            if (!up.ok) throw new Error('Не удалось загрузить файл');
            const { url } = (await up.json()) as { url: string };
            if (!url) throw new Error('Сервер не вернул путь к файлу');

            // отрисуем превью сразу
            setPreview(IMAGE_URL + url);

            // 2) сохранить в БД
            const r = await fetch(`${API_BASE}/user/${userId}/avatar`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ avatar: url }),
            });
            if (!r.ok) throw new Error('Не удалось сохранить аватар');

            router.refresh();
        } catch (e: any) {
            setErr(e.message || 'Ошибка загрузки');
        } finally {
            setBusy(false);
            if (inputRef.current) inputRef.current.value = '';
        }
    }

    return (
        <div className='flex items-center gap-3'>
            <div className='relative' onClick={pickFile}>
                {preview ? (
                    <img
                        src={preview}
                        alt='Аватар'
                        className='w-12 h-12 rounded-full object-cover border'
                    />
                ) : (
                    <div className='w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-lg font-semibold text-gray-700'>
                        {initials}
                    </div>
                )}
            </div>

            <input
                ref={inputRef}
                type='file'
                accept='image/*'
                className='hidden'
                onChange={onFileChange}
            />

            {err && <p className='text-xs text-red-500'>{err}</p>}
        </div>
    );
}
