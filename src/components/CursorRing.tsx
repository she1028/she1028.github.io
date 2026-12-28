import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useAccessibility';

// share of the gap closed each frame
const EASE = 0.22;
const INTERACTIVE = 'a, button, [role="button"], input, summary, .moment-toggle';

export default function CursorRing() {
    const ring = useRef<HTMLDivElement>(null);
    const reduced = useReducedMotion();

    // mouse only, disabled when reduced motion is active
    useEffect(() => {
        const el = ring.current;
        if (!el) return;
        if (reduced || !window.matchMedia('(pointer: fine)').matches) {
            el.classList.remove('is-visible', 'is-interactive', 'is-pressed');
            return;
        }
        let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0;
        let shown = false;

        const step = () => {
            x += (targetX - x) * EASE;
            y += (targetY - y) * EASE;
            el.style.translate = `${x}px ${y}px`;
            // stop looping once it has caught up
            frame = Math.hypot(targetX - x, targetY - y) > 0.5 ? requestAnimationFrame(step) : 0;
        };
        const move = (e: MouseEvent) => {
            targetX = e.clientX;
            targetY = e.clientY;
            if (!shown) {
                x = targetX;
                y = targetY;
                shown = true;
                el.classList.add('is-visible');
            }
            const target = e.target as Element | null;
            el.classList.toggle('is-interactive', Boolean(target?.closest(INTERACTIVE)));
            if (!frame) frame = requestAnimationFrame(step);
        };
        const press = () => el.classList.add('is-pressed');
        const release = () => el.classList.remove('is-pressed');
        const hide = () => {
            shown = false;
            el.classList.remove('is-visible', 'is-interactive', 'is-pressed');
        };

        document.addEventListener('mousemove', move);
        document.addEventListener('pointerdown', press, { passive: true });
        document.addEventListener('pointerup', release, { passive: true });
        document.documentElement.addEventListener('mouseleave', hide);
        return () => {
            cancelAnimationFrame(frame);
            el.classList.remove('is-visible', 'is-interactive', 'is-pressed');
            document.removeEventListener('mousemove', move);
            document.removeEventListener('pointerdown', press);
            document.removeEventListener('pointerup', release);
            document.documentElement.removeEventListener('mouseleave', hide);
        };
    }, [reduced]);

    return <div className="cursor-ring" ref={ring} aria-hidden="true"></div>;
}
