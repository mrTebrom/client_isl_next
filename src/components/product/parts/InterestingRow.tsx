import Link from 'next/link';
import { API_URL } from '@/var/api';
import InterestingProductCard from './InterestingProductCard';

type RawProduct = {
    id: number;
    title?: string;
    name?: string;
    images?: string[];
    image?: string[] | string;
    price: number | string;
};

/** Горизонтальная полоса «Интересные товары» */
export default async function InterestingRow({
    currentId,
}: {
    currentId?: number;
}) {
    try {
        const res = await fetch(`${API_URL}/product?limit=24`, {
            cache: 'no-store',
        });
        const data = await res.json();
        const items: RawProduct[] = (data.items ?? data.item ?? []).filter(
            (p: RawProduct) => p.id !== currentId,
        );

        if (!items.length) return null;

        return (
            <section className='mt-8'>
                <div className='mb-2 flex items-center justify-between px-[15px] lg:px-0'>
                    <h2 className='text-base font-semibold text-gray-900'>
                        Интересные товары
                    </h2>
                    <Link
                        href='/catalog'
                        className='text-sm text-rose-700 hover:underline'
                    >
                        Смотреть всё
                    </Link>
                </div>

                <div className='px-[15px] lg:px-0'>
                    <ul
                        className='
              flex gap-3 overflow-x-auto snap-x snap-mandatory
              [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            '
                    >
                        {items.map((p) => (
                            <InterestingProductCard key={p.id} product={p} />
                        ))}
                    </ul>
                </div>
            </section>
        );
    } catch {
        return null;
    }
}
