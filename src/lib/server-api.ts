// src/lib/server-api.ts
// Утилиты для серверных компонентов Next.js

/**
 * Получает API URL для серверных компонентов
 * Использует SERVER_API_URL из .env файлов для серверных запросов
 */
export function getServerApiUrl(): string {
    return (
        process.env.SERVER_API_URL ||
        process.env.NEXT_PUBLIC_API_URL ||
        (process.env.NODE_ENV === 'development' ? 'http://localhost:1234/api' : 'https://avto-shap.kz/api')
    );
}

/**
 * Получает базовый URL для изображений в серверных компонентах
 * Возвращает домен без /uploads, так как пути из БД уже содержат /uploads/
 */
export function getServerImageUrl(): string {
    return (
        process.env.NEXT_PUBLIC_API_BASE ||
        (process.env.NODE_ENV === 'development' ? 'http://localhost:1234' : 'https://avto-shap.kz')
    );
}
