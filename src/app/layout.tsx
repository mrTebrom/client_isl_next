import type { Metadata } from 'next';
// import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { HeaderApp } from '@/components/header';
import { MenuProvider } from '@/components/menu/MenuProvider';
import { MenuOverlay } from '@/components/menu/MenuOverlay';
import { Footer } from '@/components/footer';
import { Aside } from '@/components/aside';
import { CartSheet } from '@/components/cart/CartSheet';
import { CartProvider } from '@/components/cart/CartProvider';
import { FavoritesProvider } from '@/components/favorites/FavoritesProvider';
import { DiscountProvider } from '@/components/providers/DiscountProvider';

// const geistSans = Geist({
//     variable: '--font-geist-sans',
//     subsets: ['latin'],
// });

// const geistMono = Geist_Mono({
//     variable: '--font-geist-mono',
//     subsets: ['latin'],
// });

export const metadata: Metadata = {
    title: 'ISL',
    description: 'ISL Оптовые авто аксесуары',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang='en'>
            <body className='bg-[#fafafa]'>
                <div className='min-h-screen flex flex-col'>
                    <MenuProvider>
                        <CartProvider>
                            <FavoritesProvider>
                                <DiscountProvider>
                                    {/* Оверлей рендерится один раз на всём приложении */}

                                    <MenuOverlay />
                                    <div className='flex-0'>
                                        <HeaderApp />
                                    </div>
                                    {/* Header — серверный компонент, НО он потомок провайдера */}
                                    <div
                                        className='
                                        flex-1 lg:px-[50px]
                                    '
                                    >
                                        {children}
                                    </div>
                                    <div className='flex-0'>
                                        <Footer />
                                    </div>
                                    <CartSheet />
                                    <Aside />
                                </DiscountProvider>
                            </FavoritesProvider>
                        </CartProvider>
                    </MenuProvider>
                </div>
            </body>
        </html>
    );
}
