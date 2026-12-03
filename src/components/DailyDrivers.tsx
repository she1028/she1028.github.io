import { TOOLS } from '../data/tools';
import { asset } from '../asset';

// the second copy makes the loop seamless
const COPIES = [false, true];

export default function DailyDrivers() {
    return (
        <div className="drivers">
            <a className="drivers-label" href="#skills">
                <p className="drivers-kicker">Daily drivers</p>
                <h2>Tools I work with</h2>
            </a>
            <div className="drivers-window">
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
