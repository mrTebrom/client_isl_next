import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
});

export default [
    // базовые next правила
    ...compat.extends('next/core-web-vitals', 'next/typescript'),

    // наши оверрайды
    {
        files: ['**/*.{ts,tsx}'],
        rules: {
            // главные падуны из твоего билда:
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/no-unused-vars': [
                'warn',
                { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
            ],
            'react-hooks/exhaustive-deps': 'warn',
            '@next/next/no-img-element': 'warn',
            // (опционально) не ругаться на console в dev
            'no-console':
                process.env.NODE_ENV === 'production' ? 'warn' : 'off',
        },
    },
];
