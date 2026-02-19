'use client';

import { useState } from 'react';
import { IMAGE_URL } from '@/var/api';

export default function Gallery({ images }: { images: string[] }) {
    const [i, setI] = useState(0);

    if (!images?.length) {
        return <div className='aspect-square rounded-xl border bg-gray-50' />;
    }

    const main = IMAGE_URL + images[i];

    return (
        <div>
            <div className='aspect-square rounded-xl border overflow-hidden bg-white flex items-center justify-center'>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={main}
                    alt=''
                    className='h-full w-full object-contain'
                />
            </div>

            {images.length > 1 && (
                <div className='mt-3 grid grid-cols-5 gap-2'>
                    {images.map((p, idx) => (
                        <button
                            key={`${p}-${idx}`}
                            type='button'
                            onClick={() => setI(idx)}
                            className={`h-16 rounded-lg border overflow-hidden ${
                                idx === i ? 'ring-2 ring-gray-800' : ''
                            }`}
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
