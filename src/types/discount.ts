// src/types/discount.ts

export enum DiscountType {
    DISCONT = 'discont',
    INVISIBLE = 'invisible',
}

export enum DiscountMode {
    PERCENT = 'PERCENT',
    FIXED = 'FIXED',
}

export interface GlobalDiscount {
    id: number;
    discont: DiscountType;
    discountMode: DiscountMode;
    value: number | string; // может прийти как строка от Prisma Decimal
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface DiscountCalculation {
    originalPrice: number;
    discountedPrice: number;
    discountAmount: number;
    hasDiscount: boolean;
    showDiscount: boolean; // зависит от типа discont
}
