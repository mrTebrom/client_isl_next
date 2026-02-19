'use client';

import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';
import { useCart } from './CartProvider';
import { fmtPrice } from '@/lib/price';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import s from './cart-menu.module.css';
import { API_URL } from '@/var/api';
import { apiFetch } from '@/hook/axios';

// стабильный ключ для элементов
function lineKey(it: any, idx: number) {
 const opts = it?.options ? JSON.stringify(it.options) : '';
 // Ключ для строки корзины должен различать варианты одного товара
 const composite = `${it?.id ?? ''}:${it?.variantId ?? 0}:${opts}`;
 return composite || String(it?.uid ?? it?.sku ?? `idx-${idx}`);
}

export function CartSheet() {
 const { open, closeCart, items, clear, subtotal } = useCart();

 const [mounted, setMounted] = useState(false);
 const [submitting, setSubmitting] = useState(false);
 const [successMode, setSuccessMode] = useState(false);
 const [lastOrder, setLastOrder] = useState<{
  id: number;
  orderNo: string;
 } | null>(null);

 useEffect(() => setMounted(true), []);

 // Escape для закрытия
 useEffect(() => {
  if (!open) return;
  const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeCart();
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
 }, [open, closeCart]);

 if (!mounted) return null;

 return createPortal(
  <div className={s.menu} data-open={open} aria-hidden={!open}>
   {/* кликабельный фон */}
   <button type='button' className={s.menu__overlay} aria-label='Закрыть корзину' onClick={closeCart} />

   {/* панель */}
   <aside className={s.menu__panel} role='dialog' aria-modal='true' aria-label='Корзина'>
    {/* grip — только на мобиле */}
    <div className={`lg:hidden ${s.grip}`} />

    {/* контент панели (full-height layout) */}
    <div className='grid h-full grid-rows-[auto,1fr,auto,auto] gap-3 px-4 pt-2 pb-[max(env(safe-area-inset-bottom),12px)] lg:pb-4'>
     {/* хедер */}
     <div className='flex items-center justify-between'>
      <h2 className='text-lg font-semibold text-gray-900'>Корзина</h2>
      <button onClick={closeCart} className='rounded-full p-2 text-gray-500 hover:bg-gray-100' aria-label='Закрыть'>
       ×
      </button>
     </div>

     {/* список товаров */}
     <div className='space-y-2 overflow-y-auto'>
      {items.length === 0 && <div className='py-8 text-center text-gray-500'>Ваша корзина пуста</div>}
      {items.map((it, i) => (
       <CartItem key={lineKey(it, i)} item={it} />
      ))}
     </div>

     {/* суммы с учетом скидок */}
     <CartSummary />
     {/*
                        === СЛАЙДЕР-КОНТЕЙНЕР ===
                        Левая панель — форма.
                        Правая панель — Success экран.
                        При successMode=true трек сдвигается на -50% и форма «уезжает».
                    */}
     <div className={`${s.slideViewport} flex-1 overflow-y-auto`}>
      <div className={s.slideTrack} data-success={successMode ? 'true' : 'false'}>
       {/* ПАНЕЛЬ 1: ФОРМА */}
       <div className={s.slidePane}>
        <form
         className='space-y-2 flex h-full flex-col'
         onSubmit={async (e) => {
          e.preventDefault();
          if (submitting) return;

          try {
           const form = e.currentTarget as HTMLFormElement;
           const fields = Array.from(form.querySelectorAll('input, textarea')) as (HTMLInputElement | HTMLTextAreaElement)[];

           const customerName = fields[0]?.value.trim() ?? '';
           const phone = fields[1]?.value.trim() ?? '';
           const country = fields[2]?.value.trim() ?? '';
           const city = fields[3]?.value.trim() ?? '';
           const rawComment = fields[4]?.value.trim() || '';

           if (!customerName || !phone || !country || !city) {
            alert('Заполните имя, телефон, страну и город');
            return;
           }
           if (items.length === 0) {
            alert('Корзина пуста');
            return;
           }

           setSubmitting(true);

           // формируем единый комментарий
           const fullComment = [`Имя: ${customerName}`, `Телефон: ${phone}`, `Страна: ${country}`, `Город: ${city}`, rawComment ? `Комментарий: ${rawComment}` : null].filter(Boolean).join('\n');

           const payload = {
            customerName,
            phone,
            country,
            city,
            comment: fullComment, // всё склеено в один блок
            items: items.map((it) => ({
             productId: it.id,
             qty: it.qty,
             variantId: it.variantId,
             variantName: it.variantName,
            })),
           };

           const res = await apiFetch<{
            ok: boolean;
            order: {
             id: number;
             orderNo: string;
            };
           }>(`${API_URL}/orders`, {
            method: 'POST',
            headers: {
             'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
           });

           setLastOrder(res.order);
           setSuccessMode(true); // показать success экран
           clear(); // очистить корзину
          } catch (err: any) {
           alert(err?.message || 'Ошибка оформления заказа');
          } finally {
           setSubmitting(false);
          }
         }}
        >
         <fieldset className='space-y-2' disabled={submitting}>
          <legend className='mb-1 text-sm font-medium text-gray-900'>Заполните информацию</legend>

          <input className='h-10 w-full rounded-lg border border-gray-300 px-3 text-sm' placeholder='Имя' required />
          <input className='h-10 w-full rounded-lg border border-gray-300 px-3 text-sm' placeholder='Номер телефона' inputMode='tel' required />

          <input className='h-10 w-full rounded-lg border border-gray-300 px-3 text-sm' placeholder='Город' required />

          <input className='h-10 w-full rounded-lg border border-gray-300 px-3 text-sm' placeholder='Адресс' required />

          <textarea className='min-h-[72px] w-full rounded-lg border border-gray-300 px-3 py-2 text-sm' placeholder='Комментарии…' />
         </fieldset>

         <button type='submit' className='h-10 mb-2 w-full rounded-lg bg-gray-800 text-sm font-medium text-white hover:bg-gray-700 active:scale-[0.99]' disabled={items.length === 0 || submitting}>
          {submitting ? 'Отправляем…' : `Оформить — ${fmtPrice(subtotal)}`}
         </button>
        </form>
       </div>

       {/* ПАНЕЛЬ 2: SUCCESS */}
       <div className={s.slidePane}>
        <div className='flex h-full items-center justify-center'>
         <div className='w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm'>
          {/* зелёная галочка */}
          <div className={s.successMark} aria-hidden>
           <svg viewBox='0 0 24 24' className='h-8 w-8'>
            <circle cx='12' cy='12' r='10' fill='currentColor' opacity='0.12' />
            <path d='M7 12l3 3 7-7' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
           </svg>
          </div>

          <h3 className='mt-2 text-lg font-semibold text-gray-900'>Заказ оформлен!</h3>
          <p className='mt-1 text-sm text-gray-600'>
           Номер заказа: <span className='font-mono'>{lastOrder?.orderNo ?? '—'}</span>
          </p>
          <p className='mt-1 text-xs text-gray-500'>Мы свяжемся с вами для подтверждения.</p>

          <div className='mt-4 flex flex-col gap-2 sm:flex-row'>
           <a href={lastOrder ? `/orders/${lastOrder.id}` : '#'} className='inline-flex h-9 flex-1 items-center justify-center rounded-lg bg-gray-900 text-sm font-medium text-white hover:bg-gray-800'>
            Открыть заказ
           </a>
           <button
            type='button'
            className='inline-flex h-9 flex-1 items-center justify-center rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-800 hover:bg-gray-50'
            onClick={() => {
             setSuccessMode(false);
             closeCart();
            }}
           >
            Купить ещё
           </button>
          </div>
         </div>
        </div>
       </div>
       {/* /ПАНЕЛЬ 2 */}
      </div>
     </div>
     {/* /СЛАЙДЕР */}
    </div>
   </aside>
  </div>,
  document.body,
 );
}
