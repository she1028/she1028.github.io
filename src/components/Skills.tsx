import { CERTIFICATE_COUNT } from '../data/journey';
import { PROJECTS } from '../data/projects';
import { LEARNING, SKILL_COUNT, SKILL_GROUPS, type SkillGroup } from '../data/skills';
import { useCountUp } from '../hooks/useCountUp';
import LogoTiles from './LogoTiles';
import { asset } from '../asset';

const STATS = [
    { count: Object.keys(PROJECTS).length, name: 'Projects' },
    { count: SKILL_COUNT, name: 'Technologies' },
    { count: CERTIFICATE_COUNT, name: 'Certificates' },
];

const group = (id: string) => SKILL_GROUPS.find((g) => g.id === id)!;

function Stat({ count, name }: { count: number; name: string }) {
    const [value, ref] = useCountUp<HTMLSpanElement>(count);
    return (
        <div className="sk-stat">
            <span className="sk-stat-count" ref={ref}>{value}</span>
            <span className="sk-stat-name">{name}</span>
        </div>
    );
}

function CardHead({ g, count = true }: { g: Pick<SkillGroup, 'title' | 'icon' | 'skills'>; count?: boolean }) {
    return (
        <div className="sk-head">
            <span className="sk-icon"><i className={'bi bi-' + g.icon} aria-hidden="true"></i></span>
            <h3>{g.title}</h3>
            {count && <span className="sk-count">{g.skills.length} skills</span>}
        </div>
    );
}

function Chips({ g }: { g: SkillGroup }) {
    return (
        <ul className="sk-chips">
            {g.skills.map((skill) => (
                <li className="sk-chip" key={skill}>
                    {g.logos?.[skill] && <img src={asset(`img/tools/${g.logos[skill]}.svg`)} alt="" />}
                    {skill}
                </li>
            ))}
        </ul>
    );
}

// chips with an optional note under them
function GroupCard({ id }: { id: string }) {
    const g = group(id);
    return (
        <section className={'bento-card sk-card sk-' + id} aria-label={g.title}>
            <CardHead g={g} />
            {g.apps && (
                <div className="sk-apps">
                    <LogoTiles logos={g.apps} />
                    <span>{g.note}</span>
                </div>
            )}
            <Chips g={g} />
            {g.note && !g.apps && <p className="sk-note">{g.note}</p>}
        </section>
    );
}

export default function Skills() {
    const languages = group('languages');

    return (
        <section className="section" id="skills">
            <div className="container">
                <header className="page-head">
                    <div>
                        <h2 className="page-title">What I work with.</h2>
                        <p className="page-sub">Front-end first, with the mobile, data and design skills to ship whole apps.</p>
                    </div>
                    <div className="sk-stats">
                        {STATS.map((stat) => <Stat {...stat} key={stat.name} />)}
                    </div>
                </header>

                <div className="sk-wrap">
                    <div className="sk-grid">
                        <GroupCard id="front" />
                        <GroupCard id="mobile" />

                        <section className="bento-card sk-card sk-learning" aria-label="Learning now">
                            <CardHead g={{ title: 'Learning now', icon: 'lightning-charge-fill', skills: [] }}
                                count={false} />
                            <ul className="sk-list">
                                {LEARNING.map((item) => (
                                    <li key={item.name}>
                                        <span className="sk-list-icon" aria-hidden="true">
                                            {item.name === 'React' ? (
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                                                    stroke="currentColor" strokeWidth="1.6">
                                                    <ellipse cx="12" cy="12" rx="10" ry="4" />
                                                    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
                                                    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
                                                    <circle cx="12" cy="12" r="1.6" fill="currentColor" />
                                                </svg>
                                            ) : 'JS'}
                                        </span>
                                        <span className="sk-list-text">
                                            <strong>{item.name}</strong>
                                            <span>{item.note}</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <GroupCard id="backend" />
                        <GroupCard id="ai" />

                        <section className="bento-card sk-card sk-languages" aria-label={languages.title}>
                            <CardHead g={languages} />
                            <ul className="sk-tiles">
                                {languages.skills.map((skill) => (
                                    <li key={skill}>
                                        <strong>{skill}</strong>
                                        <span>{languages.details?.[skill]}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>
                </div>
            </div>
        </section>
    );
}
