import type { Metadata } from 'next';
export const metadata: Metadata = {
    title: 'ISL Auto Shop — автотовары, аксессуары и запчасти',
    description:
        'Интернет‑магазин автотоваров: аксессуары, электроника, свет и оптика, инструменты. Быстрая доставка по Казахстану.',
    openGraph: {
        title: 'ISL Auto Shop — автотовары, аксессуары и запчасти',
        description:
            'Интернет‑магазин автотоваров: аксессуары, электроника, свет и оптика, инструменты. Быстрая доставка по Казахстану.',
        url: '/',
        type: 'website',
    },
    alternates: { canonical: '/' },
    robots: { index: true, follow: true },
};
import BrandsStrip from '@/components/home/brands';
import { LeaderHome } from '@/components/home/leader';
import SliderSection from '@/components/home/slider';
import { BannersHydrator } from '@/components/hydrator/SliderHydrator';
import { apiFetch } from '@/hook/axios';
import { CategoryModel } from '@/types/category';
import { LeaderModel } from '@/types/leader';
import { getServerApiUrl } from '@/lib/server-api';
import { normalizeImageUrlServer } from '@/lib/image-utils';
import Image from 'next/image';
import Link from 'next/link';
import s from '@/styles/hscroll.module.css'; // ⬅️ скрыть скроллбары

export default async function Home() {
    const leaders = await fetchLeaders();
    return (
        <div className='px-[15px]' style={{ boxSizing: 'border-box' }}>
            <SliderSection />
            <BannersHydrator autoplay intervalMs={3000} />

            <Link
                href='/catalog'
                className='block mt-4 w-full bg-[#374151] flex items-center justify-center text-[16px] h-[48px] text-white rounded-md'
            >
                Посмотреть все товары
            </Link>

            <Categories />
            <LeaderHome items={leaders} />
            <BrandsStrip />
        </div>
    );
}

async function fetchLeaders(): Promise<LeaderModel[]> {
    return apiFetch<LeaderModel[]>(
        `${getServerApiUrl()}/leader`,
        process.env.NODE_ENV === 'production' ? { next: { revalidate: 120 } } : { cache: 'no-store' },
    );
}
const Categories = async () => {
    const categories = await apiFetch<CategoryModel[]>(
        `${getServerApiUrl()}/categories`,
        process.env.NODE_ENV === 'production' ? { next: { revalidate: 300 } } : { cache: 'no-store' },
    );

    return (
        <section className='mt-[21px]'>
            <h2 className='text-[20px] font-medium text-[#374151] mb-3'>Категории</h2>

            {/* мобайл: грид без скролла; десктоп: горизонтальная лента */}
            <div
                className={`
                    grid grid-cols-2 gap-3 overflow-x-hidden    
                    lg:flex lg:flex-nowrap lg:gap-4 lg:overflow-x-auto lg:snap-x lg:snap-mandatory
                    ${s.scrollbarFlat}
                `}
                role='list'
                aria-label='Категории'
            >
                {categories.map((c) => (
                    <CategoryCard key={c.id} {...c} />
                ))}
            </div>
        </section>
    );
};

function CategoryCard({ id, name, icon }: CategoryModel) {
    return (
        <Link
            href={`/catalog?category=${id}`}
            role='listitem'
            className='
        group rounded-2xl border border-[#E5E7EB] bg-white 
        p-4 h-[118px] md:h-[140px]               /* ⬅ фиксируем высоту — одинаково для всех */
        w-full min-w-0                           /* ⬅ не даём растягиваться в гриде */
        flex flex-col items-center justify-center
        shadow-sm hover:shadow transition-colors
        hover:border-[#EF4444] focus:border-[#EF4444] focus:outline-none

        lg:min-w-[200px] lg:max-w-[220px] lg:flex-none lg:snap-start
      '
            aria-label={`Категория: ${name}`}
        >
            <span className='relative mb-3 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#F5E8E8]'>
                <Image
                    src={normalizeImageUrlServer(icon)}
                    alt={name}
                    fill
                    sizes='56px'
                    className='object-contain p-2'
                />
            </span>

            <span className='text-[15px] md:text-[16px] text-[#374151] line-clamp-1'>{name}</span>
        </Link>
    );
}
