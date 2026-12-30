import type { Shot } from '../data/projects';

interface Props {
    position: string;
    shots?: Shot[];
    // takes its height from the card instead of a fixed --view-h
    fill?: boolean;
    // fades in over the bottom of the screenshots while they are hovered
    caption?: string;
}

// the screenshots listed twice so the scroll loops upward with no jump
const COPIES = [false, true];

// separate browser windows that scroll upward while the card is hovered
export default function ShotScroller({ position, shots = [], fill = false, caption }: Props) {
    return (
        <div className={'shot-scroller ' + position + (fill ? ' is-fill' : '')}>
            <div className="scroll-strip">
                {COPIES.map((isCopy) => (
                    <div className="shot-set" aria-hidden={isCopy || undefined} key={String(isCopy)}>
                        {shots.map((shot) => (
                            <div className="shot-frame" key={shot.src}>
                                <div className="browser-dots"><span></span><span></span><span></span></div>
                                <img src={shot.src} alt="" loading="lazy" decoding="async" />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
            {caption && <p className="shot-caption">{caption}</p>}
        </div>
    );
}
