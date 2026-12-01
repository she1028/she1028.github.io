import { useEffect, useRef, useState } from 'react';
import { canAnimate } from '../motion';

// counts up from 0 once the element scrolls into view
export function useCountUp<T extends HTMLElement>(count: number) {
    const [value, setValue] = useState(canAnimate ? 0 : count);
    const ref = useRef<T>(null);

    useEffect(() => {
        if (!canAnimate) return;
        let frame = 0;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            const start = performance.now();
            const step = (now: number) => {
                // the first frame can be slightly before start
                const t = Math.min(Math.max((now - start) / 1400, 0), 1);
                setValue(Math.round((1 - Math.pow(1 - t, 3)) * count));
                if (t < 1) frame = requestAnimationFrame(step);
            };
            frame = requestAnimationFrame(step);
        }, { threshold: 0.6 });
        observer.observe(ref.current!);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [count]);

    return [value, ref] as const;
}
