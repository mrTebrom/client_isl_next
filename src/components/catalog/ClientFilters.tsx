'use client';

import { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { CategoryModel } from '@/types/category';

export default function ClientFilters({
    categories,
    initialMin,
    initialMax,
    initialSelected,
}: {
    categories: CategoryModel[];
    initialMin?: number;
    initialMax?: number;
    initialSelected: number[];
    searchParams: Record<string, string | undefined>;
}) {
    const [min, setMin] = useState<string>(initialMin?.toString() ?? '');
    const [max, setMax] = useState<string>(initialMax?.toString() ?? '');
    const [sel, setSel] = useState<Set<number>>(new Set(initialSelected));

    const router = useRouter();
    const pathname = usePathname();
    const spHook = useSearchParams();

    const apply = () => {
        const next = new URLSearchParams(spHook?.toString() || '');
        // min/max
        if (min && !Number.isNaN(Number(min)))
            next.set('min', String(Number(min)));
        else next.delete('min');
        if (max && !Number.isNaN(Number(max)))
            next.set('max', String(Number(max)));
        else next.delete('max');
        // categories as comma-separated
        const cats = Array.from(sel.values());
        if (cats.length) next.set('category', cats.join(','));
        else next.delete('category');

        router.replace(`${pathname}?${next.toString()}`, { scroll: true });
    };

    const reset = () => {
        const next = new URLSearchParams(spHook?.toString() || '');
        next.delete('min');
        next.delete('max');
        next.delete('category');
        router.replace(`${pathname}?${next.toString()}`, { scroll: true });
        setMin('');
        setMax('');
        setSel(new Set());
    };

    const selectedCount = sel.size;
    const sortedCats = useMemo(
        () => [...categories].sort((a, b) => a.name.localeCompare(b.name)),
        [categories],
    );

    return (
        <form
            className='space-y-4'
            onSubmit={(e) => {
                e.preventDefault();
                apply();
            }}
        >
            {/* Цена */}
            <fieldset>
                <legend className='mb-2 text-sm font-medium text-gray-900'>
                    Цена, ₸
                </legend>
                <div className='grid grid-cols-2 gap-2'>
                    <input
                        inputMode='numeric'
                        pattern='[0-9]*'
                        placeholder='от'
                        className='h-10 w-full rounded-lg border border-gray-300 px-3 text-sm'
                        value={min}
                        onChange={(e) =>
                            setMin(e.target.value.replace(/[^\d]/g, ''))
                        }
                    />
                    <input
                        inputMode='numeric'
                        pattern='[0-9]*'
                        placeholder='до'
                        className='h-10 w-full rounded-lg border border-gray-300 px-3 text-sm'
                        value={max}
                        onChange={(e) =>
                            setMax(e.target.value.replace(/[^\d]/g, ''))
                        }
                    />
                </div>
            </fieldset>

            {/* Категории */}
            <fieldset>
                <legend className='mb-2 text-sm font-medium text-gray-900'>
                    Категории {selectedCount ? `(${selectedCount})` : ''}
                </legend>
                <div className='max-h-64 overflow-auto rounded-md border border-gray-200 p-2'>
                    <ul className='space-y-1'>
                        {sortedCats.map((c) => {
                            const checked = sel.has(c.id);
                            return (
                                <li
                                    key={c.id}
                                    className='flex items-center gap-2'
                                >
                                    <input
                                        id={`cat-${c.id}`}
                                        type='checkbox'
                                        className='h-4 w-4 rounded border-gray-300 text-rose-600 focus:ring-rose-500'
                                        checked={checked}
                                        onChange={(e) => {
                                            const next = new Set(sel);
                                            if (e.target.checked)
                                                next.add(c.id);
                                            else next.delete(c.id);
                                            setSel(next);
                                        }}
                                    />
                                    <label
                                        htmlFor={`cat-${c.id}`}
                                        className='text-sm text-gray-700'
                                    >
                                        {c.name}
                                    </label>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </fieldset>

            {/* actions */}
            <div className='flex items-center gap-2'>
                <button
                    type='submit'
                    className='h-10 rounded-lg bg-gray-900 px-4 text-sm font-medium text-white hover:bg-gray-800'
                >
                    Применить
                </button>
                <button
                    type='button'
                    onClick={reset}
                    className='h-10 rounded-lg border border-gray-300 px-4 text-sm font-medium text-gray-700 hover:bg-gray-50'
                >
                    Сбросить
                </button>
            </div>
        </form>
    );
}
