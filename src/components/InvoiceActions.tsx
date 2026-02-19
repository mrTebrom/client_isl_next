// src/components/InvoiceActions.tsx
'use client';

import Link from 'next/link';
import { useCallback } from 'react';

type OrderItem = {
    id: number;
    title: string;
    qty: number;
    price: string | number;
    productId: number;
    image?: string | null; // абсолютный URL картинки (может быть null)
};
type OrderForPdf = {
    orderNo: string;
    createdAt: string;
    customerName: string;
    phone: string;
    email: string | null;
    comment: string | null;
    address: string | null;
    subtotal: string | number;
    shipping: string | number;
    total: string | number;
    items: OrderItem[];
};

function money(n: string | number) {
    const v = Number(n || 0);
    return new Intl.NumberFormat('ru-RU').format(v) + ' ₸';
}

/** Надёжно инициализируем pdfMake + шрифты Roboto. */
async function ensurePdfMake(): Promise<any> {
    // сначала UMD (кладает pdfMake в window)
    try {
        await import('pdfmake/build/pdfmake.min.js');
        await import('pdfmake/build/vfs_fonts.js');
        const pm = (window as any).pdfMake;
        if (pm?.createPdf) {
            pm.fonts = {
                Roboto: {
                    normal: 'Roboto-Regular.ttf',
                    bold: 'Roboto-Medium.ttf',
                    italics: 'Roboto-Italic.ttf',
                    bolditalics: 'Roboto-MediumItalic.ttf',
                },
            };
            return pm;
        }
    } catch {}

    // fallback: ESM
    const pdfMakeMod = await import('pdfmake/build/pdfmake');
    const pdfMake = (pdfMakeMod as any).default || (pdfMakeMod as any);
    const pdfFontsMod = await import('pdfmake/build/vfs_fonts');
    const vfs =
        (pdfFontsMod as any).default?.vfs ||
        (pdfFontsMod as any).pdfMake?.vfs ||
        (pdfFontsMod as any).vfs ||
        (globalThis as any).pdfMake?.vfs;

    if (!vfs) throw new Error('pdfmake: vfs не найден');
    pdfMake.vfs = vfs;
    pdfMake.fonts = {
        Roboto: {
            normal: 'Roboto-Regular.ttf',
            bold: 'Roboto-Medium.ttf',
            italics: 'Roboto-Italic.ttf',
            bolditalics: 'Roboto-MediumItalic.ttf',
        },
    };
    return pdfMake;
}

