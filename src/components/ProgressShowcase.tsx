import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CaseStudy } from '../data/caseStudies';
import { useAccessibility } from '../hooks/useAccessibility';
import { scrollByAmount } from '../motion';

// scroll distance that moves the light one point along
const STEP = 260;

interface Props {
    shape: CaseStudy['shape'];
    screens: CaseStudy['screens'];
}

export default function ProgressShowcase({ shape, screens }: Props) {
    const [index, setIndex] = useState(0);
    const [zoomOpen, setZoomOpen] = useState(false);
    const track = useRef<HTMLDivElement>(null);
    const spacer = useRef<HTMLDivElement>(null);
    const { reduceMotion } = useAccessibility();
    const still = reduceMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const last = screens.length - 1;
    const single = last === 0;
    const pinned = !single && !still;
    const current = screens[index];

    // measured, so it still matches when the text size setting zooms the page
    const stepSize = () => (spacer.current ? spacer.current.getBoundingClientRect().height / last : STEP);

    useEffect(() => {
        if (!pinned) return;
        const update = () => {
            const passed = -track.current!.getBoundingClientRect().top;
            setIndex(Math.max(0, Math.min(last, Math.round(passed / stepSize()))));
        };
        // capture, the scroller is <main> on wide screens and the window on small ones
        document.addEventListener('scroll', update, true);
        return () => document.removeEventListener('scroll', update, true);
    }, [last, pinned]);

    const jump = (i: number) => {
        setIndex(i);
        if (pinned && track.current) {
            scrollByAmount(track.current, track.current.getBoundingClientRect().top + i * stepSize());
        }
    };

    const step = (delta: number) => jump((index + delta + screens.length) % screens.length);

    useEffect(() => {
        if (!zoomOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setZoomOpen(false);
            else if (!single && e.key === 'ArrowLeft') setIndex((i) => (i - 1 + screens.length) % screens.length);
            else if (!single && e.key === 'ArrowRight') setIndex((i) => (i + 1) % screens.length);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [zoomOpen, single, screens.length]);

    return (
        <div ref={track}>
            <div className={pinned ? 'cs-stage is-pinned' : 'cs-stage'}>
                <h2 className="cs-heading">Screens</h2>

                {!single && (
                    <div className="cs-line" style={{ gridTemplateColumns: `repeat(${screens.length}, minmax(0, 1fr))` }}>
                        <span className="cs-rail" style={{ left: 50 / screens.length + '%', right: 50 / screens.length + '%' }}
                            aria-hidden="true">
                            <span style={{ width: (index / last) * 100 + '%' }}></span>
                        </span>
                        {screens.map((screen, i) => (
                            <button type="button" key={screen.src} onClick={() => jump(i)}
                                className={i === index ? 'is-current' : i < index ? 'is-lit' : undefined}
                                aria-current={i === index ? 'step' : undefined}>
                                <span className="cs-dot" aria-hidden="true"></span>
                                {screen.tab}
                            </button>
                        ))}
                    </div>
                )}

                <button className={'cs-screen is-' + shape + (single ? ' is-single' : '')} type="button"
                    aria-label={'Enlarge: ' + current.alt} onClick={() => setZoomOpen(true)}>
                    {screens.map((screen, i) => (
                        <img key={screen.src} src={screen.src} alt={i === index ? screen.alt : ''}
                            className={i === index ? 'is-active' : undefined} />
                    ))}
                </button>

                {!single && (
                    <div className="cs-screen-controls">
                        <button type="button" className="cs-step-btn" aria-label="Previous screen" onClick={() => step(-1)}>
                            <i className="bi bi-chevron-left" aria-hidden="true"></i>
                        </button>
                        <p className="cs-caption" aria-live="polite">{current.caption}</p>
                        <button type="button" className="cs-step-btn" aria-label="Next screen" onClick={() => step(1)}>
                            <i className="bi bi-chevron-right" aria-hidden="true"></i>
                        </button>
                    </div>
                )}
            </div>

            {pinned && <div ref={spacer} style={{ height: last * STEP }} aria-hidden="true"></div>}

            {zoomOpen && createPortal(
                <div className="viewer" role="dialog" aria-modal="true" aria-label={current.alt}
                    onClick={(e) => { if (e.target === e.currentTarget) setZoomOpen(false); }}>
                    <button type="button" className="viewer-close" aria-label="Close" onClick={() => setZoomOpen(false)}>
                        <i className="bi bi-x-lg" aria-hidden="true"></i>
                    </button>
                    <div className="viewer-stage" onClick={(e) => { if (e.target === e.currentTarget) setZoomOpen(false); }}>
                        <img src={current.src} alt={current.alt} />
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
