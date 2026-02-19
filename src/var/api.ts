// src/var/api.ts
// Унифицированные базовые URL для фронтенда (Next.js):
// - в разработке: прямые запросы к localhost:1234
// - в продакшене: относительные пути через Nginx прокси

/** Базовый путь к API */
export const API_URL =
    process.env.NEXT_PUBLIC_API_URL ||
    (process.env.NODE_ENV === 'development' ? 'http://localhost:1234/api' : 'https://avto-shap.kz/api');
/**
 * База для изображений/файлов (без /uploads в конце, так как пути из БД уже содержат /uploads/)
 */
export const IMAGE_URL =
    process.env.NEXT_PUBLIC_API_BASE ||
    (process.env.NODE_ENV === 'development' ? 'http://localhost:1234' : 'https://avto-shap.kz');
/**
 * Хелпер для нормализации URL изображений
 * Если путь начинается с /uploads/, добавляет домен
 * Если путь уже абсолютный, возвращает как есть
 */
export function normalizeAssetUrl(imagePath: string): string {
    if (!imagePath) return imagePath;

    // Если уже абсолютный URL, возвращаем как есть
    if (/^https?:\/\//.test(imagePath)) {
        return imagePath;
    }

    // Если путь начинается с /uploads/, добавляем домен
    if (imagePath.startsWith('/uploads/')) {
        return `${IMAGE_URL}${imagePath}`;
    }

    // Если путь не начинается с /, добавляем /uploads/ и домен
    if (!imagePath.startsWith('/')) {
        return `${IMAGE_URL}/uploads/${imagePath}`;
    }

    return imagePath;
}
