// src/components/catalog/FiltersBar.tsx
import Link from 'next/link';
import type { SortValue } from './sort.types';
import { SORT_LABEL } from './sort.types';

type Props = {
    total: number;
    sort: SortValue;
    searchParams: Record<string, string | string[] | undefined>;
};

export function FiltersBar({ total, sort, searchParams }: Props) {
    const withSort = (value: SortValue) => {
        const p = new URLSearchParams();
        for (const [k, v] of Object.entries(searchParams)) {
            if (!v || k === 'sort') continue;
            if (Array.isArray(v)) v.forEach((x) => p.append(k, x));
            else p.set(k, v);
        }
        p.set('sort', value);
        return `?${p.toString()}`;
    };

    return (
        <div className='flex items-center justify-between gap-3 border-b border-gray-200 pb-3'>
            {/* Кнопка «Фильтр» (заглушка) */}
            {/* <button
                type='button'
                className='inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white
                   px-3 py-2 text-sm font-medium text-gray-700 shadow-[0_1px_0_rgba(0,0,0,0.02)]
                   hover:bg-gray-50 active:scale-[0.99] transition lg:hidden'
                aria-label='Открыть фильтры'
                style={{ fontSize: 12 }}
            >
                <svg
                    xmlns='http://www.w3.org/2000/svg'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth={1.5}
                    className='h-5 w-5 text-gray-500'
                >
                    <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='M3 4h18M6 10h12M9 16h6'
                    />
                </svg>
                Фильтр
            </button> */}

            {/* Dropdown сортировки */}
            <details className='relative' style={{ fontSize: 12 }}>
                <summary
                    className='list-none inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white
                     px-3 py-2 text-sm font-medium text-gray-700 shadow-[0_1px_0_rgba(0,0,0,0.02)]
                     hover:bg-gray-50 active:scale-[0.99] transition cursor-pointer'
                    aria-haspopup='listbox'
                >
                    <svg
                        xmlns='http://www.w3.org/2000/svg'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth={1.5}
                        className='h-5 w-5 text-gray-500'
                    >
                        <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            d='M8 7l4-4 4 4M16 17l-4 4-4-4'
                        />
                    </svg>
                    {SORT_LABEL[sort]}
                </summary>

                <div
                    className='absolute left-0 z-50 mt-2 w-56 rounded-xl border border-gray-200 bg-white shadow-lg overflow-hidden'
                    role='listbox'
                >
                    <ul className='py-1 text-sm'>
                        {(Object.keys(SORT_LABEL) as SortValue[]).map((val) => {
                            const active = val === sort;
                            return (
                                <li key={val}>
                                    <Link
                                        href={withSort(val)}
                                        role='option'
                                        aria-selected={active}
                                        className={`block px-3 py-2 ${
                                            active
                                                ? 'bg-gray-100 text-gray-900'
                                                : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                    >
                                        {SORT_LABEL[val]}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </details>

            <div className='text-sm text-gray-600' style={{ fontSize: 12 }}>
                {total} товаров
            </div>
        </div>
    );
}
