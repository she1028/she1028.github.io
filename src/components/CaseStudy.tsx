import { useEffect, useRef, useState } from 'react';
import { CASE_ORDER, CASE_STUDIES } from '../data/caseStudies';
import { PROJECTS, type ProjectId } from '../data/projects';
import { scrollByAmount } from '../motion';
import ProgressShowcase from './ProgressShowcase';

const SECTIONS = [
    { id: 'cs-overview', label: 'Overview' },
    { id: 'cs-role', label: 'What I did' },
    { id: 'cs-screens', label: 'Screens' },
    { id: 'cs-reflection', label: 'Reflection' },
];

export default function CaseStudy({ id }: { id: ProjectId }) {
    const study = CASE_STUDIES[id];
    const project = PROJECTS[id];
    const next = CASE_ORDER[CASE_ORDER.indexOf(id) + 1];
    const root = useRef<HTMLElement>(null);
    const [active, setActive] = useState(SECTIONS[0].id);
    // set while a clicked section is still scrolling into place
    const jumping = useRef(0);

    const section = (name: string) => root.current!.querySelector<HTMLElement>('#' + name)!;

    // the last section whose heading passed the top is the current one
    useEffect(() => {
        // the highlight holds on the clicked section until the scrolling goes quiet
        const hold = () => {
            clearTimeout(jumping.current);
            jumping.current = window.setTimeout(() => (jumping.current = 0), 200);
        };
        // scrolling by hand takes over right away
        const release = () => {
            clearTimeout(jumping.current);
            jumping.current = 0;
        };
        const update = () => {
            if (jumping.current) return hold();
            let found = SECTIONS[0].id;
            SECTIONS.forEach(({ id: name }) => {
                if (section(name).getBoundingClientRect().top <= 160) found = name;
            });
            // the last section is too short to reach the top
            if (root.current!.getBoundingClientRect().bottom <= window.innerHeight + 4) found = SECTIONS.at(-1)!.id;
            setActive(found);
        };
        document.addEventListener('scroll', update, true);
        document.addEventListener('wheel', release, { passive: true });
        document.addEventListener('touchstart', release, { passive: true });
        return () => {
            release();
            document.removeEventListener('scroll', update, true);
            document.removeEventListener('wheel', release);
            document.removeEventListener('touchstart', release);
        };
    }, []);

    // buttons, not anchors, because the url hash picks the page
    const goTo = (name: string) => {
        const el = section(name);
        setActive(name);
        clearTimeout(jumping.current);
        // long enough for the first scroll event to arrive
        jumping.current = window.setTimeout(() => (jumping.current = 0), 600);
        scrollByAmount(el, el.getBoundingClientRect().top - 24);
    };

    return (
        <article className="case" ref={root}>
            <header className="cs-side">
                <a className="cs-back" href="#projects"><i className="bi bi-arrow-left" aria-hidden="true"></i>All projects</a>
                <h1 className="cs-title">{study.name}</h1>
                <p className="cs-role">{project.role}</p>
                <p className="cs-tagline">{study.tagline}</p>
                <ul className="cs-tags" aria-label="Built with">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <nav className="cs-nav" aria-label="Case study sections">
                    {SECTIONS.map((s) => (
                        <button type="button" key={s.id} onClick={() => goTo(s.id)}
                            aria-current={active === s.id ? 'true' : undefined}>
                            <span aria-hidden="true"></span>{s.label}
                        </button>
                    ))}
                </nav>
                <div className="cs-links">
                    {project.links.map((link) => (
                        <a href={link.href} target="_blank" rel="noopener" key={link.href}>
                            <i className={'bi bi-' + link.icon} aria-hidden="true"></i>{link.label}
                        </a>
                    ))}
                    {project.note && <span>{project.note}</span>}
                </div>
            </header>

            <div className="cs-body">
                <section id="cs-overview">
                    <h2 className="cs-heading">Overview</h2>
                    {study.overview.map((text) => <p key={text}>{text}</p>)}
                </section>

                <section id="cs-role">
                    <h2 className="cs-heading">What I did</h2>
                    <h3>The problem</h3>
                    <p>{study.problem}</p>
                    <h3>My role</h3>
                    <p>{study.role}</p>
                    <h3>My approach</h3>
                    {study.approach.map((text) => <p key={text}>{text}</p>)}
                    {study.challenges && (
                        <>
                            <h3>Challenges</h3>
                            {study.challenges.map((c) => (
                                <div className="cs-challenge" key={c.title}>
                                    <h4>{c.title}</h4>
                                    <p><strong>Problem:</strong> {c.problem}</p>
                                    <p><strong>What I did:</strong> {c.fix}</p>
                                </div>
                            ))}
                        </>
                    )}
                    <h3>The result</h3>
                    <p>{study.result}</p>
                </section>

                <section id="cs-screens">
                    <ProgressShowcase shape={study.shape} screens={study.screens} />
                </section>

                <section id="cs-reflection">
                    <h2 className="cs-heading">Reflection <span className="cs-draft">Draft</span></h2>
                    <h3>What I learned</h3>
                    <p>{study.reflection.learned}</p>
                    <h3>What I would improve next</h3>
                    <p>{study.reflection.next}</p>
                </section>

                <a className="cs-next" href={next ? '#projects/' + next : '#projects'}>
                    <span>{next ? 'Next case study: ' + CASE_STUDIES[next].name : 'Back to all projects'}</span>
                    <i className="bi bi-arrow-right" aria-hidden="true"></i>
                </a>
            </div>
        </article>
    );
}
