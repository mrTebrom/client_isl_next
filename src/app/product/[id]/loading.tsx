export default function Loading() {
    return (
        <main className='max-w-6xl mx-auto p-4 animate-pulse'>
            <div className='h-4 w-40 bg-gray-200 rounded mb-4' />
            <div className='grid md:grid-cols-2 gap-6'>
                <div className='aspect-square bg-gray-200 rounded-xl' />
                <div className='space-y-3'>
                    <div className='h-6 w-60 bg-gray-200 rounded' />
                    <div className='h-6 w-32 bg-gray-200 rounded' />
                    <div className='h-10 w-full bg-gray-200 rounded' />
                    <div className='h-24 w-full bg-gray-200 rounded' />
                </div>
            </div>
        </main>
    );
}
