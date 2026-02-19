'use client';

import Link from 'next/link';

type Props = {
    page: number; // текущая страница с бэка
    pages: number; // всего страниц с бэка
    searchParams: Record<string, string | undefined>;
};

export default function CatalogPagination({
    page,
    pages,
    searchParams,
}: Props) {
    if (!pages || pages <= 1) return null;

    const makeHref = (n: number) => {
        const p = new URLSearchParams();
        for (const [k, v] of Object.entries(searchParams)) {
            if (v != null && k !== 'page') p.set(k, String(v));
        }
        p.set('page', String(n));
        return `?${p.toString()}`;
    };

    const windowSize = 2; // по 2 вокруг текущей
    let start = Math.max(1, page - windowSize);
    let end = Math.min(pages, page + windowSize);
    if (start === 1) end = Math.min(pages, 1 + windowSize * 2);
    if (end === pages) start = Math.max(1, pages - windowSize * 2);

    const nums: number[] = [];
    for (let i = start; i <= end; i++) nums.push(i);

    const Btn = ({
        href,
        children,
        active,
        disabled,
        ariaLabel,
    }: {
        href?: string;
        children: React.ReactNode;
        active?: boolean;
        disabled?: boolean;
        ariaLabel?: string;
    }) => {
        const base =
            'inline-flex items-center justify-center h-8 min-w-8 rounded-full border text-sm transition';
        const cls = [
            base,
            active
                ? 'border-rose-300 bg-rose-50 text-rose-700'
                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50',
            disabled ? 'opacity-40 pointer-events-none' : '',
        ].join(' ');
        return href ? (
            <Link href={href} aria-label={ariaLabel} className={cls}>
                {children}
            </Link>
        ) : (
            <span aria-label={ariaLabel} aria-disabled='true' className={cls}>
                {children}
            </span>
        );
    };

    return (
        <nav
            className='mt-6 flex items-center justify-center gap-1'
            aria-label='Пагинация'
        >
            <Btn
                href={page > 1 ? makeHref(page - 1) : undefined}
                disabled={page <= 1}
                ariaLabel='Предыдущая'
            >
                ←
            </Btn>

            {start > 1 && (
                <>
                    <Btn href={makeHref(1)}>1</Btn>
                    {start > 2 && <span className='px-1 text-gray-400'>…</span>}
                </>
            )}

            {nums.map((n) => (
                <Btn
                    key={n}
                    href={n === page ? undefined : makeHref(n)}
                    active={n === page}
                    ariaLabel={`Страница ${n}`}
                >
                    {n}
                </Btn>
            ))}

            {end < pages && (
                <>
                    {end < pages - 1 && (
                        <span className='px-1 text-gray-400'>…</span>
                    )}
                    <Btn href={makeHref(pages)}>{pages}</Btn>
                </>
            )}

            <Btn
                href={page < pages ? makeHref(page + 1) : undefined}
                disabled={page >= pages}
                ariaLabel='Следующая'
            >
                →
            </Btn>
        </nav>
    );
}
