import { useEffect, useRef } from 'react';
import { reduceMotion } from '../motion';

// share of the gap closed each frame, 1 means no trailing
const EASE = reduceMotion ? 1 : 0.2;

export default function CursorRing() {
    const ring = useRef<HTMLDivElement>(null);

    // mouse only
    useEffect(() => {
        if (!window.matchMedia('(pointer: fine)').matches) return;
        const el = ring.current!;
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
            if (!frame) frame = requestAnimationFrame(step);
        };
        const hide = () => {
            shown = false;
            el.classList.remove('is-visible');
        };

        document.addEventListener('mousemove', move);
        document.documentElement.addEventListener('mouseleave', hide);
        return () => {
            cancelAnimationFrame(frame);
            document.removeEventListener('mousemove', move);
            document.documentElement.removeEventListener('mouseleave', hide);
        };
    }, []);

    return <div className="cursor-ring" ref={ring} aria-hidden="true"></div>;
}
