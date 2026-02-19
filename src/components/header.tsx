import Link from 'next/link';
import { BurgerButton } from '@/components/menu/BurgerButton';
import { CartButton } from './cart/CartButton';
import DiscountBanner from './discount/DiscountBanner';

export const HeaderApp = () => {
    return (
        <header className='bg-transparent'>
            <DiscountBanner />
            <div className='w-full bg-white shadow-sm lg:px-[50px]'>
                {/* сама панель */}
                <div className=''>
                    <div
                        className='
                        grid items-center
                        grid-cols-[1fr_auto_1fr]   /* ← магия центрирования */
                        gap-3
                        px-[21px] py-[14px]
                        '
                    >
                        {/* слева */}
                        <div className='justify-self-start'>
                            <BurgerButton />
                        </div>

                        {/* центр — всегда ровно по центру экрана */}
                        <Link href='/' className='text-base font-semibold'>
                            ISL
                        </Link>

                        {/* справа */}
                        <div className='justify-self-end flex items-center gap-[12px]'>
                            <Link
                                href='/catalog'
                                aria-label='Поиск'
                                className='inline-flex'
                            >
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    fill='none'
                                    viewBox='0 0 24 24'
                                    strokeWidth='1.5'
                                    stroke='currentColor'
                                    width={20}
                                >
                                    <path
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                        d='m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z'
                                    />
                                </svg>
                            </Link>

                            <CartButton />

                            <Link
                                href='/account'
                                className='hidden md:inline-flex items-center gap-1 text-sm text-gray-600'
                                aria-label='Аккаунт'
                            >
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    viewBox='0 0 24 24'
                                    fill='currentColor'
                                    className='w-5 h-5'
                                >
                                    <path
                                        fillRule='evenodd'
                                        clipRule='evenodd'
                                        d='M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z'
                                    />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};
