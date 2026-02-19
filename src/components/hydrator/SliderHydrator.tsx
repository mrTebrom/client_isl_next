// src/components/home/SliderHydrator.tsx
'use client';

import { useEffect } from 'react';

type Props = {
    rootId?: string;
    trackId?: string;
    autoplay?: boolean;
    intervalMs?: number;
    step?: 'viewport' | number;
    respectReducedMotion?: boolean;
};

export function BannersHydrator({
    rootId = 'banners-root',
    trackId = 'banners-track',
    autoplay = true,
    intervalMs = 4500,
    step = 'viewport',
    respectReducedMotion = true,
}: Props) {
    useEffect(() => {
        const root = (document.getElementById(rootId) ??
            document) as HTMLElement;
        const track = document.getElementById(trackId) as HTMLElement | null;
        if (!track) return;

        const prefersReduced =
            respectReducedMotion &&
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        const maxLeft = () =>
            Math.max(0, track.scrollWidth - track.clientWidth);
        const getStep = () =>
            typeof step === 'number' ? step : track.clientWidth;

        let animating = false;
        const scrollToX = (left: number) => {
            animating = true;
            track.scrollTo({
                left,
                behavior: prefersReduced ? 'auto' : 'smooth',
            });
            window.setTimeout(() => (animating = false), 360);
        };

        const toNext = () => {
            if (animating) return;
            const mLeft = maxLeft();
            const nearEnd = track.scrollLeft >= mLeft - 2;
            if (nearEnd) scrollToX(0);
            else
                scrollToX(
                    Math.min(mLeft, Math.round(track.scrollLeft + getStep())),
                );
        };

        const toPrev = () => {
            if (animating) return;
            const atStart = track.scrollLeft <= 1;
            if (atStart) scrollToX(maxLeft());
            else
                scrollToX(
                    Math.max(0, Math.round(track.scrollLeft - getStep())),
                );
        };

        const q = <T extends Element>(sel: string) =>
            root.querySelector<T>(sel);
        const prevBtn = q<HTMLButtonElement>('[data-action="prev"]');
        const nextBtn = q<HTMLButtonElement>('[data-action="next"]');

        prevBtn?.addEventListener('click', toPrev);
        nextBtn?.addEventListener('click', toNext);

        // --- автоплей с паузой ---
        let timer: number | undefined;
        const start = () => {
            if (!autoplay || prefersReduced || timer) return;
            timer = window.setInterval(toNext, intervalMs);
        };
        const stop = () => {
            if (timer) {
                clearInterval(timer);
                timer = undefined;
            }
        };
        start();

        // --- свайп (pointer events) ---
        let dragStartX = 0;
        let dragging = false;
        const SWIPE_THRESHOLD = 40; // px

        const onPointerDown = (e: PointerEvent) => {
            // свайп только по основной кнопке мыши/пальцу
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            dragging = true;
            dragStartX = e.clientX;
            stop(); // пауза автоплея во время жеста
            track.setPointerCapture?.(e.pointerId);
        };

        const onPointerMove = (e: PointerEvent) => {
            if (!dragging) return;
            // Предотвращаем «пролистывание страницы» на iOS
            e.preventDefault();
        };

        const onPointerUp = (e: PointerEvent) => {
            if (!dragging) return;
            const dx = e.clientX - dragStartX;
            dragging = false;
            track.releasePointerCapture?.(e.pointerId);

            if (Math.abs(dx) >= SWIPE_THRESHOLD) {
                dx < 0 ? toNext() : toPrev();
            }
            // Возобновим автоплей спустя небольшой таймаут,
            // чтобы не конфликтовать с анимацией
            window.setTimeout(start, 400);
        };

        track.addEventListener('pointerdown', onPointerDown, { passive: true });
        track.addEventListener('pointermove', onPointerMove, {
            passive: false,
        });
        track.addEventListener('pointerup', onPointerUp);
        track.addEventListener('pointercancel', onPointerUp);

        // пауза при ховере/фокусе
        const pauseEvents = ['mouseenter', 'touchstart', 'focusin'] as const;
        const resumeEvents = ['mouseleave', 'touchend', 'focusout'] as const;
        pauseEvents.forEach((e) => root.addEventListener(e, stop));
        resumeEvents.forEach((e) => root.addEventListener(e, start));

        const onVis = () => (document.hidden ? stop() : start());
        document.addEventListener('visibilitychange', onVis);

        const onResize = () => {
            const l = Math.min(track.scrollLeft, maxLeft());
            track.scrollLeft = l;
        };
        window.addEventListener('resize', onResize);

        return () => {
            prevBtn?.removeEventListener('click', toPrev);
            nextBtn?.removeEventListener('click', toNext);

            track.removeEventListener('pointerdown', onPointerDown);
            track.removeEventListener('pointermove', onPointerMove);
            track.removeEventListener('pointerup', onPointerUp);
            track.removeEventListener('pointercancel', onPointerUp);

            pauseEvents.forEach((e) => root.removeEventListener(e, stop));
            resumeEvents.forEach((e) => root.removeEventListener(e, start));
            document.removeEventListener('visibilitychange', onVis);
            window.removeEventListener('resize', onResize);
            stop();
        };
    }, [rootId, trackId, autoplay, intervalMs, step, respectReducedMotion]);

    return null;
}
