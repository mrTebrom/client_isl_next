import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'О нас - ISL Auto Shop',
    description:
        'Узнайте больше о нашей компании ISL Auto Shop. Мы предлагаем качественные автозапчасти и аксессуары для вашего автомобиля.',
};

export default function AboutPage() {
    return (
        <div className='min-h-screen bg-gray-50'>
            {/* Hero секция */}
            <section className='relative bg-gradient-to-r from-gray-900 to-gray-700 text-white'>
                <div className='absolute inset-0 bg-black/20'></div>
                <div className='relative px-4 py-16 mx-auto max-w-7xl lg:px-8'>
                    <div className='text-center'>
                        <h1 className='text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl'>О компании ISL</h1>
                        <p className='mt-6 text-xl leading-8 text-gray-300 max-w-3xl mx-auto'>
                            Мы - ведущий поставщик качественных автозапчастей и аксессуаров, помогающий автовладельцам
                            поддерживать их транспорт в отличном состоянии.
                        </p>
                    </div>
                </div>
            </section>

            {/* Основной контент */}
            <div className='px-4 py-16 mx-auto max-w-7xl lg:px-8'>
                {/* Наша история */}
                <section className='mb-16'>
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
                        <div>
                            <h2 className='text-3xl font-bold text-gray-900 mb-6'>Наша история</h2>
                            <div className='prose prose-lg text-gray-600'>
                                <p className='mb-4'>
                                    ISL Auto Shop была основана с простой миссией: предоставить автовладельцам доступ к
                                    качественным запчастям и аксессуарам по справедливым ценам.
                                </p>
                                <p className='mb-4'>
                                    За годы работы мы построили прочные отношения с ведущими производителями и
                                    поставщиками, что позволяет нам предлагать широкий ассортимент продукции высокого
                                    качества.
                                </p>
                                <p>
                                    Сегодня мы гордимся тем, что помогаем тысячам клиентов поддерживать их автомобили в
                                    идеальном состоянии.
                                </p>
                            </div>
                        </div>
                        <div className='relative h-96 rounded-lg overflow-hidden shadow-xl'>
                            <div className='absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center'>
                                <div className='text-center text-white'>
                                    <div className='text-6xl mb-4'>🚗</div>
                                    <p className='text-xl font-semibold'>Ваш надежный партнер</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Наши ценности */}
                <section className='mb-16'>
                    <div className='text-center mb-12'>
                        <h2 className='text-3xl font-bold text-gray-900 mb-4'>Наши ценности</h2>
                        <p className='text-lg text-gray-600 max-w-3xl mx-auto'>
                            Принципы, которыми мы руководствуемся в работе
                        </p>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                        <div className='bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow'>
                            <div className='w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6'>
                                <span className='text-2xl'>⭐</span>
                            </div>
                            <h3 className='text-xl font-semibold text-gray-900 mb-4'>Качество</h3>
                            <p className='text-gray-600'>
                                Мы работаем только с проверенными поставщиками и предлагаем продукцию высочайшего
                                качества.
                            </p>
                        </div>

                        <div className='bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow'>
                            <div className='w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6'>
                                <span className='text-2xl'>🚀</span>
                            </div>
                            <h3 className='text-xl font-semibold text-gray-900 mb-4'>Скорость</h3>
                            <p className='text-gray-600'>
                                Быстрая обработка заказов и доставка, чтобы вы могли как можно скорее вернуться на
                                дорогу.
                            </p>
                        </div>

                        <div className='bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow'>
                            <div className='w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6'>
                                <span className='text-2xl'>💎</span>
                            </div>
                            <h3 className='text-xl font-semibold text-gray-900 mb-4'>Надежность</h3>
                            <p className='text-gray-600'>
                                На нас можно положиться. Мы всегда выполняем свои обещания и поддерживаем клиентов.
                            </p>
                        </div>

                        <div className='bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow'>
                            <div className='w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-6'>
                                <span className='text-2xl'>🤝</span>
                            </div>
                            <h3 className='text-xl font-semibold text-gray-900 mb-4'>Сервис</h3>
                            <p className='text-gray-600'>
                                Индивидуальный подход к каждому клиенту и профессиональная консультация по всем
                                вопросам.
                            </p>
                        </div>

                        <div className='bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow'>
                            <div className='w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6'>
                                <span className='text-2xl'>💰</span>
                            </div>
                            <h3 className='text-xl font-semibold text-gray-900 mb-4'>Доступность</h3>
                            <p className='text-gray-600'>
                                Справедливые цены и регулярные акции делают качественные запчасти доступными для всех.
                            </p>
                        </div>

                        <div className='bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow'>
                            <div className='w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6'>
                                <span className='text-2xl'>🔧</span>
                            </div>
                            <h3 className='text-xl font-semibold text-gray-900 mb-4'>Экспертиза</h3>
                            <p className='text-gray-600'>
                                Глубокие знания в области автозапчастей помогают нам предложить лучшие решения.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Статистика */}
                <section className='mb-16'>
                    <div className='bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 lg:p-12 text-white'>
                        <div className='text-center mb-8'>
                            <h2 className='text-3xl font-bold mb-4'>ISL в цифрах</h2>
                            <p className='text-xl opacity-90'>Результаты нашей работы говорят сами за себя</p>
                        </div>

                        <div className='grid grid-cols-2 lg:grid-cols-4 gap-8'>
                            <div className='text-center'>
                                <div className='text-4xl font-bold mb-2'>1000+</div>
                                <div className='text-lg opacity-90'>Довольных клиентов</div>
                            </div>
                            <div className='text-center'>
                                <div className='text-4xl font-bold mb-2'>5000+</div>
                                <div className='text-lg opacity-90'>Товаров в каталоге</div>
                            </div>
                            <div className='text-center'>
                                <div className='text-4xl font-bold mb-2'>50+</div>
                                <div className='text-lg opacity-90'>Брендов-партнеров</div>
                            </div>
                            <div className='text-center'>
                                <div className='text-4xl font-bold mb-2'>24/7</div>
                                <div className='text-lg opacity-90'>Поддержка клиентов</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Контакты */}
                <section className='mb-16'>
                    <div className='text-center mb-12'>
                        <h2 className='text-3xl font-bold text-gray-900 mb-4'>Свяжитесь с нами</h2>
                        <p className='text-lg text-gray-600 max-w-3xl mx-auto'>
                            Мы всегда готовы помочь вам с выбором автозапчастей и ответить на все вопросы
                        </p>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-8'>
                        {/* Телефон */}
                        <a
                            href='tel:+77056775652'
                            className='flex items-center space-x-4 p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-all duration-300 group hover:scale-105'
                        >
                            <div className='w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors'>
                                <span className='text-2xl text-white'>📞</span>
                            </div>
                            <div>
                                <h3 className='text-lg font-semibold text-gray-900 mb-1'>Позвонить сейчас</h3>
                                <p className='text-blue-600 font-medium text-lg'>+7 (705) 677-56-52</p>
                                <p className='text-sm text-gray-500 mt-1'>Ежедневно с 9:00 до 21:00</p>
                            </div>
                        </a>

                        {/* WhatsApp */}
                        <a
                            href='https://wa.me/77056775652?text=Здравствуйте! Интересуют автозапчасти.'
                            target='_blank'
                            rel='noopener noreferrer'
                            className='flex items-center space-x-4 p-6 bg-green-50 rounded-xl hover:bg-green-100 transition-all duration-300 group hover:scale-105'
                        >
                            <div className='w-16 h-16 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-green-600 transition-colors'>
                                <span className='text-2xl text-white'>💬</span>
                            </div>
                            <div>
                                <h3 className='text-lg font-semibold text-gray-900 mb-1'>Написать в WhatsApp</h3>
                                <p className='text-green-600 font-medium text-lg'>+7 (705) 677-56-52</p>
                                <p className='text-sm text-gray-500 mt-1'>Быстрые ответы в мессенджере</p>
                            </div>
                        </a>
                    </div>

                    {/* Адрес */}
                    <div className='max-w-md mx-auto'>
                        <div className='bg-white p-8 rounded-xl shadow-lg text-center'>
                            <div className='w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-6'>
                                <span className='text-2xl'>📍</span>
                            </div>
                            <h3 className='text-xl font-semibold text-gray-900 mb-4'>Наш адрес</h3>
                            <p className='text-gray-600 text-lg mb-4'>
                                ТК &quot;Big Шанхай&quot;
                                <br />
                                Шоссе Алаш, 34/1
                                <br />
                                Байконыр район, Астана
                            </p>
                            <p className='text-sm text-gray-500'>
                                Пн-Пт: 9:00-19:00
                                <br />
                                Сб-Вс: 10:00-18:00
                            </p>
                        </div>
                    </div>
                </section>

                {/* Контакты и CTA */}
                <section className='text-center'>
                    <div className='bg-white p-8 lg:p-12 rounded-2xl shadow-xl'>
                        <h2 className='text-3xl font-bold text-gray-900 mb-4'>Готовы начать работу с нами?</h2>
                        <p className='text-lg text-gray-600 mb-8 max-w-2xl mx-auto'>
                            Присоединяйтесь к тысячам довольных клиентов ISL Auto Shop. Найдите нужные запчасти в нашем
                            каталоге или свяжитесь с нами для консультации.
                        </p>

                        <div className='flex justify-center'>
                            <Link
                                href='/catalog'
                                className='inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors'
                            >
                                Посмотреть каталог
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
