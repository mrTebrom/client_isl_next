// src/lib/image-utils.ts
// Утилиты для работы с изображениями

/**
 * Нормализует URL изображения для клиентских компонентов
 * Если путь начинается с /uploads/, добавляет домен
 * Если путь уже абсолютный, возвращает как есть
 */
export function normalizeImageUrl(imagePath: string | null | undefined): string {
    if (!imagePath) return '';

    // Если уже абсолютный URL, возвращаем как есть
    if (/^https?:\/\//.test(imagePath)) {
        return imagePath;
    }

    // Если путь начинается с /uploads/, добавляем домен
    if (imagePath.startsWith('/uploads/')) {
        const baseUrl =
            process.env.NEXT_PUBLIC_API_BASE ||
            (process.env.NODE_ENV === 'development' ? 'http://localhost:1234' : 'https://avto-shap.kz');
        return `${baseUrl}${imagePath}`;
    }

    // Если путь не начинается с /, добавляем /uploads/ и домен
    if (!imagePath.startsWith('/')) {
        const baseUrl =
            process.env.NEXT_PUBLIC_API_BASE ||
            (process.env.NODE_ENV === 'development' ? 'http://localhost:1234' : 'https://avto-shap.kz');
        return `${baseUrl}/uploads/${imagePath}`;
    }

    return imagePath;
}

/**
 * Нормализует URL изображения для серверных компонентов
 */
export function normalizeImageUrlServer(imagePath: string | null | undefined): string {
    if (!imagePath) return '';

    // Если уже абсолютный URL, возвращаем как есть
    if (/^https?:\/\//.test(imagePath)) {
        return imagePath;
    }

    // Если путь начинается с /uploads/, добавляем домен
    if (imagePath.startsWith('/uploads/')) {
        const baseUrl =
            process.env.NEXT_PUBLIC_API_BASE ||
            (process.env.NODE_ENV === 'development' ? 'http://localhost:1234' : 'https://avto-shap.kz');
        return `${baseUrl}${imagePath}`;
    }

    // Если путь не начинается с /, добавляем /uploads/ и домен
    if (!imagePath.startsWith('/')) {
        const baseUrl =
            process.env.NEXT_PUBLIC_API_BASE ||
            (process.env.NODE_ENV === 'development' ? 'http://localhost:1234' : 'https://avto-shap.kz');
        return `${baseUrl}/uploads/${imagePath}`;
    }

    return imagePath;
}
