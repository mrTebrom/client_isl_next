// без 'use client' — это серверный компонент
export default function ProductSpecsSSR({
    attributes,
    title = 'Характеристики',
}: {
    attributes: { name: string; value: string; group?: string | null }[];
    title?: string;
}) {
    if (!attributes?.length) return null;
    return (
        <section aria-labelledby='specs-heading' className='mt-8'>
            <h2
                id='specs-heading'
                className='text-base font-medium text-gray-900 mb-3'
            >
                {title}
            </h2>
            <dl className='divide-y divide-gray-200 rounded-xl border border-gray-200'>
                {attributes.map((a, i) => (
                    <div
                        key={`${a.name}-${a.value}-${i}`}
                        className='grid grid-cols-12 gap-x-5 px-3 py-2'
                    >
                        <dt className='col-span-5 text-gray-500'>{a.name}</dt>
                        <dd className='col-span-7 text-gray-900'>{a.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
