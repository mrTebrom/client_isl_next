export default function Attributes({
    items,
}: {
    items: { name: string; value: string }[];
}) {
    return (
        <div>
            <h2 className='text-base font-semibold mb-2'>Характеристики</h2>
            <dl className='grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2'>
                {items.map((a) => (
                    <div key={`${a.name}-${a.value}`} className='flex'>
                        <dt className='w-40 text-sm text-gray-500'>{a.name}</dt>
                        <dd className='text-sm text-gray-900'>{a.value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
