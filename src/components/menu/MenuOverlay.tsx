'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { useMenu } from './MenuProvider';
import styles from '@/styles/menu.module.css';

import { apiFetch } from '@/hook/axios';
import type { CategoryModel } from '@/types/category';
import type { LeaderModel } from '@/types/leader';
import type { BrandModel } from '@/types/brand';
import { API_URL, IMAGE_URL } from '@/var/api';
import { PopularList, BrandsRow } from '@/components/menu/menuComponent';
// ───────────────────────────────────────────────────────────
// helpers
// ───────────────────────────────────────────────────────────
// function withBase(url?: string) {
//     if (!url) return '';
//     if (url.startsWith('http')) return url;
//     const base = process.env.API || '';
//     return base + url;
// }
// function formatPriceKZT(value: string | number) {
//     const n = typeof value === 'string' ? Number(value) : value;
//     if (Number.isNaN(n)) return '—';
//     return new Intl.NumberFormat('ru-KZ', {
//         style: 'currency',
//         currency: 'KZT',
//         maximumFractionDigits: 0,
//     }).format(n);
// }

export function MenuOverlay() {
 const { open, closeMenu } = useMenu();

 // анимация
 const [mounted, setMounted] = useState(false);
 const [active, setActive] = useState(false);

 // данные
 const [loading, setLoading] = useState(false);
 const [categories, setCategories] = useState<CategoryModel[]>([]);
 const [leaders, setLeaders] = useState<LeaderModel[]>([]);
 const [brands, setBrands] = useState<BrandModel[]>([]);
 const [q, setQ] = useState('');

 // блокируем прокрутку фона
 useEffect(() => {
  if (!active) return;
  const prev = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  return () => {
   document.body.style.overflow = prev;
  };
 }, [active]);

 // открытие/закрытие с анимацией
 useEffect(() => {
  if (open) {
   setMounted(true);
   const id = requestAnimationFrame(() => requestAnimationFrame(() => setActive(true)));
   return () => cancelAnimationFrame(id);
  } else {
   setActive(false);
  }
 }, [open]);

 // ESC закрывает
 useEffect(() => {
  if (!active) return;
  const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMenu();
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
 }, [active, closeMenu]);

 // загрузка при открытии (параллельно)
 const load = useCallback(async () => {
  setLoading(true);
  try {
   const [cats, ldrs, brs] = await Promise.all([
    apiFetch<CategoryModel[]>(`${API_URL}/categories`, {
     cache: 'no-store',
    }),
    apiFetch<LeaderModel[]>(`${API_URL}/leader`, {
     cache: 'no-store',
    }),
    apiFetch<BrandModel[]>(`${API_URL}/brands`, {
     cache: 'no-store',
    }),
   ]);
   setCategories(cats ?? []);
   setLeaders((ldrs ?? []).sort((a, b) => a.order - b.order));
   setBrands(brs ?? []);
  } finally {
   setLoading(false);
  }
 }, []);

 useEffect(() => {
  if (open) load();
 }, [open, load]);

 // фильтрация категорий
 const filtered = useMemo(() => {
  const s = q.trim().toLowerCase();
  if (!s) return categories;
  return categories.filter((c) => c.name.toLowerCase().includes(s));
 }, [q, categories]);

 // размонтируем после закрытия анимации
 const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
  if (e.propertyName === 'transform' && !active) setMounted(false);
 };

 if (!mounted) return null;

 return (
  <div className={styles.menu} data-mounted='true' data-open={active ? 'true' : 'false'} role='dialog' aria-modal='true' onClick={closeMenu}>
   <div className={styles.menu__panel} onClick={(e) => e.stopPropagation()} onTransitionEnd={handleTransitionEnd}>
    {/* Header */}
    <div className='sticky top-0 z-10 flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white rounded-t-[12px]'>
     <h2 className='text-[18px] font-medium text-gray-900'>Каталог</h2>
     <button type='button' onClick={closeMenu} aria-label='Закрыть' className='rounded-full p-1 hover:bg-gray-100'>
      ✕
     </button>
    </div>

    {/* Content */}
    <div className='px-4 py-4'>
     {/* Поиск */}
     <div className='mb-4'>
      <div className='relative'>
       <span className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'>
        <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor' className='size-6'>
         <path fillRule='evenodd' d='M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z' clipRule='evenodd' />
        </svg>
       </span>
       <input value={q} onChange={(e) => setQ(e.target.value)} placeholder='Поиск по каталогу…' className='w-full h-11 rounded-lg border border-gray-200 pl-10 pr-3 text-[14px] placeholder:text-gray-400 outline-none focus:border-gray-300' />
      </div>
     </div>

     {/* Навигация */}
     <div className='mb-4'>
      <div className='grid grid-cols-1'>
       <Link href='/about' onClick={closeMenu} className='flex items-center gap-2 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors'>
        <span className='text-lg'>ℹ️</span>
        <span className='text-sm font-medium text-gray-700'>О нас</span>
       </Link>
      </div>
     </div>

     {/* Категории */}
     <div className='mt-2'>
      <p className='mb-3 text-[14px] text-gray-600'>Категории</p>

      {loading ? (
       <p className='text-sm text-gray-500'>Загрузка…</p>
      ) : filtered.length === 0 ? (
       <p className='text-sm text-gray-500'>Ничего не найдено</p>
      ) : (
       <div className='grid grid-cols-2 gap-2'>
        {filtered.map((c) => (
         <CategoryPill key={c.id} category={c} onClick={closeMenu} />
        ))}
       </div>
      )}
     </div>

     {/* Популярное (список) */}
     <PopularList items={leaders} onClick={closeMenu} />

     {/* Бренды (лента) */}
     <BrandsRow brands={brands} onClick={closeMenu} />
    </div>
   </div>
  </div>
 );
}

