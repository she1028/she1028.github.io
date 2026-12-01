import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useStepper } from '../hooks/useStepper';
import { reduceMotion, reflow } from '../motion';
import { asset } from '../asset';

const SLIDE_MS = 4000;

const SCREENS = [
    { tab: 'Welcome', img: 'maizenex', caption: 'Welcome screen with language switcher', alt: 'MaizeNex welcome screen with Create Account and Log In buttons' },
    { tab: 'Home', img: 'maizenex-home', caption: 'Home: live weather, quick leaf scan, and recent scans', alt: 'MaizeNex home screen with a weather card and recent scans' },
    { tab: 'Results', img: 'maizenex-results', caption: 'Field assessment: multi-sample results with severity', alt: 'MaizeNex assessment results with two leaf samples and severity rated Severe' },
    { tab: 'Community', img: 'maizenex-community', caption: 'Community feed with sensitive-photo blur', alt: 'MaizeNex community feed with a blurred sensitive photo' },
    { tab: 'Facts', img: 'maizenex-facts', caption: 'Facts: articles on corn care and nutrient deficiencies', alt: 'MaizeNex facts screen listing articles about corn care' },
];

export default function PhoneShowcase() {
    const { index, setIndex, step, handlers } = useStepper(SCREENS.length);
    const [hovering, setHovering] = useState(false);
    const [onScreen, setOnScreen] = useState(true);
    const [pageHidden, setPageHidden] = useState(document.hidden);
    const root = useRef<HTMLDivElement>(null);

    // only autoplay while the showcase is on screen
    useEffect(() => {
        const onVisibility = () => setPageHidden(document.hidden);
        document.addEventListener('visibilitychange', onVisibility);
        const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.4 });
        observer.observe(root.current!);
        return () => {
            document.removeEventListener('visibilitychange', onVisibility);
            observer.disconnect();
        };
    }, []);

    useLayoutEffect(() => {
        const el = root.current!;
        el.classList.remove('is-playing');
        if (reduceMotion || hovering || !onScreen || pageHidden) return;
        // restart the tab progress bar
        reflow(el);
        el.classList.add('is-playing');
        const timer = setTimeout(() => step(1), SLIDE_MS);
        return () => clearTimeout(timer);
    }, [index, hovering, onScreen, pageHidden, step]);

    return (
        <div className="phone-showcase" ref={root} tabIndex={0} role="region" aria-roledescription="carousel"
            aria-label="MaizeNex app screens" style={{ '--slide-ms': SLIDE_MS + 'ms' } as CSSProperties}
            {...handlers}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            onFocus={() => setHovering(true)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHovering(false); }}>
            <div className="phone-stage">
                <button className="screen-nav prev" type="button" aria-label="Previous screen" onClick={() => step(-1)}>
                    <i className="bi bi-chevron-left"></i>
                </button>
                <div className="phone-frame">
                    <div className="phone-notch"></div>
                    <div className="phone-screen has-shot">
                        {SCREENS.map((screen, i) => (
                            <img className={i === index ? 'app-screen is-active' : 'app-screen'} key={screen.img}
                                src={asset(`img/projects/${screen.img}.webp`)} loading="lazy" alt={screen.alt} />
                        ))}
                    </div>
                </div>
                <button className="screen-nav next" type="button" aria-label="Next screen" onClick={() => step(1)}>
                    <i className="bi bi-chevron-right"></i>
                </button>
            </div>
            <p className="screen-caption" aria-live="polite">{SCREENS[index].caption}</p>
            <div className="screen-tabs" role="tablist" aria-label="Choose a screen">
                {SCREENS.map((screen, i) => (
                    <button type="button" role="tab" key={screen.tab} className={i === index ? 'is-active' : undefined}
                        aria-selected={i === index} onClick={() => setIndex(i)}>{screen.tab}</button>
                ))}
            </div>
        </div>
    );
}
