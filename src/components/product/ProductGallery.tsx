// src/components/product/parts/ProductGallery.tsx
'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';

export default function ProductGallery({ images }: { images: string[] }) {
    const list = useMemo(
        () => (images.length ? images : ['/noimage.png']),
        [images],
    );
    const [idx, setIdx] = useState(0);

    return (
        <div className='grid gap-3 lg:grid-cols-[88px_1fr]'>
            {/* thumbs — вертикальные на десктопе, горизонтальные на мобилке */}
            <div className='order-2 lg:order-1'>
                <div className='flex lg:flex-col gap-2 overflow-auto lg:max-h-[500px]'>
                    {list.map((src, i) => (
                        <button
                            key={i}
                            className={`relative h-20 w-20 overflow-hidden rounded-lg border transition ${
                                i === idx
                                    ? 'border-rose-400 ring-2 ring-rose-100'
                                    : 'border-gray-200'
                            }`}
                            onClick={() => setIdx(i)}
                            aria-label={`Превью ${i + 1}`}
                        >
                            <Image
                                src={src}
                                alt=''
                                fill
                                className='object-cover'
                                sizes='80px'
                            />
                        </button>
                    ))}
                </div>
            </div>

            {/* main */}
            <div className='order-1 lg:order-2'>
                <div className='relative w-full overflow-hidden rounded-xl border border-gray-200 bg-white'>
                    <div className='relative aspect-[4/3] w-full lg:max-h-[500px]'>
                        <Image
                            key={idx}
                            src={list[idx]}
                            alt=''
                            fill
                            sizes='(max-width: 1024px) 100vw, 60vw'
                            className='object-cover'
                            priority
                        />
                    </div>
                </div>

                {/* точки на мобилке */}
                <div className='mt-2 flex justify-center gap-1 lg:hidden'>
                    {list.map((_, i) => (
                        <span
                            key={i}
                            onClick={() => setIdx(i)}
                            className={`h-1.5 w-1.5 rounded-full ${
                                i === idx ? 'bg-gray-900' : 'bg-gray-300'
                            }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
