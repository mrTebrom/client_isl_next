// components/home/leader.tsx  (или твой путь)
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { LeaderModel } from '@/types/leader';
import { normalizeImageUrl } from '@/lib/image-utils';
import { useDiscount } from '@/hook/useDiscount';
import s from '@/styles/hscroll.module.css';

function formatPriceKZT(value: string | number) {
    const n = typeof value === 'string' ? Number(value) : value;
    if (Number.isNaN(n)) return '—';
    return new Intl.NumberFormat('ru-KZ', {
        style: 'currency',
        currency: 'KZT',
        maximumFractionDigits: 0,
    }).format(n);
}

const toSrc = (u?: string) => normalizeImageUrl(u);

function LeaderCard({ leader }: { leader: LeaderModel }) {
    const { calculateDiscount } = useDiscount();
    const p = leader.product!;
    const img = p.images?.[0];

    const priceNum = typeof p.price === 'string' ? parseFloat(p.price) : p.price;
    const calculation = calculateDiscount(priceNum);

    return (
        <Link
            href={`/product/${p.id}`}
            aria-label={`Товар: ${p.title}`}
            className='group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md'
        >
            <div className='relative w-full aspect-[16/9] overflow-hidden'>
                {img ? (
                    <Image
                        src={toSrc(img)}
                        alt={p.title}
                        fill
                        sizes='(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw'
                        className='object-cover'
                    />
                ) : (
                    <div className='absolute inset-0 flex items-center justify-center bg-gray-50 text-xs text-gray-400'>
                        нет изображения
                    </div>
                )}

                {/* Бейдж скидки */}
                {calculation.showDiscount && (
                    <div className='absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium'>
                        -{Math.round((calculation.discountAmount / calculation.originalPrice) * 100)}%
                    </div>
                )}
            </div>
            <div className='flex flex-1 flex-col p-3'>
                <h3 className='line-clamp-2 text-sm font-medium text-gray-900'>{p.title}</h3>
                {p.description ? (
                    <p className='mt-0.5 line-clamp-1 text-xs text-gray-500'>{p.description}</p>
                ) : (
                    <span className='mt-0.5 h-[1.25rem]' />
                )}
                <div className='mt-auto pt-2'>
                    <div className='flex items-center gap-2'>
                        <span
                            className={`text-base font-semibold ${
                                calculation.hasDiscount ? 'text-red-600' : 'text-gray-900'
                            }`}
                        >
                            {formatPriceKZT(calculation.discountedPrice)}
                        </span>

                        {calculation.showDiscount && (
                            <span className='text-sm text-gray-400 line-through'>
                                {formatPriceKZT(calculation.originalPrice)}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}

function chunk<T>(arr: T[], size: number) {
    const out: T[][] = [];
    for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
    return out;
}

export function LeaderHome({ items }: { items: LeaderModel[] }) {
    if (!items?.length) return null;
    const leaders = [...items].sort((a, b) => a.order - b.order);
    const cols = chunk(leaders, 2); // по 2 карточки в колонке

    return (
        <section className='mt-6 mb-6'>
            <div className='mb-2 flex items-center justify-between px-3'>
                <h2 className='text-base font-semibold text-gray-900'>Популярные товары</h2>
                <Link href='/popular' className='text-sm font-medium text-rose-700 hover:underline'>
                    Смотреть всё
                </Link>
            </div>

            {/* Мобайл — обычный список */}
            <div className='px-3 grid grid-cols-1 gap-3 lg:hidden'>
                {leaders.map((l) => (
                    <LeaderCard key={l.id} leader={l} />
                ))}
            </div>

            {/* Десктоп — горизонтальная лента из колонок, в каждой по две карточки */}
            <div
                className={`hidden lg:flex lg:gap-4 lg:overflow-x-auto lg:snap-x lg:snap-mandatory px-3 ${s.scrollbarFlat}`}
                aria-label='Популярные товары'
                role='list'
            >
                {cols.map((pair, i) => (
                    <div key={i} role='listitem' className='flex min-w-[360px] max-w-[360px] flex-col gap-3 snap-start'>
                        <LeaderCard leader={pair[0]} />
                        {pair[1] ? <LeaderCard leader={pair[1]} /> : <span className='invisible' />}
                    </div>
                ))}
            </div>
        </section>
    );
}
