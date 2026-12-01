import { useEffect, useRef } from 'react';
import type { Shot } from '../data/projects';

interface Props {
    position: string;
    shots?: Shot[];
    // takes its height from the card instead of a fixed --view-h
    fill?: boolean;
}

// separate browser windows that scroll while the card is hovered
export default function ShotScroller({ position, shots = [], fill = false }: Props) {
    const view = useRef<HTMLDivElement>(null);

    // the scroll keyframes stop at --view-h, so keep it in sync with the real height
    useEffect(() => {
        const el = view.current;
        if (!fill || !el) return;
        const observer = new ResizeObserver(() => el.style.setProperty('--view-h', el.clientHeight + 'px'));
        observer.observe(el);
        return () => observer.disconnect();
    }, [fill]);

    return (
        <div className={'shot-scroller ' + position + (fill ? ' is-fill' : '')} ref={view}>
            <div className="scroll-strip">
                {shots.map((shot) => (
                    <div className="shot-frame" key={shot.src}>
                        <div className="browser-dots"><span></span><span></span><span></span></div>
                        <img src={shot.src} alt="" loading="lazy" />
                    </div>
                ))}
            </div>
        </div>
    );
}
