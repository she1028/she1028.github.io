import { type KeyboardEvent, type TouchEvent, useCallback, useRef, useState } from 'react';

// shared by the screenshot gallery and the phone showcase: arrows, keys and swipe
export function useStepper(length: number) {
    const [index, setIndex] = useState(0);
    const touchX = useRef<number | null>(null);

    const step = useCallback((by: number) => setIndex((i) => (i + by + length) % length), [length]);

    const handlers = {
        onKeyDown: (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        },
        onTouchStart: (e: TouchEvent) => { touchX.current = e.touches[0].clientX; },
        onTouchEnd: (e: TouchEvent) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            touchX.current = null;
        },
    };

    return { index, setIndex, step, handlers };
}
