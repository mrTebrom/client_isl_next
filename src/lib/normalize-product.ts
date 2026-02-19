import type { ProductModel } from '@/types/product';
import type { AttributeValueModel } from '@/types/attribute';

function t(av: AttributeValueModel) {
    return av.attribute?.type ?? av.type;
}
function b(av: AttributeValueModel) {
    return av.valueBoolean ?? av.boolValue ?? null;
}
function n(av: AttributeValueModel) {
    return av.valueNumber ?? av.numberValue ?? null;
}
function s(av: AttributeValueModel) {
    return av.valueString ?? av.stringValue ?? '';
}

function displayValue(av: AttributeValueModel): string {
    const typ = t(av);
    if (typ === 'BOOLEAN') {
        const v = b(av);
        if (v === null) return '';
        return v ? 'Да' : 'Нет';
    }
    if (typ === 'NUMBER') {
        const raw = n(av);
        if (raw === null || raw === '') return '';
        const num = typeof raw === 'string' ? Number(raw) : raw;
        const unit = av.attribute?.unit ? ` ${av.attribute.unit}` : '';
        return `${Number.isFinite(num) ? num : raw}${unit}`;
    }
    return s(av) ?? '';
}

export function withUiAttributes<T extends ProductModel>(
    p: T,
): T & Required<Pick<T, 'attributes'>> {
    const rows = (p.attributeValues ?? [])
        .map((av) => ({
            name: av.attribute?.name ?? '',
            value: displayValue(av),
            group: av.attribute?.group ?? null,
        }))
        .filter((r) => r.name && r.value !== '');
    return { ...p, attributes: rows };
}
