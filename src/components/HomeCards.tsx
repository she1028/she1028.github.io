import type { CSSProperties } from 'react';
import { JOURNEY } from '../data/journey';
import { PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';
import ShotScroller from './ShotScroller';
import { asset } from '../asset';

// honors and certificates only, newest first
const AWARDS = JOURNEY.filter((m) => m.icon === 'trophy-fill' || m.icon === 'patch-check-fill').reverse();

// every skill with its group icon, dealt into two rows
const SKILL_PILLS = SKILL_GROUPS.flatMap((g) => g.skills.map((name) => ({ name, icon: g.icon })));
const SKILL_ROWS = [0, 1].map((row) => SKILL_PILLS.filter((_, i) => i % 2 === row));

// logos that circle the rocket on hover, files in public/img/tools/
const ORBIT = ['figma', 'vscode', 'github', 'androidstudio', 'kotlin', 'firebase', 'supabase', 'bootstrap'];

// each logo gets its spot on the ring
const orbitStyle = (i: number) => {
    const angle = (i / ORBIT.length) * 2 * Math.PI;
    return { '--x': Math.cos(angle), '--y': Math.sin(angle), '--delay': i * 30 + 'ms' } as CSSProperties;
};

function CardHead({ icon, title, desc }: { icon: string; title: string; desc: string }) {
    return (
        <div className="home-card-head">
            <span className="home-card-icon"><i className={'bi bi-' + icon} aria-hidden="true"></i></span>
            <h3>{title}</h3>
            <p>{desc}</p>
            <i className="bi bi-arrow-up-right home-arrow" aria-hidden="true"></i>
        </div>
    );
}

export default function HomeCards() {
    return (
        <div className="bento-wrap">
            <div className="home-grid">
                <a className="home-card home-card-wide" href="#projects">
                    <CardHead icon="folder2-open" title="Projects"
                        desc="Web and mobile apps, from my MaizeNex capstone to a finance tracker and a booking site." />
                    <ShotScroller position="scroller-home" shots={PROJECTS.curra.gallery} />
                </a>

                <a className="home-card" href="#skills">
                    <CardHead icon="stack" title="Skills" desc="What I build with." />
                    <span className="skill-rows" aria-hidden="true">
                        {SKILL_ROWS.map((skills, row) => (
                            <span className="skill-row" key={row}>
                                <span className={row ? 'skill-track is-reverse' : 'skill-track'}>
                                    {/* listed twice so the loop has no gap */}
                                    {[...skills, ...skills].map((skill, i) => (
                                        <span className="skill-pill" key={i}>
                                            <i className={'bi bi-' + skill.icon}></i>
                                            {skill.name}
                                        </span>
                                    ))}
                                </span>
                            </span>
                        ))}
                    </span>
                </a>

                <a className="home-card home-focus" href="#about">
                    <CardHead icon="rocket-takeoff" title="Focus" desc="Aspiring Front-End Developer. UI/UX Designer." />
                    <span className="home-orbit" aria-hidden="true">
                        <span className="home-orb"><i className="bi bi-rocket-takeoff"></i></span>
                        {ORBIT.map((logo, i) => (
                            <span className="orbit-tile" style={orbitStyle(i)} key={logo}>
                                <img src={asset(`img/tools/${logo}.svg`)} alt="" />
                            </span>
                        ))}
                    </span>
                    <span className="home-pill">Front-End · UI/UX</span>
                </a>

                <a className="home-card" href="#journey">
                    <CardHead icon="trophy" title="Journey" desc="Honors and certificates so far." />
                    <ul className="home-awards">
                        {AWARDS.map((award) => (
                            <li key={award.title}>
                                <strong>{award.title}</strong>
                                <span>{award.org}</span>
                            </li>
                        ))}
                    </ul>
                </a>

                <a className="home-card" href="#contact">
                    <CardHead icon="envelope" title="Contact" desc="Looking for a 500-hour OJT / internship." />
                    <div className="home-note">
                        <p><i className="bi bi-geo-alt" aria-hidden="true"></i> Malvar, Batangas</p>
                        <p><i className="bi bi-laptop" aria-hidden="true"></i> On-site, hybrid, or remote</p>
                        <p className="home-note-link">Get in touch <i className="bi bi-arrow-right" aria-hidden="true"></i></p>
                    </div>
                </a>
            </div>
        </div>
    );
}
