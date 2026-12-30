import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CaseStudy } from '../data/caseStudies';
import { useReducedMotion } from '../hooks/useAccessibility';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { scrollByAmount } from '../motion';

// scroll distance that moves the light one point along
const STEP = 260;

interface Props {
    shape: CaseStudy['shape'];
    screens: CaseStudy['screens'];
}

export default function ProgressShowcase({ shape, screens }: Props) {
    const [index, setIndex] = useState(0);
    const [loaded, setLoaded] = useState<Set<number>>(() => new Set(screens.length > 1 ? [0, 1] : [0]));
    const [zoomOpen, setZoomOpen] = useState(false);
    const track = useRef<HTMLDivElement>(null);
    const spacer = useRef<HTMLDivElement>(null);
    const viewerRef = useRef<HTMLDivElement>(null);
    // holds index while a button jump scrolls the spacer so intermediate screens don't flash
    const jumping = useRef(0);
    const still = useReducedMotion();
    const last = screens.length - 1;
    const single = last === 0;
    const pinned = !single && !still;
    const current = screens[index];

    useFocusTrap(zoomOpen, viewerRef, () => setZoomOpen(false));

    useEffect(() => {
        const needed = [index, (index + 1) % screens.length, (index - 1 + screens.length) % screens.length];
        setLoaded((prev) => {
            if (needed.every((n) => prev.has(n))) return prev;
            const next = new Set(prev);
            needed.forEach((n) => next.add(n));
            return next;
        });
    }, [index, screens.length]);

    // measured, so it still matches when the text size setting zooms the page
    const stepSize = () => (spacer.current ? spacer.current.getBoundingClientRect().height / (last + 0.5) : STEP);

    useEffect(() => {
        if (!pinned) return;
        const hold = () => {
            clearTimeout(jumping.current);
            jumping.current = window.setTimeout(() => (jumping.current = 0), 180);
        };
        const release = () => {
            clearTimeout(jumping.current);
            jumping.current = 0;
        };
        const update = () => {
            if (jumping.current) return hold();
            const passed = -track.current!.getBoundingClientRect().top;
            // floor, so the first screen (login or home) holds for a full step before the next one
            setIndex(Math.max(0, Math.min(last, Math.floor((passed + 40) / stepSize()))));
        };
        // capture, the scroller is <main> on wide screens and the window on small ones
        document.addEventListener('scroll', update, true);
        document.addEventListener('wheel', release, { passive: true });
        document.addEventListener('touchstart', release, { passive: true });
        return () => {
            release();
            document.removeEventListener('scroll', update, true);
            document.removeEventListener('wheel', release);
            document.removeEventListener('touchstart', release);
        };
    }, [last, pinned]);

    const jump = (i: number) => {
        setIndex(i);
        if (pinned && track.current) {
            clearTimeout(jumping.current);
            jumping.current = window.setTimeout(() => (jumping.current = 0), 600);
            const trackTop = track.current.getBoundingClientRect().top;
            // instant jump once pinned so the invisible spacer moves in one frame without jitter
            scrollByAmount(track.current, trackTop + i * stepSize(), trackTop <= 2 || zoomOpen);
        }
    };

    const step = (delta: number) => jump((index + delta + screens.length) % screens.length);

    useEffect(() => {
        if (!zoomOpen || single) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') step(-1);
            else if (e.key === 'ArrowRight') step(1);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [zoomOpen, single, index, pinned, screens.length, last]);

    return (
        <div ref={track} style={pinned ? { minHeight: `calc(100dvh + ${(last + 0.5) * STEP}px)` } : undefined}>
            <div className={pinned ? 'cs-stage is-pinned' : 'cs-stage'}>
                <h2 className="cs-heading">Screens</h2>

                {!single && (
                    <>
                        <div className="cs-line" style={{ gridTemplateColumns: `repeat(${screens.length}, minmax(0, 1fr))` }}>
                            <span className="cs-rail" style={{ left: 50 / screens.length + '%', right: 50 / screens.length + '%' }}
                                aria-hidden="true">
                                <span style={{ transform: `scaleX(${index / last})` }}></span>
                            </span>
                            {screens.map((screen, i) => (
                                <button type="button" key={screen.src} onClick={() => jump(i)}
                                    aria-label={screen.tab}
                                    className={i === index ? 'is-current' : i < index ? 'is-lit' : undefined}
                                    aria-current={i === index ? 'step' : undefined}>
                                    <span className="cs-dot" aria-hidden="true"></span>
                                    <span className="cs-tab-label">{screen.tab}</span>
                                </button>
                            ))}
                        </div>
                        {screens.length >= 6 && (
                            <p className="cs-mobile-step" aria-hidden="true">{index + 1} / {screens.length} · {current.tab}</p>
                        )}
                    </>
                )}

                <button className={'cs-screen is-' + shape + (single ? ' is-single' : '')} type="button"
                    aria-label={'Enlarge: ' + current.alt} onClick={() => setZoomOpen(true)}>
                    {screens.map((screen, i) =>
                        i === index || loaded.has(i) ? (
                            <img key={screen.src} src={screen.src} alt={i === index ? screen.alt : ''}
                                decoding="async"
                                fetchPriority={i === 0 ? 'high' : undefined}
                                className={i === index ? 'is-active' : undefined} />
                        ) : null
                    )}
                </button>

                {!single && <p className="cs-caption" aria-live="polite">{current.caption}</p>}
            </div>

            {pinned && <div ref={spacer} style={{ height: (last + 0.5) * STEP }} aria-hidden="true"></div>}

            {zoomOpen && createPortal(
                <div className="viewer" ref={viewerRef} role="dialog" aria-modal="true" tabIndex={-1}
                    aria-label={current.alt}
                    onClick={(e) => { if (e.target === e.currentTarget) setZoomOpen(false); }}>
                    <button type="button" className="viewer-close" aria-label="Close" onClick={() => setZoomOpen(false)}>
                        <i className="bi bi-x-lg" aria-hidden="true"></i>
                    </button>
                    <div className="viewer-stage" onClick={(e) => { if (e.target === e.currentTarget) setZoomOpen(false); }}>
                        <img src={current.src} alt={current.alt} decoding="async" />
                        {!single && (
                            <>
                                <button type="button" className="viewer-nav is-prev" aria-label="Previous screen"
                                    onClick={() => step(-1)}>
                                    <i className="bi bi-chevron-left" aria-hidden="true"></i>
                                </button>
                                <button type="button" className="viewer-nav is-next" aria-label="Next screen"
                                    onClick={() => step(1)}>
                                    <i className="bi bi-chevron-right" aria-hidden="true"></i>
                                </button>
                            </>
                        )}
                    </div>
                    <div className="viewer-caption">
                        {!single && <p className="bento-kicker">{index + 1} / {screens.length} · {current.tab}</p>}
                        <p>{current.caption}</p>
                    </div>
                </div>,
                document.body,
            )}
        </div>
    );
}