// ───────────────────────────────────────────────────────────
// small cards for the menu only
// ───────────────────────────────────────────────────────────
function CategoryPill({ category, onClick }: { category: CategoryModel; onClick?: () => void }) {
 const { id, name, icon } = category;
 return (
  <Link
   href={`/catalog?category=${id}`}
   onClick={onClick}
   className='
        w-full flex items-center gap-2 rounded-xl
        bg-rose-100 text-gray-900 hover:bg-rose-200
        border border-rose-200
        px-3 h-11 text-[14px]
      '
   aria-label={`Категория: ${name}`}
  >
   {icon ? <Image src={`${IMAGE_URL}${icon}`} alt={name} width={18} height={18} className='object-contain' /> : <span className='text-[16px]'>🧩</span>}
   <span className='truncate'>{name}</span>
  </Link>
 );
}

// function LeaderMini({ leader, onClick }: { leader: LeaderModel; onClick?: () => void }) {
//     const p = leader.product!;
//     const img = p.images?.[0];

//     return (
//         <Link
//             href={`/product/${p.id}`}
//             onClick={onClick}
//             className='block rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow transition'
//             aria-label={`Товар: ${p.title}`}
//         >
//             <div className='relative h-[110px] w-full overflow-hidden rounded-t-xl'>
//                 {img ? (
//                     <Image src={withBase(img)} alt={p.title} fill sizes='180px' className='object-cover' />
//                 ) : (
//                     <div className='flex h-full w-full items-center justify-center bg-gray-50 text-xs text-gray-400'>
//                         нет изображения
//                     </div>
//                 )}
//             </div>
//             <div className='p-2'>
//                 <div className='line-clamp-2 text-[12px] text-gray-900'>{p.title}</div>
//                 <div className='mt-1 text-[13px] font-semibold'>{formatPriceKZT(p.price)}</div>
//             </div>
//         </Link>
//     );
// }

// function BrandMini({ brand, onClick }: { brand: BrandModel; onClick?: () => void }) {
//     return (
//         <Link
//             href={`/brand/${brand.name ?? brand.id}`}
//             onClick={onClick}
//             className='block rounded-xl border border-gray-200 bg-white p-3 hover:shadow-sm transition'
//             aria-label={`Бренд: ${brand.name}`}
//         >
//             <span className='mx-auto flex items-center justify-center w-[100px] h-[64px] overflow-hidden rounded-lg'>
//                 <Image
//                     src={`${IMAGE_URL}${brand.image}`}
//                     alt={brand.name}
//                     width={72}
//                     height={44}
//                     className='object-contain'
//                 />
//             </span>
//             <span className='mt-2 block text-center text-[12px] text-[#374151] line-clamp-1'>{brand.name}</span>
//         </Link>
//     );
// }
