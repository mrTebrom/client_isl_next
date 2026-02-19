import Link from 'next/link';
import { BurgerButton } from '@/components/menu/BurgerButton';
import { CartButton } from './cart/CartButton';

export const HeaderApp = () => {
    return (
        <header className='grid grid-cols-3 items-center py-[21px] px-[21px] bg-white'>
            {/* Бургер: маленький клиентский лист */}
            <div className='flex justify-start'>
                <BurgerButton />
            </div>

            {/* Центр — логотип (SSR, корректные ссылки) */}
            <div className='flex justify-center'>
                <Link href='/' className='text-base font-semibold'>
                    ISL
                </Link>
            </div>

            {/* Справа — тоже лучше как ссылки */}
            <div className='flex justify-end gap-[12px]'>
                <Link href='/search' aria-label='Поиск' className='inline-flex'>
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
            </div>
        </header>
    );
};
