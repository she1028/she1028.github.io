import { useEffect, useRef, useState } from 'react';
import { CREATIVE_WORKS, type CreativeWork } from '../data/creative';
import { useReducedMotion } from '../hooks/useAccessibility';
import VideoDialog from './VideoDialog';

export default function CreativeGallery() {
    const [open, setOpen] = useState<CreativeWork | null>(null);
    const reduced = useReducedMotion();
    const boxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        boxRef.current?.querySelectorAll('video').forEach((video) => {
            if (reduced) video.pause();
            else video.play().catch(() => {});
        });
    }, [reduced]);

    return (
        <>
            <div className="creative-box" ref={boxRef}>
                {CREATIVE_WORKS.map((work) => (
                    <button type="button" className="creative-card" key={work.src} onClick={() => setOpen(work)}
                        aria-label={`Open ${work.title}`}>
                        <span className="creative-thumb">
                            {work.type === 'video' ? (
                                <video src={work.src} className={work.blackBg ? 'drop-black' : undefined}
                                    autoPlay={!reduced} muted loop playsInline />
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
