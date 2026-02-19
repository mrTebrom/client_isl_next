import type { Metadata } from 'next';
export const metadata: Metadata = {
 title: 'Каталог товаров — ISL Auto Shop',
 description: 'Каталог автотоваров: аксессуары для салона, свет и оптика, электроника, инструменты и оборудование. Фильтры по цене и категории.',
 robots: { index: true, follow: true },
 alternates: { canonical: '/catalog' },
 openGraph: {
  title: 'Каталог товаров — ISL Auto Shop',
  description: 'Каталог автотоваров: аксессуары для салона, свет и оптика, электроника, инструменты и оборудование. Фильтры по цене и категории.',
  url: '/catalog',
  type: 'website',
 },
};
import ProductCard from '@/components/catalog/ProductCard';
import { FiltersBar } from '@/components/catalog/FiltersBar';
import type { ProductModel } from '@/types/product';
import { getServerApiUrl } from '@/lib/server-api';
import { isSort, type SortValue } from '@/components/catalog/sort.types';
import FiltersPanel from '@/components/catalog/FiltersPanel';
import CatalogPagination from '@/components/catalog/Pagination';
import MobileFilters from '@/components/catalog/MobileFilters';

type RawProduct = {
 id: number;
 title?: string;
 name?: string;
 images?: string[];
 image?: string[] | string;
 price: number | string;
 categoryId?: number;
 category?: { id: number; name?: string };
 createdAt?: string;
};

type ApiProductsResponse = {
 items: RawProduct[];
 total: number;
 page: number;
 limit: number;
 pages: number;
};

const normalizeImages = (r: RawProduct): string[] => {
 if (Array.isArray(r.images)) return r.images;
 if (Array.isArray(r.image)) return r.image;
 if (typeof r.image === 'string') return [r.image];
 return [];
};

// ---------- helpers ----------
type SP = Record<string, string | string[] | undefined>;
type SP1 = Record<string, string | undefined>;

const getOne = (v: string | string[] | undefined) => (Array.isArray(v) ? v.at(0) : v);

const toStringVal = (v: string | string[] | undefined) => (Array.isArray(v) ? v.join(',') : v);

const toSingleRecord = (sp: SP): SP1 => Object.fromEntries(Object.entries(sp).map(([k, v]) => [k, toStringVal(v)])) as SP1;
// ------------------------------

export default async function Page(props: any) {
 // В твоём проекте это может быть промис; приводим к объекту безопасно.
 const sp = (await Promise.resolve(props?.searchParams ?? {})) as SP;

 // сортировка
 const sortParam = getOne(sp.sort);
 const sort: SortValue = isSort(sortParam) ? (sortParam as SortValue) : 'created_desc';

 // пагинация
 const page = Math.max(1, Number(getOne(sp.page) ?? 1) || 1);
 const limit = Math.max(1, Number(getOne(sp.limit) ?? 20) || 20);

 // фильтры
 const min = Number(getOne(sp.min) ?? NaN);
 const max = Number(getOne(sp.max) ?? NaN);
 const minOk = Number.isFinite(min) ? min : undefined;
 const maxOk = Number.isFinite(max) ? max : undefined;

 // категории: поддерживаем "1,2,3" и ?category=1&category=2
 const catParam = sp.category;
 const selectedCats: number[] = (Array.isArray(catParam) ? catParam : [catParam])
  .filter(Boolean)
  .flatMap((v) => v!.split(','))
  .map((s) => Number(s.trim()))
  .filter((n) => Number.isFinite(n) && n > 0);

 const searchQ = getOne(sp.search) ?? getOne(sp.q);

 // query для бэка
 const qs = new URLSearchParams();
 qs.set('page', String(page));
 qs.set('limit', String(limit));
 if (selectedCats.length === 1) qs.set('categoryId', String(selectedCats[0]));
 if (selectedCats.length > 1) qs.set('categoryIds', selectedCats.join(','));
 if (searchQ) qs.set('search', searchQ);
 if (minOk != null) qs.set('minPrice', String(minOk));
 if (maxOk != null) qs.set('maxPrice', String(maxOk));
 if (sort) qs.set('sort', sort);

 // запрос продуктов
 let data: ApiProductsResponse = {
  items: [],
  total: 0,
  page,
  limit,
  pages: 1,
 };
 try {
  const res = await fetch(`${getServerApiUrl()}/product?${qs.toString()}`, {
   cache: 'no-store',
  });
  if (res.ok) data = await res.json();
 } catch {}

 const products: ProductModel[] = (data.items ?? []).map((r: RawProduct) => ({
  id: r.id,
  title: r.title ?? r.name ?? 'Без названия',
  images: normalizeImages(r),
  description: null,
  categoryId: r.categoryId ?? r.category?.id ?? 0,
  price: Number(r.price),
  createdAt: r.createdAt,
 }));

 const total = Number.isFinite(Number(data.total)) ? data.total : products.length;
 const curPage = data.page ?? page;
 const pages = data.pages ?? Math.max(1, Math.ceil(total / limit));

 // нормализуем для дочерних (только строки)
 const sp1 = toSingleRecord(sp);

 return (
  <div className='px-[21px] pb-24'>
   {/* мобайл */}
   <div className='mt-3 lg:hidden'>
    <FiltersBar total={total} sort={sort} searchParams={sp1} />
    <MobileFilters summary='Фильтры'>
     <FiltersPanel searchParams={sp} />
    </MobileFilters>
   </div>

   {/* десктоп */}
   <div className='mt-3 lg:mt-4 lg:grid lg:grid-cols-12 lg:gap-6'>
    <aside className='hidden lg:block lg:col-span-2'>
     <div className='sticky top-24 space-y-4'>
      <FiltersBar total={total} sort={sort} searchParams={sp1} />
      <FiltersPanel searchParams={sp} />
     </div>
    </aside>

    <div className='lg:col-span-10'>
     <CatalogPagination page={curPage} pages={pages} searchParams={sp1} />
     <ul className='mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4'>
      {products.map((p) => (
       <ProductCard key={p.id} product={p} />
      ))}
     </ul>
     <CatalogPagination page={curPage} pages={pages} searchParams={sp1} />
    </div>
   </div>
  </div>
 );
}
