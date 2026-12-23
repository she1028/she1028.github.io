import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { CreativeWork } from '../data/creative';
import { useAccessibility } from '../hooks/useAccessibility';

interface Props {
    work: CreativeWork | null;
    onClose: () => void;
}

export default function VideoDialog({ work, onClose }: Props) {
    const { reduceMotion } = useAccessibility();
    const still = reduceMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    useEffect(() => {
        if (!work) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [work, onClose]);

    if (!work) return null;

    // rendered on the body using the same full-screen viewer chrome as PhotoViewer
    return createPortal(
        <div className="viewer" role="dialog" aria-modal="true" aria-label={work.title}
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
            <button className="viewer-close" type="button" aria-label="Close" onClick={onClose}>
                <i className="bi bi-x-lg" aria-hidden="true"></i>
            </button>
            <div className="viewer-stage" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
                {work.type === 'video' ? (
                    <video key={work.src} src={work.src} className={work.blackBg ? 'drop-black' : undefined}
                        controls autoPlay={!still} muted loop playsInline />
                ) : (
                    <img src={work.src} alt={work.title} />
                )}
            </div>
            <div className="viewer-caption">
                <p className="bento-kicker">{work.kind}</p>
                <h3>{work.title}</h3>
            </div>
        </div>,
        document.body,
    );
}
