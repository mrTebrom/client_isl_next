import { Suspense } from 'react';
import FavListClient from './FavListClient';
// Клиентский компонент подключаем динамически (без SSR)

export default function Page() {
    return (
        <main className='px-[15px] py-4'>
            <h1 className='text-xl font-semibold mb-3'>Закладки</h1>
            <Suspense fallback={<div>Загрузка…</div>}>
                <FavListClient />
            </Suspense>
        </main>
    );
}
