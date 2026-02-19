'use client';
import { useState } from 'react';

const slides = [
    'https://cdn.prod.website-files.com/62d84e447b4f9e7263d31e94/6399a4d27711a5ad2c9bf5cd_ben-sweet-2LowviVHZ-E-unsplash-1.jpeg',
    'https://preview.redd.it/vo9vm1fcqrp71.jpg?auto=webp&s=cb4016edf50a37cf06dbe9e975ed9410b253bff0',
    'https://wallpapers.com/images/hd/1920x1080-aesthetic-glrfk0ntspz3tvxg.jpg',
];

export const Carousel = () => {
    const [i, setI] = useState(0);

    const prev = () => setI((v) => (v - 1 + slides.length) % slides.length);
    const next = () => setI((v) => (v + 1) % slides.length);

    return (
        <div className='mt-6'>
            {/* Вьюпорт без паддингов */}
            <div className='relative overflow-hidden rounded-lg'>
                {/* Трек */}
                <div
                    className='flex transition-transform duration-700 ease-in-out'
                    style={{ transform: `translateX(-${i * 100}%)` }}
                >
                    {slides.map((src, idx) => (
                        <div key={idx} className='basis-full shrink-0'>
                            <img
                                src={src}
                                alt={`slide ${idx + 1}`}
                                className='w-full h-56 md:h-96 object-cover'
                            />
                        </div>
                    ))}
                </div>

                {/* Кнопки поверх вьюпорта */}
                <button
                    type='button'
                    onClick={prev}
                    className='absolute left-2 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-black/40 text-white'
                >
                    ‹
                </button>
                <button
                    type='button'
                    onClick={next}
                    className='absolute right-2 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-black/40 text-white'
                >
                    ›
                </button>
            </div>
        </div>
    );
};
