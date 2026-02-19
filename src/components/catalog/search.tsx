'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export default function SearchInput({
    initialQuery = '',
}: {
    initialQuery?: string;
}) {
    const [value, setValue] = useState(initialQuery);
    const router = useRouter();
    const pathname = usePathname();
    const sp = useSearchParams();

    useEffect(() => {
        const t = setTimeout(() => {
            const params = new URLSearchParams(sp?.toString());
            if (value) params.set('q', value);
            else params.delete('q');
            params.delete('page');
            router.replace(`${pathname}?${params.toString()}`);
        }, 400);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);

    return (
        <div className='flex w-full'>
            <div className='relative mb-3 w-full'>
                <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3'>
                    {/* icon */}
                    <svg
                        xmlns='http://www.w3.org/2000/svg'
                        viewBox='0 0 24 24'
                        fill='currentColor'
                        className='h-4 w-4 text-gray-500'
                    >
                        <path
                            fillRule='evenodd'
                            d='M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z'
                            clipRule='evenodd'
                        />
                    </svg>
                </div>
                <input
                    id='search'
                    type='search'
                    placeholder='Поиск'
                    className='block h-10 w-full rounded-lg 
                    border border-gray-300 bg-gray-50 
                    pl-10 pr-3 
                    text-sm text-gray-900 
                    focus:border-[#1e2939] focus:ring-[#1e2939]'
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
            </div>
        </div>
    );
}
