// src/lib/api-config.ts

/**
 * Получает правильный API URL в зависимости от окружения
 * - В разработке: прямые запросы к localhost:1234
 * - В продакшене: относительные пути через Nginx прокси
 */

// Для клиентских компонентов (браузер)
export const getClientApiUrl = (): string => {
    if (process.env.NODE_ENV === 'development') {
        return 'http://localhost:1234/api';
    }
    return '/api'; // В продакшене используем прокси
};

// Для серверных компонентов (Next.js сервер)
export const getServerApiUrl = (): string => {
    return process.env.BACKEND_URL || 'http://localhost:1234/api';
};

// Экспортируем для обратной совместимости
export const API_URL = getClientApiUrl();
