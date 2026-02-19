// src/components/Footer.tsx
import Link from 'next/link';

export const Footer = () => {
    return (
        <footer className='bg-[#F9FAFB] border-t border-gray-200 mt-10 py-8 pb-[70px]'>
            <div className='max-w-6xl mx-auto px-4 grid grid-cols-2 gap-8 sm:grid-cols-4'>
                <div>
                    <h3 className='text-sm font-semibold text-gray-900 mb-4'>Каталог</h3>
                    <ul className='space-y-2 text-sm text-gray-600'>
                        <li>
                            <Link href='/catalog' className='hover:text-gray-900'>
                                Все товары
                            </Link>
                        </li>
                        <li>
                            <Link href='/catalog?sort=new' className='hover:text-gray-900'>
                                Новинки
                            </Link>
                        </li>
                        <li>
                            <Link href='/catalog?sort=popular' className='hover:text-gray-900'>
                                Популярное
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className='text-sm font-semibold text-gray-900 mb-4'>Обслуживание</h3>
                    <ul className='space-y-2 text-sm text-gray-600'>
                        <li>
                            <Link href='/about' className='hover:text-gray-900'>
                                Связаться с нами
                            </Link>
                        </li>
                        <li>
                            <Link href='/delivery' className='hover:text-gray-900'>
                                Доставка
                            </Link>
                        </li>
                        <li>
                            <Link href='/help' className='hover:text-gray-900'>
                                Покупателю
                            </Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className='text-sm font-semibold text-gray-900 mb-4'>О компании</h3>
                    <ul className='space-y-2 text-sm text-gray-600'>
                        <li>
                            <Link href='/about' className='hover:text-gray-900'>
                                О нас
                            </Link>
                        </li>
                        <li>
                            <Link href='/privacy' className='hover:text-gray-900'>
                                Конфиденциальность
                            </Link>
                        </li>
                        <li>
                            <Link href='/terms' className='hover:text-gray-900'>
                                Условия использования
                            </Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className='text-sm font-semibold text-gray-900 mb-4'>Контакты</h3>
                    <ul className='space-y-2 text-sm text-gray-600'>
                        <li>
                            <a href='tel:+77056775652' className='hover:text-gray-900'>
                                +7 (705) 677-56-52
                            </a>
                        </li>
                        <li>
                            <a href='mailto:info@isl-auto.kz' className='hover:text-gray-900'>
                                info@isl-auto.kz
                            </a>
                        </li>
                        <li>
                            <span className='text-gray-500'>
                                ТК &quot;Big Шанхай&quot;, Шоссе Алаш, 34/1, Байконыр район, Астана
                            </span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Copyright */}
            <div className='max-w-6xl mx-auto px-4 mt-8 pt-8 border-t border-gray-200'>
                <div className='flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500'>
                    <p>© 2024 ISL Auto Shop. Все права защищены.</p>
                    <div className='flex space-x-4 mt-2 sm:mt-0'>
                        <a href='#' className='hover:text-gray-700'>
                            Telegram
                        </a>
                        <a href='#' className='hover:text-gray-700'>
                            WhatsApp
                        </a>
                        <a href='#' className='hover:text-gray-700'>
                            Instagram
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
