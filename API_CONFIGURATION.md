# Конфигурация API для Next.js приложения

## Обзор

Приложение использует разные URL для API в зависимости от окружения:

-   **Разработка**: Прямые запросы к `http://localhost:1234`
-   **Продакшен**: Относительные пути через Nginx прокси `/api`

## Структура конфигурации

### 1. Основные файлы

-   `src/var/api.ts` - Основная конфигурация для клиентских компонентов
-   `src/lib/api-config.ts` - Утилиты для получения правильных URL
-   `.env.development` - Переменные для разработки
-   `.env.production` - Переменные для продакшена

### 2. Переменные окружения

```bash
# .env.development
BACKEND_URL=http://localhost:1234

# .env.production
BACKEND_URL=http://localhost:1234  # или внутренний URL бэкенда
```

### 3. Использование в коде

#### Клиентские компоненты (браузер)

```typescript
import { API_URL } from '@/var/api';

// Автоматически выберет правильный URL
const response = await fetch(`${API_URL}/products`);
```

#### Серверные компоненты (Next.js сервер)

```typescript
import { getServerApiUrl } from '@/lib/api-config';

const API_URL = getServerApiUrl();
const response = await fetch(`${API_URL}/products`);
```

#### API роуты (Next.js API)

```typescript
import { getServerApiUrl } from '@/lib/api-config';

export async function GET() {
    const API_URL = getServerApiUrl();
    const response = await fetch(`${API_URL}/products`);
    return Response.json(await response.json());
}
```

## Логика работы

### Разработка (NODE_ENV=development)

-   Клиентские запросы: `http://localhost:1234/products`
-   Серверные запросы: `http://localhost:1234/products` (из BACKEND_URL)

### Продакшен (NODE_ENV=production)

-   Клиентские запросы: `/api/products` (через Nginx прокси)
-   Серверные запросы: `http://localhost:1234/products` (внутренний URL)

## Nginx конфигурация для продакшена

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Next.js приложение
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # API прокси к бэкенду
    location /api/ {
        proxy_pass http://localhost:1234/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Статические файлы (uploads)
    location /uploads/ {
        proxy_pass http://localhost:1234/uploads/;
    }
}
```

## Проверка конфигурации

### 1. В разработке

```bash
# Запустить бэкенд
cd server && npm run start:dev

# Запустить фронтенд
cd next-tailwind-app && npm run dev

# Проверить API
curl http://localhost:3000/api/discount/current
```

### 2. В продакшене

```bash
# Собрать приложение
npm run build

# Запустить
npm run start

# Проверить через Nginx
curl https://your-domain.com/api/discount/current
```

## Отладка

### Проблемы с CORS в разработке

Если возникают проблемы с CORS, убедитесь что в бэкенде настроен правильный origin:

```typescript
// main.ts в NestJS
app.enableCors({
    origin: ['http://localhost:3000', 'https://your-domain.com'],
    credentials: true,
});
```

### Проблемы с путями

-   Проверьте переменные окружения
-   Убедитесь что бэкенд запущен на правильном порту
-   Проверьте Nginx конфигурацию в продакшене

### Логирование запросов

Добавьте логирование для отладки:

```typescript
console.log('API_URL:', API_URL);
console.log('Request URL:', `${API_URL}/endpoint`);
```
