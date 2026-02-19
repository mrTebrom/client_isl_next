// src/lib/img.ts
import { IMAGE_URL } from '@/var/api';

export const IMG_PLACEHOLDER =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'>
       <rect width='100%' height='100%' fill='#F3F4F6'/>
     </svg>`,
    );

export function toSrc(img?: string | null) {
    if (!img) return IMG_PLACEHOLDER;
    return img.startsWith('http') ? img : `${IMAGE_URL}${img}`;
}
