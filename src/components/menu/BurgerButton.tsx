'use client';

import { useMenu } from './MenuProvider';

export function BurgerButton() {
    const { openMenu } = useMenu();

    return (
        <button
            type='button'
            onClick={openMenu}
            aria-label='Открыть меню'
            className='flex justify-start'
        >
            <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
                fill='currentColor'
                className='w-[17.5px] h-[15px]'
            >
                <path
                    fillRule='evenodd'
                    d='M3 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 5.25Zm0 4.5A.75.75 0 0 1 3.75 9h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 9.75Zm0 4.5a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Zm0 4.5a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z'
                    clipRule='evenodd'
                />
            </svg>
        </button>
    );
}
