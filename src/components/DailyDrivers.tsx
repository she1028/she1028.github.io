import { TOOLS } from '../data/tools';
import { asset } from '../asset';
import { useAccessibility } from '../hooks/useAccessibility';

// the second copy makes the loop seamless
const COPIES = [false, true];

export default function DailyDrivers() {
    const { reduceMotion } = useAccessibility();
    const still = reduceMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    return (
        <div className="drivers">
            <a className="drivers-label" href="#skills">
                <p className="drivers-kicker">Daily drivers</p>
                <h2>Tools I work with</h2>
            </a>
            {/* with reduced motion the strip stops and can be scrolled sideways, so it needs the keyboard too */}
            <div className="drivers-window" tabIndex={still ? 0 : undefined}
                role={still ? 'region' : undefined} aria-label={still ? 'Tools I work with' : undefined}>
                <div className="drivers-track">
                    {COPIES.map((isCopy) => (
                        <ul className={isCopy ? 'drivers-list is-copy' : 'drivers-list'}
                            aria-hidden={isCopy || undefined} key={String(isCopy)}>
                            {TOOLS.map((tool) => (
                                <li key={tool.logo}>
                                    <img src={asset(`img/tools/${tool.logo}.svg`)} alt=""
                                        className={tool.invert ? 'is-inverted' : undefined} />
                                    {tool.name}
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
        </div>
    );
}
