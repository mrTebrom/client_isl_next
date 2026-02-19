import { notFound } from 'next/navigation';
import { apiFetch } from '@/hook/axios';
import { getServerApiUrl } from '@/lib/server-api';
import { normalizeImageUrlServer } from '@/lib/image-utils';
import InvoiceActions from '@/components/InvoiceActions';
type OrderItem = {
    id: number;
    title: string;
    qty: number;
    price: string;
    image: string | null;
    productId: number;
    orderId: number;
};

type Order = {
    id: number;
    orderNo: string;
    status: 'NEW' | 'IN_PROGRESS' | 'DONE' | 'CANCELED';
    createdAt: string;
    updatedAt: string;
    customerName: string;
    phone: string;
    email: string | null;
    comment: string | null;
    address: string | null;
    subtotal: string;
    shipping: string;
    total: string;
    items: OrderItem[];
};

function money(n: string | number) {
    const v = typeof n === 'number' ? n : Number(n);
    return new Intl.NumberFormat('ru-RU').format(v) + ' ₸';
}
function toAbs(src?: string | null) {
    return normalizeImageUrlServer(src);
}

export default async function OrderPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params; // ← Next 15: params — это Promise
    const numId = Number(id);
    if (!Number.isFinite(numId) || numId <= 0) notFound();

    const order = await apiFetch<Order>(
        `${getServerApiUrl()}/orders/${numId}`,
    ).catch(() => null);
    if (!order) notFound();

    return (
        <main className='mx-auto max-w-4xl p-6 space-y-6'>
            {/* Кнопки */}
            <InvoiceActions
                order={{
                    orderNo: order.orderNo,
                    createdAt: order.createdAt,
                    customerName: order.customerName,
                    phone: order.phone,
                    email: order.email,
                    comment: order.comment,
                    address: order.address,
                    subtotal: order.subtotal,
                    shipping: order.shipping,
                    total: order.total,
                    items: order.items.map((it) => ({
                        id: it.id,
                        title: it.title,
                        qty: it.qty,
                        price: it.price,
                        productId: it.productId,
                        image: normalizeImageUrlServer(it.image),
                    })),
                }}
                filename={`Накладная_${order.orderNo}.pdf`}
                backHref='/'
            />

            {/* ↓↓↓ ОБЕРНУЛ ВОТ ЭТО В invoice-root ↓↓↓ */}
            <div id='invoice-root' className='space-y-6 bg-white'>
                <header className='space-y-1'>
                    <h1 className='text-2xl font-semibold'>
                        Заказ {order.orderNo}
                    </h1>
                    <p className='text-sm text-gray-600'>
                        Статус: <b>{order.status}</b> • создан:{' '}
                        {new Date(order.createdAt).toLocaleString('ru-RU')}
                    </p>
                    <p className='text-sm text-gray-600'>
                        {order.customerName} • {order.phone}
                        {order.email ? ` • ${order.email}` : ''}
                    </p>
                    {order.address && (
                        <p className='text-sm text-gray-600'>{order.address}</p>
                    )}
                    {order.comment && (
                        <p className='text-sm italic text-gray-600'>
                            «{order.comment}»
                        </p>
                    )}
                </header>

                <section className='overflow-x-auto rounded-xl border border-gray-200 shadow-sm'>
                    <table
                        className='min-w-full text-sm'
                        style={{ breakInside: 'avoid' }}
                    >
                        <thead
                            className='bg-gray-50 text-left'
                            style={{ breakInside: 'avoid' }}
                        >
                            <tr className='text-gray-700'>
                                <th className='px-3 py-2 font-medium'>Товар</th>
                                <th className='px-3 py-2 font-medium'>ID</th>
                                <th className='px-3 py-2 font-medium'>
                                    Название
                                </th>
                                <th className='px-3 py-2 font-medium'>
                                    Кол-во
                                </th>
                                <th className='px-3 py-2 font-medium'>Цена</th>
                                <th className='px-3 py-2 font-medium text-right'>
                                    Сумма
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {order.items.map((it) => {
                                const priceNum = Number(it.price);
                                const line = priceNum * it.qty;
                                const img = toAbs(it.image);
                                return (
                                    <tr
                                        key={it.id}
                                        className='border-t border-gray-100'
                                    >
                                        <td className='px-3 py-2'>
                                            <div className='h-14 w-14 overflow-hidden rounded-lg bg-gray-100'>
                                                {img ? (
                                                    <img
                                                        src={img}
                                                        alt={it.title}
                                                        className='h-full w-full object-cover'
                                                        loading='lazy'
                                                    />
                                                ) : (
                                                    <div className='h-full w-full bg-gradient-to-br from-gray-100 to-gray-200' />
                                                )}
                                            </div>
                                        </td>
                                        <td className='px-3 py-2 whitespace-nowrap text-gray-700'>
                                            {it.productId}
                                        </td>
                                        <td className='px-3 py-2'>
                                            <div className='max-w-[32ch] truncate'>
                                                {it.title}
                                            </div>
                                        </td>
                                        <td className='px-3 py-2'>{it.qty}</td>
                                        <td className='px-3 py-2 whitespace-nowrap'>
                                            {money(priceNum)}
                                        </td>
                                        <td className='px-3 py-2 text-right whitespace-nowrap font-medium'>
                                            {money(line)}
                                        </td>
                                    </tr>
                                );
                            })}
                            {order.items.length === 0 && (
                                <tr>
                                    <td
                                        className='px-3 py-6 text-center text-gray-500'
                                        colSpan={6}
                                    >
                                        Товары отсутствуют
                                    </td>
                                </tr>
                            )}
                        </tbody>
                        <tfoot
                            className='border-t border-gray-200 bg-white'
                            style={{ breakInside: 'avoid' }}
                        >
                            <tr>
                                <td className='px-3 py-2' colSpan={5}>
                                    Сумма товаров
                                </td>
                                <td className='px-3 py-2 text-right'>
                                    {money(order.subtotal)}
                                </td>
                            </tr>
                            <tr>
                                <td className='px-3 py-2' colSpan={5}>
                                    Доставка
                                </td>
                                <td className='px-3 py-2 text-right'>
                                    {money(order.shipping)}
                                </td>
                            </tr>
                            <tr>
                                <td
                                    className='px-3 py-2 font-semibold'
                                    colSpan={5}
                                >
                                    Итого
                                </td>
                                <td className='px-3 py-2 text-right font-semibold'>
                                    {money(order.total)}
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </section>
            </div>
            {/* ↑↑↑ ВОТ ЭТО и есть экспортируемая область ↑↑↑ */}
        </main>
    );
}
