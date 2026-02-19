export default function NotFound() {
    return (
        <main className='max-w-6xl mx-auto p-8 text-center'>
            <h1 className='text-2xl font-semibold'>Товар не найден</h1>
            <p className='text-gray-500 mt-2'>
                Возможно, он был удалён или временно недоступен.
            </p>
        </main>
    );
}
