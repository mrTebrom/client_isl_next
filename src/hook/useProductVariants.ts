import { useState, useEffect } from 'react';
import type { ProductModel } from '@/types/product';
import { API_URL } from '@/var/api';

interface UseProductVariantsResult {
    variants: ProductModel[];
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

export function useProductVariants(productId: number): UseProductVariantsResult {
    const [variants, setVariants] = useState<ProductModel[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchVariants = async () => {
        if (!productId) return;

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`${API_URL}/product/${productId}/variants`);

            if (!response.ok) {
                throw new Error(`Ошибка загрузки вариантов: ${response.status}`);
            }

            const data = await response.json();
            setVariants(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Неизвестная ошибка');
            setVariants([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVariants();
    }, [productId]);

    return {
        variants,
        loading,
        error,
        refetch: fetchVariants,
    };
}

// Хук для создания варианта товара
export function useCreateVariant() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const createVariant = async (
        parentId: number,
        variantData: {
            variantName: string;
            price: number;
            sku?: string;
            stock?: number;
            description?: string;
            images?: string[];
        },
    ): Promise<ProductModel | null> => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`${API_URL}/product/${parentId}/variants`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(variantData),
            });

            if (!response.ok) {
                throw new Error(`Ошибка создания варианта: ${response.status}`);
            }

            const variant = await response.json();
            return variant;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Неизвестная ошибка');
            return null;
        } finally {
            setLoading(false);
        }
    };

    return {
        createVariant,
        loading,
        error,
    };
}
