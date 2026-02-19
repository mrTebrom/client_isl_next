import Link from 'next/link';
import Image from 'next/image';
import { apiFetch } from '@/hook/axios';
import { getServerApiUrl } from '@/lib/server-api';
import { normalizeImageUrl } from '@/lib/image-utils';
import type { SliderModel } from '@/types/slider';
import s from '@/styles/hscroll.module.css';

export default async function SliderSection({ priorityFirst = true }: { title?: string; priorityFirst?: boolean }) {
    const sliders = await apiFetch<SliderModel[]>(
        `${getServerApiUrl()}/sliders`,
        process.env.NODE_ENV === 'production'
            ? { next: { revalidate: 300, tags: ['sliders'] } }
            : { cache: 'no-store' },
    );

    if (!sliders?.length) return null;

    return (
        <section className='mt-6'>
            {/* корень слайдера — режем переполнение */}
            <div id='banners-root' className='relative -mx-[15px] overflow-hidden'>
                {/* трек: без gap, скролл-снап, скрытые скроллбары */}
                <ul id='banners-track' className={`${s.scroller} flex`}>
                    {sliders.map((b, i) => {
                        const src = normalizeImageUrl(b.image);
                        // console.log(src);
                        return (
                            // каждый слайд 100% ширины вьюпорта контейнера
                            <li key={b.id} className='basis-full shrink-0 px-[12px] snap-start'>
                                <Link
                                    href={b.link || '#'}
                                    className='block rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white'
                                    aria-label={b.alt || 'Баннер'}
                                >
                                    {/* 
                    Мобайл: фиксируем аспект 16:9.
                    Десктоп: высота не больше 500px и ширина 100% родителя.
                  */}
                                    <span className='relative block w-full aspect-[16/9] lg:aspect-auto lg:h-[500px]'>
                                        <Image
                                            src={src}
                                            alt={b.alt || ''}
                                            fill
                                            sizes='100vw'
                                            className='object-cover'
                                            priority={priorityFirst && i === 0}
                                        />
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* ЛЕВАЯ зона-навигация — только на десктопе */}
                <button
                    type='button'
                    data-action='prev'
                    aria-label='Назад'
                    className='
            hidden lg:block
            absolute left-0 top-0 bottom-0 w-12
            z-10 pointer-events-auto select-none
            bg-black/0 hover:bg-black/5 active:bg-black/10
            transition-colors duration-150
            focus:outline-none focus-visible:bg-black/10
          '
                >
                    <span className='sr-only'>Назад</span>
                </button>

                {/* ПРАВАЯ зона-навигация — только на десктопе */}
                <button
                    type='button'
                    data-action='next'
                    aria-label='Вперёд'
                    className='
            hidden lg:block
            absolute right-0 top-0 bottom-0 w-12
            z-10 pointer-events-auto select-none
            bg-black/0 hover:bg-black/5 active:bg-black/10
            transition-colors duration-150
            focus:outline-none focus-visible:bg-black/10
          '
                >
                    <span className='sr-only'>Вперёд</span>
                </button>
            </div>
        </section>
    );
}
