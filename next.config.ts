import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                protocol: 'http',
                hostname: '185.98.7.248',
                port: '1234',
                pathname: '/uploads/**',
            },
            {
                protocol: 'https',
                hostname: 'avto-shap.kz',
                pathname: '/uploads/**',
            },
            {
                protocol: 'https',
                hostname: 'www.avto-shap.kz',
                pathname: '/uploads/**',
            },
            {
                protocol: 'http',
                hostname: 'localhost',
                port: '1234',
                pathname: '/**',
            },
        ],
    },
};

export default nextConfig;
