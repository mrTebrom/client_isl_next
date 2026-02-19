// src/components/product/parts/Gallery12.tsx
'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function Gallery12({
    images = [],
    alt = '',
}: {
    images: string[];
    alt?: string;
}) {
    const [idx, setIdx] = useState(0);
    const main = images[idx];

    // плейсхолдер, если нет картинок
    if (!images.length) {
        return (
            <>
                <div className='lg:col-span-5 bg-gray-50 rounded aspect-square' />
                <div className='lg:col-span-1 hidden lg:block' />
            </>
        );
    }

    return (
        <>
            {/* 5 колонок — основная картинка */}
            <div className='lg:col-span-5'>
                <div className='relative w-full aspect-square overflow-hidden rounded bg-white'>
                    <Image
                        src={main}
                        alt={alt}
                        fill
                        sizes='(min-width:1024px) 50vw, 100vw'
                        className='object-contain'
                        priority
                    />
                </div>

                {/* мобильные превью (горизонтально) */}
                <div className='mt-3 flex gap-2 lg:hidden overflow-x-auto'>
                    {images.map((src, i) => (
                        <button
                            key={i}
                            onClick={() => setIdx(i)}
                            className={`relative h-16 w-16 shrink-0 rounded border ${
                                i === idx
                                    ? 'border-[#30D5C7]'
                                    : 'border-gray-200'
                            }`}
                            aria-label={`Превью ${i + 1}`}
                        >
                            <Image
                                src={src}
                                alt={`${alt} ${i + 1}`}
                                fill
                                sizes='64px'
                                className='object-cover'
                            />
                        </button>
                    ))}
                </div>
            </div>

            {/* 1 колонка — вертикальные превью (только на lg+) */}
            <div className='lg:col-span-1 hidden lg:block'>
                <div className='sticky top-4 flex max-h-[70vh] flex-col gap-2 overflow-auto pr-1'>
                    {images.map((src, i) => (
                        <button
                            key={i}
                            onClick={() => setIdx(i)}
                            className={`relative aspect-square w-full rounded border ${
                                i === idx
                                    ? 'border-[#30D5C7]'
                                    : 'border-gray-200'
                            } hover:border-gray-300`}
                            aria-label={`Превью ${i + 1}`}
                        >
                            <Image
                                src={src}
                                alt={`${alt} ${i + 1}`}
                                fill
                                sizes='64px'
                                className='object-cover'
                            />
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
}
