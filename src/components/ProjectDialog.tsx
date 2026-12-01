import { useEffect, useRef } from 'react';
import { PROJECTS, type ProjectId } from '../data/projects';
import PhoneShowcase from './PhoneShowcase';
import ShotGallery from './ShotGallery';

interface Props {
    id: ProjectId | null;
    onClose: () => void;
}

export default function ProjectDialog({ id, onClose }: Props) {
    const dialog = useRef<HTMLDialogElement>(null);
    const project = id ? PROJECTS[id] : null;

    useEffect(() => {
        const el = dialog.current!;
        if (!id || el.open) return;
        el.showModal();
        el.scrollTop = 0;
    }, [id]);

    // the close event can arrive late, so clear the project right away
    const close = () => {
        dialog.current?.close();
        onClose();
    };

    return (
        // clicking the backdrop outside the panel closes it
        <dialog className="project-dialog" ref={dialog} aria-labelledby="pdTitle"
            // covers the Esc key, ignored if already reopened
            onClose={(e) => { if (!e.currentTarget.open) onClose(); }}
            onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
            <button className="pd-close" type="button" aria-label="Close" onClick={close}>
                <i className="bi bi-x-lg"></i>
            </button>
            {project && (
                <div className="pd-grid">
                    <div className="pd-media">
                        {project.showcase ? <PhoneShowcase />
                            : project.gallery?.length ? <ShotGallery key={id} shots={project.gallery} />
                                : <img className="pd-img" src={project.img} alt={project.alt} />}
                    </div>
                    <div className="pd-body">
                        <p className="pd-kind">{project.kind}</p>
                        <h3 className="pd-title" id="pdTitle">{project.title}</h3>
                        <p className="pd-role">{project.role}</p>
                        <p className="pd-desc">{project.desc}</p>
                        <ul className="pd-points" hidden={project.points.length === 0}>
                            {project.points.map((point) => (
                                <li key={point}><i className="bi bi-check2"></i><span>{point}</span></li>
                            ))}
                        </ul>
                        <div className="pd-tags">
                            {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                        </div>
                        <div className="pd-links">
                            {project.links.map((link) => (
                                <a href={link.href} target="_blank" rel="noopener" key={link.href}>
                                    <i className={'bi bi-' + link.icon}></i>{link.label}
                                </a>
                            ))}
                            {project.note && <span className="pd-note">{project.note}</span>}
                        </div>
                    </div>
                </div>
            )}
        </dialog>
    );
}
