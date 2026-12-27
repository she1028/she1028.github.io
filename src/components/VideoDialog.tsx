import { useRef } from 'react';
import { createPortal } from 'react-dom';
import type { CreativeWork } from '../data/creative';
import { useReducedMotion } from '../hooks/useAccessibility';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface Props {
    work: CreativeWork | null;
    onClose: () => void;
}

export default function VideoDialog({ work, onClose }: Props) {
    const still = useReducedMotion();
    const viewerRef = useRef<HTMLDivElement>(null);

    useFocusTrap(Boolean(work), viewerRef, onClose);

    if (!work) return null;

    // rendered on the body using the same full-screen viewer chrome as PhotoViewer
    return createPortal(
        <div className="viewer" ref={viewerRef} role="dialog" aria-modal="true" tabIndex={-1}
            aria-label={work.title}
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
