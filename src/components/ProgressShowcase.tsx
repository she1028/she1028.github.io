import { useEffect, useRef, useState } from 'react';
import type { CaseStudy } from '../data/caseStudies';
import { scrollByAmount } from '../motion';

// scroll distance that moves the light one point along
const STEP = 400;

interface Props {
    shape: CaseStudy['shape'];
    screens: CaseStudy['screens'];
}

export default function ProgressShowcase({ shape, screens }: Props) {
    const [index, setIndex] = useState(0);
    const track = useRef<HTMLDivElement>(null);
    const spacer = useRef<HTMLDivElement>(null);
    const zoom = useRef<HTMLDialogElement>(null);
    const last = screens.length - 1;
    const single = last === 0;
    const current = screens[index];

    // measured, so it still matches when the text size setting zooms the page
    const stepSize = () => spacer.current!.getBoundingClientRect().height / last;

    useEffect(() => {
        if (single) return;
        const update = () => {
            const passed = -track.current!.getBoundingClientRect().top;
            setIndex(Math.max(0, Math.min(last, Math.round(passed / stepSize()))));
        };
        // capture, the scroller is <main> on wide screens and the window on small ones
        document.addEventListener('scroll', update, true);
        return () => document.removeEventListener('scroll', update, true);
    }, [last, single]);

    const jump = (i: number) => {
        setIndex(i);
        scrollByAmount(track.current!, track.current!.getBoundingClientRect().top + i * stepSize());
    };

    return (
        <div ref={track}>
            <div className={single ? 'cs-stage' : 'cs-stage is-pinned'}>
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
                    aria-label={'Enlarge: ' + current.alt} onClick={() => zoom.current!.showModal()}>
                    {screens.map((screen, i) => (
                        <img key={screen.src} src={screen.src} alt={i === index ? screen.alt : ''}
                            className={i === index ? 'is-active' : undefined} />
                    ))}
                </button>

                {!single && <p className="cs-caption" aria-live="polite">{current.caption}</p>}
            </div>

            {!single && <div ref={spacer} style={{ height: last * STEP }} aria-hidden="true"></div>}

            {/* any click closes it, Esc works too */}
            <dialog className="cs-zoom" ref={zoom} aria-label={current.alt} onClick={() => zoom.current!.close()}>
                <img src={current.src} alt={current.alt} />
                <button type="button">Close</button>
            </dialog>
        </div>
    );
}
