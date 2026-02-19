// src/app/product/[id]/page.tsx
import { notFound } from 'next/navigation';
import ProductCardSSR from '@/components/product/ProductCardSSR';
import { getServerApiUrl } from '@/lib/server-api';
import { normalizeImageUrlServer } from '@/lib/image-utils';
import { withUiAttributes } from '@/lib/normalize-product';

function productJsonLd(p: any, images: string[]) {
    const price = typeof p.price === 'string' ? Number(p.price) : p.price;
    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: p.title,
        description: p.description || undefined,
        image: images,
        category: p.category?.name,
        // добавь brand/sku/gtin, если есть
        offers: {
            '@type': 'Offer',
            price,
            priceCurrency: 'KZT',
            availability:
                p.inStock === false
                    ? 'https://schema.org/OutOfStock'
                    : 'https://schema.org/InStock',
            url: `${getServerApiUrl()}/product/${encodeURIComponent(
                p.id ?? p.slug ?? '',
            )}`,
        },
        additionalProperty: (p.attributes ?? []).map((a: any) => ({
            '@type': 'PropertyValue',
            name: a.name,
            value: a.value,
        })),
    };
}

export default async function Page({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const res = await fetch(
        `${getServerApiUrl()}/product/${encodeURIComponent(id)}`,
        {
            cache: 'no-store',
        },
    );
    if (!res.ok) {
        if (res.status === 404) notFound();
        return null;
    }

    const raw = await res.json();
    const product = withUiAttributes(raw.item ?? raw);

    // готовим абсолютные ссылки картинок
    const images = (product.images ?? []).map((u: string) =>
        normalizeImageUrlServer(u),
    );
    const jsonLd = productJsonLd(product, images);

    return (
        <>
            <script
                type='application/ld+json'
                // чтобы не ругаться на несовпадение при гидрации
                suppressHydrationWarning
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ProductCardSSR product={product} idOrSlug={id} />
        </>
    );
}
