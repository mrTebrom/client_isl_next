// src/types/attribute.ts
export type AttributeType = 'BOOLEAN' | 'STRING' | 'NUMBER';

export interface AttributeModel {
    id: number;
    name: string;
    type: AttributeType;
    unit?: string | null;
    group?: string | null;
}

export interface AttributeValueModel {
    id: number;
    productId: number;
    attributeId: number;

    // Бэк может прислать тип тут, а может только в attribute.type
    type?: AttributeType;

    // Алиасы под оба варианта контрактов
    valueBoolean?: boolean | null;
    valueString?: string | null;
    valueNumber?: number | string | null;

    boolValue?: boolean | null;
    stringValue?: string | null;
    numberValue?: number | string | null;

    attribute?: AttributeModel;
}
