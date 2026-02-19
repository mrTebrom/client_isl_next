// src/components/product/ProductCardSSR.tsx
import Link from 'next/link';
import { normalizeImageUrl } from '@/lib/image-utils';
import type { ProductModel } from '@/types/product';
import ProductBuyIsland from '@/components/product/islands/ProductBuyIsland';
import InterestingRow from '@/components/product/parts/InterestingRow';
import Gallery12 from '@/components/product/parts/Gallery12';
import SpecsList from '@/components/product/parts/SpecsList';
import PriceDisplay from '@/components/product/PriceDisplay';

// function fmtKZT(n: number | string) {
//  const v = typeof n === 'string' ? Number(n) : n;
//  return new Intl.NumberFormat('ru-KZ', {
//   style: 'currency',
//   currency: 'KZT',
//   maximumFractionDigits: 0,
//  }).format(v);
// }

type ProductForCard = ProductModel & {
    inStock?: boolean;
    oldPrice?: number | string;
    colors?: string[]; // <- в этом варианте не показываем
    features?: string[];
    attributes?: { name: string; value: string; group?: string | null }[];
    categories?: { slug: string; name: string }[];
};

export default function ProductCardSSR({ product }: { product?: ProductForCard | null; idOrSlug: string }) {
    if (!product) {
        return (
            <section className='px-[15px] lg:px-[50px] py-10'>
                <nav className='text-sm text-gray-500 mb-4'>
                    <ol className='flex items-center gap-1'>
                        <li>
                            <Link href='/' className='hover:underline'>
                                Категории
                            </Link>
                        </li>
                        <li className='mx-1'>/</li>
                        <li className='text-gray-700'>Товар не найден</li>
                    </ol>
                </nav>
                <div className='text-gray-600'>Извините, товар не найден.</div>
            </section>
        );
    }

    const p: ProductForCard = product;
    const rawImages = Array.isArray(p.images) ? p.images : [];
    const imgs = rawImages.map((u) => normalizeImageUrl(u));
    const priceNumber = typeof p.price === 'string' ? Number(p.price) : p.price;

    // «Описание» снизу — это характеристики -> превращаем их в строки
    const specLines = (p.attributes ?? []).map((a) => `${a.name}: ${a.value}`);

    return (
        <section className='lg:px-[50px]'>
            {/* Хлебные крошки */}
            <nav className='px-[15px] lg:px-0 pt-3 pb-2 text-sm text-gray-500'>
                <ol className='flex items-center gap-1'>
                    <li>
                        <Link href='/' className='hover:underline'>
                            Категории
                        </Link>
                    </li>
                    {p.categories?.map((c) => (
                        <li key={c.slug} className='flex items-center gap-1'>
                            <span> / </span>
                            <Link href={`/category/${c.slug}`} className='hover:underline'>
                                {c.name}
                            </Link>
                        </li>
                    ))}
                    <li className='truncate'>
                        <span className='mx-1'> / </span>
                        <span title={p.title} className='text-gray-700'>
                            {p.title}
                        </span>
                    </li>
                </ol>
            </nav>

            {/* 12 колонок */}
            <div className='px-[15px] lg:px-0 grid grid-cols-1 lg:grid-cols-12 lg:gap-x-5 gap-y-5'>
                {/* 5 + 1: галерея */}
                <Gallery12 images={imgs} alt={p.title} />

                {/* 6: правая панель */}
                <aside className='space-y-5 lg:col-span-6'>
                    {/* Заголовок */}
                    <h1 className='text-2xl font-semibold text-gray-900'>{p.title}</h1>

                    {/* Цена */}
                    <div>
                        <div className='mb-1 text-sm text-gray-600'>Цена</div>
                        <div className='flex items-end gap-3'>
                            <PriceDisplay price={p.price} />
                            {p.inStock === false && (
                                <span className='ml-auto rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600'>
                                    Нет в наличии
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Разделитель */}
                    {p.description}
                    {/* «Описание» = список характеристик */}
                    {specLines.length ? (
                        <>
                            {' '}
                            <hr className='my-2 border-gray-200' />
                            <div>
                                <h3 className='text-base font-medium text-gray-900 mb-3'>Описание</h3>
                                <SpecsList items={specLines.map((t) => ({ text: t }))} />
                            </div>
                        </>
                    ) : null}
                    {/* Разделитель */}
                    <hr className='my-2 border-gray-200' />

                    {/* Варианты + Купить (клиентский остров) */}
                    <ProductBuyIsland product={p} price={priceNumber} mainImage={imgs[0]} />
                </aside>
            </div>

            {/* Интересные товары */}
            <div className='mt-8'>
                <InterestingRow />
            </div>
        </section>
    );
}
