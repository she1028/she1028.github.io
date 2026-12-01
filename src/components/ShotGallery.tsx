import type { Shot } from '../data/projects';
import { useStepper } from '../hooks/useStepper';

export default function ShotGallery({ shots }: { shots: Shot[] }) {
    const { index, setIndex, step, handlers } = useStepper(shots.length);
    const shot = shots[index];
    const single = shots.length < 2;

    return (
        <div className="pd-gallery" {...handlers}>
            <div className="bento-browser pd-browser">
                <div className="browser-dots"><span></span><span></span><span></span></div>
                {/* the key restarts the fade on every picture change */}
                <img className="pd-gallery-img" key={shot.src} src={shot.src} alt={shot.alt} />
            </div>
            <div className="pd-gallery-nav">
                <button className="screen-nav pd-prev" type="button" aria-label="Previous screenshot" hidden={single}
                    onClick={() => step(-1)}><i className="bi bi-chevron-left"></i></button>
                <p className="pd-caption" aria-live="polite">{shot.caption}</p>
                <button className="screen-nav pd-next" type="button" aria-label="Next screenshot" hidden={single}
                    onClick={() => step(1)}><i className="bi bi-chevron-right"></i></button>
            </div>
            <div className="pd-dots" role="tablist" aria-label="Choose a screenshot" hidden={single}>
                {shots.map((s, i) => (
                    <button type="button" role="tab" key={s.src} className={i === index ? 'is-active' : undefined}
                        aria-selected={i === index} aria-label={`Screenshot ${i + 1}: ${s.caption}`}
                        onClick={() => setIndex(i)}></button>
                ))}
            </div>
        </div>
    );
}
