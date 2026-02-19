import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Политика конфиденциальности - ISL Auto Shop',
    description: 'Политика конфиденциальности и обработки персональных данных ISL Auto Shop.',
};

export default function PrivacyPage() {
    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='px-4 py-16 mx-auto max-w-4xl lg:px-8'>
                <div className='bg-white rounded-2xl shadow-lg p-8 lg:p-12'>
                    <h1 className='text-3xl font-bold text-gray-900 mb-8'>Политика конфиденциальности</h1>

                    <div className='prose prose-lg max-w-none text-gray-600'>
                        <p className='text-sm text-gray-500 mb-8'>
                            Последнее обновление: {new Date().toLocaleDateString('ru-RU')}
                        </p>

                        <section className='mb-8'>
                            <h2 className='text-xl font-semibold text-gray-900 mb-4'>1. Общие положения</h2>
                            <p className='mb-4'>
                                ISL Auto Shop (&quot;мы&quot;, &quot;наша компания&quot;) уважает вашу конфиденциальность и обязуется
                                защищать персональные данные, которые вы предоставляете нам при использовании нашего
                                веб-сайта и услуг.
                            </p>
                            <p>
                                Настоящая Политика конфиденциальности описывает, как мы собираем, используем, храним и
                                защищаем вашу персональную информацию.
                            </p>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl font-semibold text-gray-900 mb-4'>
                                2. Какую информацию мы собираем
                            </h2>
                            <p className='mb-4'>Мы можем собирать следующие типы информации:</p>
                            <ul className='list-disc pl-6 mb-4 space-y-2'>
                                <li>Контактная информация (имя, телефон, email, адрес)</li>
                                <li>Информация о заказах и покупках</li>
                                <li>Техническая информация (IP-адрес, тип браузера, операционная система)</li>
                                <li>Информация об использовании сайта (страницы, время посещения)</li>
                            </ul>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl font-semibold text-gray-900 mb-4'>
                                3. Как мы используем информацию
                            </h2>
                            <p className='mb-4'>Мы используем собранную информацию для:</p>
                            <ul className='list-disc pl-6 mb-4 space-y-2'>
                                <li>Обработки и выполнения заказов</li>
                                <li>Предоставления клиентской поддержки</li>
                                <li>Улучшения качества наших услуг</li>
                                <li>Отправки важных уведомлений о заказах</li>
                                <li>Соблюдения правовых требований</li>
                            </ul>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl font-semibold text-gray-900 mb-4'>4. Защита информации</h2>
                            <p className='mb-4'>
                                Мы принимаем соответствующие технические и организационные меры для защиты ваших
                                персональных данных от несанкционированного доступа, изменения, раскрытия или
                                уничтожения.
                            </p>
                            <p>
                                Доступ к персональным данным имеют только уполномоченные сотрудники, которые обязаны
                                соблюдать конфиденциальность.
                            </p>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl font-semibold text-gray-900 mb-4'>
                                5. Передача данных третьим лицам
                            </h2>
                            <p className='mb-4'>
                                Мы не продаем, не обмениваем и не передаем ваши персональные данные третьим лицам без
                                вашего согласия, за исключением случаев, необходимых для выполнения услуг:
                            </p>
                            <ul className='list-disc pl-6 mb-4 space-y-2'>
                                <li>Службы доставки для выполнения заказов</li>
                                <li>Платежные системы для обработки платежей</li>
                                <li>Требования законодательства</li>
                            </ul>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl font-semibold text-gray-900 mb-4'>6. Ваши права</h2>
                            <p className='mb-4'>Вы имеете право:</p>
                            <ul className='list-disc pl-6 mb-4 space-y-2'>
                                <li>Получать информацию о обработке ваших персональных данных</li>
                                <li>Требовать исправления неточных данных</li>
                                <li>Требовать удаления ваших персональных данных</li>
                                <li>Отозвать согласие на обработку данных</li>
                                <li>Подать жалобу в надзорный орган</li>
                            </ul>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl font-semibold text-gray-900 mb-4'>7. Cookies и аналитика</h2>
                            <p className='mb-4'>
                                Наш сайт использует cookies для улучшения пользовательского опыта и анализа трафика. Вы
                                можете управлять настройками cookies в своем браузере.
                            </p>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl font-semibold text-gray-900 mb-4'>8. Изменения в политике</h2>
                            <p>
                                Мы можем периодически обновлять данную Политику конфиденциальности. О существенных
                                изменениях мы уведомим вас через сайт или по email.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-xl font-semibold text-gray-900 mb-4'>9. Контактная информация</h2>
                            <p className='mb-4'>
                                Если у вас есть вопросы о данной Политике конфиденциальности или обработке ваших
                                персональных данных, свяжитесь с нами:
                            </p>
                            <div className='bg-gray-50 p-4 rounded-lg'>
                                <p>
                                    <strong>Email:</strong> privacy@isl-auto.kz
                                </p>
                                <p>
                                    <strong>Телефон:</strong> +7 (705) 677-56-52
                                </p>
                                <p>
                                    <strong>Адрес:</strong> ТК &quot;Big Шанхай&quot;, Шоссе Алаш, 34/1, Байконыр район, Астана
                                </p>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