/** Загружаем картинку по URL и конвертим в dataURL PNG. */
async function loadImageAsPngDataURL(
    url: string,
    maxW = 64,
    maxH = 64,
): Promise<string | null> {
    try {
        const res = await fetch(url, { mode: 'cors', cache: 'no-store' });
        if (!res.ok) throw new Error('fetch failed');
        const blob = await res.blob();

        // рисуем в canvas -> PNG (поддерживается pdfmake)
        const objUrl = URL.createObjectURL(blob);
        const imgEl = await new Promise<HTMLImageElement>((resolve, reject) => {
            const im = new Image();
            im.onload = () => resolve(im);
            im.onerror = reject;
            im.src = objUrl;
        });
        const scale = Math.min(maxW / imgEl.width, maxH / imgEl.height, 1);
        const w = Math.max(1, Math.round(imgEl.width * scale));
        const h = Math.max(1, Math.round(imgEl.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(imgEl, 0, 0, w, h);
        URL.revokeObjectURL(objUrl);
        return canvas.toDataURL('image/png');
    } catch {
        return null; // если не получилось — просто без фото
    }
}

export default function InvoiceActions({
    order,
    filename,
    backHref = '/orders',
}: {
    order: OrderForPdf;
    filename: string;
    backHref?: string;
}) {
    const handlePrint = useCallback(() => window.print(), []);

    const handleDownloadPdf = useCallback(async () => {
        let pdfMake: any;
        try {
            pdfMake = await ensurePdfMake();
        } catch {
            // console.error('pdfmake init error:', e);
            alert('Ошибка инициализации PDF.');
            return;
        }

        const created = order?.createdAt
            ? new Date(order.createdAt).toLocaleString('ru-RU')
            : '';

        // Подготовим строки таблицы с картинками (dataURL)
        const rows = await Promise.all(
            (order?.items ?? []).map(async (it) => {
                const price = Number(it?.price ?? 0);
                const qty = Number(it?.qty ?? 0);
                const imgUrl = it?.image || null;
                const dataUrl = imgUrl
                    ? await loadImageAsPngDataURL(imgUrl, 56, 56)
                    : null;

                return [
                    dataUrl
                        ? {
                              image: dataUrl,
                              width: 32,
                              height: 32,
                              alignment: 'center',
                              margin: [0, 2, 0, 2],
                          }
                        : { text: '', width: 32 },
                    String(it?.productId ?? ''),
                    { text: String(it?.title ?? ''), noWrap: false },
                    { text: String(qty), alignment: 'center' },
                    { text: money(price), alignment: 'right' },
                    { text: money(price * qty), alignment: 'right' },
                ];
            }),
        );

        const bodyRows =
            rows.length > 0
                ? rows
                : [
                      [
                          { text: '', width: 32 },
                          '—',
                          '(товары отсутствуют)',
                          '0',
                          money(0),
                          money(0),
                      ],
                  ];

        const docDefinition: any = {
            pageSize: 'A4',
            pageMargins: [20, 20, 20, 20],
            defaultStyle: { font: 'Roboto', fontSize: 10 },
            content: [
                {
                    text: `Накладная ${order?.orderNo ?? ''}`,
                    style: 'h1',
                    margin: [0, 0, 0, 6],
                },
                { text: `Дата: ${created}`, margin: [0, 0, 0, 4] },
                {
                    text: [
                        order?.customerName ?? '',
                        order?.phone ? ` • ${order.phone}` : '',
                        order?.email ? ` • ${order.email}` : '',
                    ].join(''),
                    margin: [0, 0, 0, 2],
                },
                order?.address
                    ? { text: String(order.address), margin: [0, 0, 0, 2] }
                    : null,
                order?.comment
                    ? {
                          text: `«${order.comment}»`,
                          italics: true,
                          margin: [0, 0, 0, 8],
                      }
                    : null,

                {
                    table: {
                        headerRows: 1,
                        // добавили колонку под фото
                        widths: [36, 28, '*', 38, 48, 48],
                        body: [
                            [
                                {
                                    text: 'Фото',
                                    style: 'th',
                                    alignment: 'center',
                                },
                                { text: 'ID', style: 'th' },
                                { text: 'Название', style: 'th' },
                                {
                                    text: 'Кол-во',
                                    style: 'th',
                                    alignment: 'center',
                                },
                                {
                                    text: 'Цена',
                                    style: 'th',
                                    alignment: 'right',
                                },
                                {
                                    text: 'Сумма',
                                    style: 'th',
                                    alignment: 'right',
                                },
                            ],
                            ...bodyRows,
                        ],
                    },
                    layout: {
                        fillColor: (rowIndex: number) =>
                            rowIndex === 0 ? '#f9fafb' : null,
                        hLineColor: '#e5e7eb',
                        vLineColor: '#e5e7eb',
                    },
                    margin: [0, 0, 0, 6],
                },

                {
                    table: {
                        widths: ['*', 120],
                        body: [
                            [
                                { text: 'Сумма товаров', alignment: 'right' },
                                {
                                    text: money(order?.subtotal ?? 0),
                                    alignment: 'right',
                                },
                            ],
                            [
                                { text: 'Доставка', alignment: 'right' },
                                {
                                    text: money(order?.shipping ?? 0),
                                    alignment: 'right',
                                },
                            ],
                            [
                                {
                                    text: 'Итого',
                                    alignment: 'right',
                                    bold: true,
                                },
                                {
                                    text: money(order?.total ?? 0),
                                    alignment: 'right',
                                    bold: true,
                                },
                            ],
                        ],
                    },
                    layout: 'noBorders',
                },
            ].filter(Boolean),
            styles: {
                h1: { fontSize: 16, bold: true },
                th: { bold: true },
            },
        };

        pdfMake.createPdf(docDefinition).download(filename);
    }, [order, filename]);

    return (
        <div className='flex items-center justify-between gap-3 print:hidden'>
            <div className='flex items-center gap-2'>
                <button
                    type='button'
                    onClick={handlePrint}
                    className='rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800'
                >
                    Печать / PDF
                </button>
                <button
                    type='button'
                    onClick={handleDownloadPdf}
                    className='rounded-lg bg-gray-700 px-4 py-2 text-sm font-medium text-white hover:bg-gray-600'
                >
                    Скачать PDF
                </button>
            </div>

            <Link href={backHref} className='text-blue-600 hover:underline'>
                ← На главную
            </Link>
        </div>
    );
}
