// src/types/product.ts
import type { CategoryModel } from './category';
import type { AttributeValueModel } from './attribute';

/** В бэке Prisma Decimal часто летит строкой */
export type PriceLike = number | string;

export interface ProductModel {
    id: number;
    title: string;

    /** На бэке иногда бывает null — делаем опциональным */
    images?: string[] | null; // массив путей/URL

    description?: string | null;
    categoryId: number;
    price: PriceLike;

    /** Поля для вариантов товаров */
    isVariantParent?: boolean; // это родительский товар с вариантами
    parentId?: number | null; // ссылка на родительский товар (если это вариант)
    variantName?: string | null; // название варианта (зимний, летний, etc.)
    sku?: string | null; // артикул варианта
    stock?: number; // остаток на складе

    /** Связи (когда include: true) */
    category?: CategoryModel;
    attributeValues?: AttributeValueModel[];
    variants?: ProductModel[]; // варианты товара (для родительского товара)
    parent?: ProductModel; // родительский товар (для варианта)

    /** Даты обычно приходят строкой (ISO) */
    createdAt?: string;
    updatedAt?: string;

    /** ---- Доп. поля для UI (необязательно приходят из API) ---- */
    inStock?: boolean;
    oldPrice?: PriceLike | null;
    colors?: string[] | null;
    features?: string[] | null;

    /**
     * Удобная «плоская» версия характеристик для UI.
     * Её можно собирать на фронте из attributeValues.
     */
    attributes?: { name: string; value: string; group?: string | null }[];
}

/** Параметры запроса списка товаров */
export interface RequestProduct {
    q?: string; // поиск по названию
    categoryId?: number;
    brandId?: number;
    priceMin?: number;
    priceMax?: number;
    inStock?: boolean;
    sort?: 'price-asc' | 'price-desc' | 'new' | 'popular';
    page?: number;
    limit?: number;
}

/** Метаданные пагинации */
export interface ParamsProduct {
    total: number; // всего записей
    page: number; // текущая страница (1-based)
    limit: number; // на странице
    pages: number; // всего страниц
}

/** Унифицированный ответ API для списка */
export interface ProductListResponse {
    items: ProductModel[]; // items могут быть без include
    meta: ParamsProduct;
}

/** Ответ одного товара */
export interface ProductItemResponse {
    item: ProductModel; // item может быть с include (category, attributeValues)
}
