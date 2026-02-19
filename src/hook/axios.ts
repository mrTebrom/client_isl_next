// src/hook/axios.ts
export interface ApiFetchOptions extends RequestInit {
    auth?: boolean; // если нужно добавить токен авторизации
}

export async function apiFetch<T = any>(
    url: string,
    options: ApiFetchOptions = {},
): Promise<T> {
    const headers = new Headers(options.headers);

    if (options.auth) {
        // пример: достаём токен из localStorage
        const token =
            typeof window !== 'undefined'
                ? localStorage.getItem('access_token')
                : null;
        if (token) headers.set('Authorization', `Bearer ${token}`);
    }

    const res = await fetch(url, {
        ...options,
        headers,
    });

    if (!res.ok) {
        const text = await res.text();
        throw new Error(`API error: ${res.status} ${res.statusText} — ${text}`);
    }

    // если тело пустое (204, HEAD)
    if (res.status === 204) return null as T;

    return res.json() as Promise<T>;
}
