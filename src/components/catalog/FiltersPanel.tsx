import { API_URL } from '@/var/api';
import type { CategoryModel } from '@/types/category';
import ClientFilters from './ClientFilters';

type SP = Record<string, string | string[] | undefined>;
type SP1 = Record<string, string | undefined>;
const getOne = (v: string | string[] | undefined) =>
    Array.isArray(v) ? v.at(0) : v;
const toStringVal = (v: string | string[] | undefined) =>
    Array.isArray(v) ? v.join(',') : v;
const toSingleRecord = (sp: SP): SP1 =>
    Object.fromEntries(
        Object.entries(sp).map(([k, v]) => [k, toStringVal(v)]),
    ) as SP1;

export default async function FiltersPanel({
    searchParams,
}: {
    searchParams: SP; // <— принимает расширенный тип
}) {
    let categories: CategoryModel[] = [];
    try {
        const res = await fetch(`${API_URL}/categories`, {
            cache:
                process.env.NODE_ENV === 'production'
                    ? 'force-cache'
                    : 'no-store',
            next:
                process.env.NODE_ENV === 'production'
                    ? { revalidate: 300 }
                    : undefined,
        });
        if (res.ok) categories = (await res.json()) as CategoryModel[];
    } catch {
        categories = [];
    }

    const min = getOne(searchParams.min);
    const max = getOne(searchParams.max);
    const catJoined = toStringVal(searchParams.category); // поддержка и массивов, и строк

    const initialMin = min ? Number(min) : undefined;
    const initialMax = max ? Number(max) : undefined;
    const initialSelected = (catJoined ?? '')
        .toString()
        .split(',')
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isFinite(n) && n > 0);

    // ↓↓↓ нормализованный объект для ClientFilters (он ждёт Record<string, string | undefined>)
    const sp1 = toSingleRecord(searchParams);

    return (
        <div className='rounded-xl border border-gray-200 bg-white p-4'>
            <h3 className='mb-3 text-sm font-semibold text-gray-900'>
                Фильтры
            </h3>
            <ClientFilters
                categories={categories}
                initialMin={initialMin}
                initialMax={initialMax}
                initialSelected={initialSelected}
                searchParams={sp1}
            />
        </div>
    );
}
