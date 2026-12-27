import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { Moment } from '../data/moments';
import { asset } from '../asset';
import { useFocusTrap } from '../hooks/useFocusTrap';

// one photo full screen, its own page (#journey/<moment>/<number>), not a popup
export default function PhotoViewer({ moment, photo }: { moment: Moment; photo: number }) {
    const photos = moment.photos ?? [];
    const total = photos.length;
    const base = '#journey/' + moment.id;
    const prev = (photo - 2 + total) % total + 1;
    const next = photo % total + 1;
    const viewerRef = useRef<HTMLElement>(null);

    // moving between photos replaces the history entry, so Back returns to the photos page
    const go = (n: number) => window.location.replace(`${base}/${n}`);

    useFocusTrap(true, viewerRef, () => { window.location.hash = base; });

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft' && total > 1) window.location.replace(`${base}/${prev}`);
            else if (e.key === 'ArrowRight' && total > 1) window.location.replace(`${base}/${next}`);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [base, prev, next, total]);

    const step = (n: number) => (e: React.MouseEvent) => {
        e.preventDefault();
        go(n);
    };

    // rendered on the body, so the sidebar and the text size zoom of the pages can't affect it
    return createPortal(
        <article className="viewer" ref={viewerRef} role="dialog" aria-modal="true" tabIndex={-1}
            aria-label={`${moment.title}, photo ${photo} of ${total}`}>
            <a className="viewer-close" href={base} aria-label="Close photo">
                <i className="bi bi-x-lg" aria-hidden="true"></i>
            </a>
            <p className="visually-hidden" aria-live="polite">Photo {photo} of {total}</p>

            <div className="viewer-stage">
                <img key={photo} src={asset(photos[photo - 1])} alt={`${moment.title}, photo ${photo}`} />
                {total > 1 && (
                    <>
                        <a className="viewer-nav is-prev" href={`${base}/${prev}`} aria-label="Previous photo" onClick={step(prev)}>
                            <i className="bi bi-chevron-left" aria-hidden="true"></i>
                        </a>
                        <a className="viewer-nav is-next" href={`${base}/${next}`} aria-label="Next photo" onClick={step(next)}>
                            <i className="bi bi-chevron-right" aria-hidden="true"></i>
                        </a>
                    </>
                )}
            </div>

            {total > 1 && (
                <nav className="viewer-thumbs" aria-label="Photos">
                    {photos.map((p, i) => (
                        <a key={p} href={`${base}/${i + 1}`} onClick={step(i + 1)}
                            aria-label={`Photo ${i + 1}`} aria-current={i + 1 === photo ? 'true' : undefined}>
                            <img src={asset(p)} alt="" />
                        </a>
                    ))}
                </nav>
            )}
        </article>,
        document.body,
    );
}
