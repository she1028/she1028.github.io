import { useState } from 'react';
import { CREATIVE_WORKS, type CreativeWork } from '../data/creative';
import VideoDialog from './VideoDialog';

export default function CreativeGallery() {
    const [open, setOpen] = useState<CreativeWork | null>(null);

    return (
        <>
            <div className="creative-box">
                {CREATIVE_WORKS.map((work) => (
                    <button type="button" className="creative-card" key={work.src} onClick={() => setOpen(work)}
                        aria-label={`Open ${work.title}`}>
                        <span className="creative-thumb">
                            {work.type === 'video' ? (
                                <video src={work.src} className={work.blackBg ? 'drop-black' : undefined}
                                    autoPlay muted loop playsInline />
                            ) : (
                                <img src={work.src} alt="" loading="lazy" />
                            )}
                            {work.type === 'video' && <i className="bi bi-play-fill"></i>}
                        </span>
                        <span className="creative-title">{work.title}</span>
                    </button>
                ))}
            </div>

            <VideoDialog work={open} onClose={() => setOpen(null)} />
        </>
    );
}
