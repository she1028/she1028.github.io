import { useEffect, useRef } from 'react';
import { asset } from '../asset';

interface Props {
    open: boolean;
    onClose: () => void;
}

const RESUME = 'resume/Shella_May_Cuenca_Resume_.pdf';

export default function ResumeDialog({ open, onClose }: Props) {
    const dialog = useRef<HTMLDialogElement>(null);
    const url = asset(RESUME);

    useEffect(() => {
        const el = dialog.current!;
        if (open && !el.open) el.showModal();
    }, [open]);

    const close = () => {
        dialog.current?.close();
        onClose();
    };

    return (
        // clicking the backdrop outside the panel closes it
        <dialog className="project-dialog resume-dialog" ref={dialog} aria-label="Resume"
            onClose={(e) => { if (!e.currentTarget.open) onClose(); }}
            onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
            <div className="resume-bar">
                <h3 className="row-title">Resume</h3>
                <div className="resume-actions">
                    <a className="btn btn-grad p-2" href={url} download="Shella_May_Cuenca_Resume.pdf">
                        <i className="bi bi-download" aria-hidden="true"></i> Download
                    </a>
                    <button className="resume-close" type="button" aria-label="Close" onClick={close}>
                        <i className="bi bi-x-lg" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
            <p className="resume-mobile-note">On some phones, PDFs preview only the first page — tap Download for the full file.</p>
            {/* removed on close so the viewer unloads */}
            {open && <iframe className="resume-frame" src={url} title="Shella May Cuenca resume (PDF)" />}
        </dialog>
    );
}
