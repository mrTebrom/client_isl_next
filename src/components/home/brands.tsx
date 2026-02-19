// src/components/home/brands.tsx
import Image from 'next/image';
import { apiFetch } from '@/hook/axios';
import { API_URL, IMAGE_URL } from '@/var/api';
import type { BrandModel } from '@/types/brand';
import s from '@/styles/hscroll.module.css';

export default async function BrandsStrip({
    title = 'Премиальные Бренды',
}: {
    title?: string;
}) {
    const brands = await apiFetch<BrandModel[]>(
        `${API_URL.replace(/\/$/, '')}/brands`,
        process.env.NODE_ENV === 'production'
            ? { next: { revalidate: 300, tags: ['brands'] } }
            : { cache: 'no-store' },
    );

    if (!brands?.length) return null;

    return (
        <section className='mt-6'>
            <h2 className='text-[20px] font-medium text-[#374151] mb-3'>
                {title}
            </h2>

            <ul
                className={`${s.scroller} -mx-[15px] px-[15px] flex gap-3 snap-x snap-mandatory`}
            >
                {brands.map((b) => (
                    <li key={b.id} className='snap-start shrink-0 w-[156px]'>
                        <p
                            className='block rounded-2xl border border-[#E5E7EB] bg-white p-3'
                            aria-label={`Бренд: ${b.name}`}
                        >
                            {/* Контейнер 111px, фиксирован, центрируем */}
                            <span className='mx-auto flex items-center justify-center w-[111px] h-[77px] overflow-hidden rounded-xl'>
                                {/* Изображение 77x48 строго по атрибутам */}
                                <Image
                                    src={`${IMAGE_URL}${b.image}`}
                                    alt={b.name}
                                    width={77}
                                    height={48}
                                    className='object-contain'
                                />
                            </span>

                            <span className='mt-2 block text-center text-[15px] text-[#374151] line-clamp-1'>
                                {b.name}
                            </span>
                        </p>
                    </li>
                ))}
            </ul>
        </section>
    );
}
