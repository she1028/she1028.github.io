import { useEffect, useRef } from 'react';
import type { CreativeWork } from '../data/creative';

interface Props {
    work: CreativeWork | null;
    onClose: () => void;
}

export default function VideoDialog({ work, onClose }: Props) {
    const dialog = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const el = dialog.current!;
        if (work && !el.open) el.showModal();
    }, [work]);

    // the close event can arrive late, so clear the work right away
    const close = () => {
        dialog.current?.close();
        onClose();
    };

    return (
        // clicking the backdrop outside the panel closes it
        <dialog className="project-dialog media-dialog" ref={dialog} aria-label={work?.title}
            // covers the Esc key, ignored if already reopened
            onClose={(e) => { if (!e.currentTarget.open) onClose(); }}
            onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
            <button className="pd-close" type="button" aria-label="Close" onClick={close}>
                <i className="bi bi-x-lg"></i>
            </button>
            {/* removed on close so the video stops */}
            {work && (
                <>
                    {work.type === 'video' ? (
                        <video key={work.src} src={work.src} className={work.blackBg ? 'drop-black' : undefined}
                            controls autoPlay muted loop playsInline />
                    ) : (
                        <img src={work.src} alt={work.title} />
                    )}
                    <div className="media-caption">
                        <p className="bento-kicker">{work.kind}</p>
                        <h3 className="row-title">{work.title}</h3>
                    </div>
                </>
            )}
        </dialog>
    );
}
