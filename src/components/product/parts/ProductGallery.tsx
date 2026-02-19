'use client';

import { useState } from 'react';
import { IMAGE_URL } from '@/var/api';

export default function ProductGallery({
    images,
    alt = '',
}: {
    images?: string[];
    alt?: string;
}) {
    const pics = images ?? [];
    const [i, setI] = useState(0);
    const main = pics[i] ? pics[i] : null;
    // console.log(main);
    return (
        <div>
            <div className='aspect-[4/3] rounded-xl border overflow-hidden bg-white flex items-center justify-center'>
                {main ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={main}
                        alt={alt}
                        className='h-full w-full object-contain'
                    />
                ) : (
                    <div className='h-full w-full bg-gray-50' />
                )}
            </div>

            {pics.length > 1 && (
                <div className='mt-3 grid grid-cols-5 gap-2'>
                    {pics.map((p, idx) => (
                        <button
                            key={`${p}-${idx}`}
                            type='button'
                            onClick={() => setI(idx)}
                            className={`h-16 rounded-lg border overflow-hidden ${
                                idx === i ? 'ring-2 ring-gray-800' : ''
                            }`}
                            aria-label={`Миниатюра ${idx + 1}`}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={IMAGE_URL + p}
                                alt=''
                                className='h-full w-full object-cover'
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
