import { useState } from 'react';
import { PROJECTS, type ProjectId } from '../data/projects';
import CreativeGallery from './CreativeGallery';
import LogoTiles from './LogoTiles';
import ProjectDialog from './ProjectDialog';
import ReelCard from './ReelCard';
import ShotScroller from './ShotScroller';
import { asset } from '../asset';

const EARLY: { id: ProjectId; title: string; desc: string; img: string; thumb?: string }[] = [
    { id: 'renaissance', title: 'Renaissance Gallery', desc: 'Paintings and sculptures', img: 'renaissance' },
    { id: 'ipad', title: 'iPad Air Product Page', desc: 'Landing page with hero video', img: 'ipad-air' },
    { id: 'calculator', title: 'Calculator', desc: 'With calculation history', img: 'calculator', thumb: 'thumb-light' },
];

const MAIZE_PHONES = ['maizenex-home', 'maizenex', 'maizenex-results'];

const FILTERS = [
    {
        id: 'web', label: 'Web & Mobile', icon: 'window-stack',
        intro: 'Web and mobile apps, from my capstone to my first websites. Open a card to see the details.',
    },
    { id: 'creative', label: '3D & Creative', icon: 'badge-3d', intro: '3D renders, animations, and other creative work.' },
] as const;

type FilterId = (typeof FILTERS)[number]['id'];

export default function Projects() {
    const [openId, setOpenId] = useState<ProjectId | null>(null);
    const [filter, setFilter] = useState<FilterId>('web');
    const active = FILTERS.find((f) => f.id === filter)!;

    const hit = (id: ProjectId, name: string) => (
        <button className="bento-hit" type="button" aria-label={`Open ${name} details`}
            onClick={() => setOpenId(id)}></button>
    );

    return (
        <section className="section" id="projects">
            <div className="container">
                <header className="page-head">
                    <div>
                        <h2 className="page-title">Things I've built.</h2>
                        <p className="page-sub">{active.intro}</p>
                    </div>
                    <div className="pj-filter" role="group" aria-label="Filter projects">
                        {FILTERS.map((f) => (
                            <button type="button" key={f.id} aria-pressed={filter === f.id}
                                onClick={() => setFilter(f.id)}>
                                <i className={'bi bi-' + f.icon} aria-hidden="true"></i>{f.label}
                            </button>
                        ))}
                    </div>
                </header>

                <div className="bento-wrap pj-wrap">
                    {filter === 'creative' ? <CreativeGallery /> : (
                        <div className="pj-grid">
                            <article className="bento-card pj-maize">
                                <div className="bento-text">
                                    <LogoTiles logos={['kotlin', 'firebase', 'androidstudio']} />
                                    <p className="bento-kicker">Android app · Capstone</p>
                                    <h3 className="bento-title">MaizeNex</h3>
                                    <p className="bento-desc">Detects nitrogen, phosphorus, and potassium deficiencies
                                        from a photo of a corn leaf, then recommends fertilizers.</p>
                                </div>
                                <div className="pj-phones">
                                    {MAIZE_PHONES.map((img) => (
                                        <img className="pj-phone" src={asset(`img/projects/${img}.webp`)} alt="" loading="lazy"
                                            key={img} />
                                    ))}
                                </div>
                                {hit('maizenex', 'MaizeNex')}
                            </article>

                            <article className="bento-card pj-col">
                                <div className="bento-text">
                                    <LogoTiles logos={['bootstrap', 'figma']} />
                                    <p className="bento-kicker">Catering booking site</p>
                                    <h3 className="bento-title">YMZM Catering</h3>
                                    <p className="bento-desc">I designed the booking flow and built the front end,
                                        from packages to a confirmed reservation.</p>
                                </div>
                                <ShotScroller position="scroller-col" shots={PROJECTS.ymzm.gallery} fill />
                                {hit('ymzm', 'YMZM Catering')}
                            </article>

                            <div className="pj-early">
                                {EARLY.map((p) => (
                                    <article className="bento-card bento-row" key={p.id}>
                                        <img className={p.thumb ? 'row-thumb ' + p.thumb : 'row-thumb'}
                                            src={asset(`img/projects/${p.img}.jpg`)} alt="" loading="lazy" />
                                        <div className="row-text">
                                            <p className="bento-kicker">Early project</p>
                                            <h3 className="row-title">{p.title}</h3>
                                            <p className="row-desc">{p.desc}</p>
                                        </div>
                                        <span className="row-arrow"><i className="bi bi-arrow-up-right"></i></span>
                                        {hit(p.id, p.title)}
                                    </article>
                                ))}
                            </div>

                            <article className="bento-card pj-wide">
                                <div className="bento-text">
                                    <LogoTiles logos={['supabase', 'bootstrap']} />
                                    <p className="bento-kicker">Full-stack web app</p>
                                    <h3 className="bento-title">Curra</h3>
                                    <p className="bento-desc">A personal finance tracker with dashboards, budgets, and
                                        shared savings goals.</p>
                                    <div className="bento-chips">
                                        <span>Chart.js</span><span>Supabase</span><span>Row Level Security</span>
                                    </div>
                                </div>
                                <ShotScroller position="scroller-side" shots={PROJECTS.curra.gallery} fill />
                                {hit('curra', 'Curra')}
                            </article>

                            <a className="bento-card pj-github" href="https://github.com/she1028" target="_blank"
                                rel="noopener">
                                <div className="bento-text">
                                    <LogoTiles logos={['github', 'git', 'vscode']} />
                                    <p className="bento-kicker">Repos</p>
                                    <h3 className="bento-title">More on GitHub</h3>
                                    <p className="bento-desc">Code for my school and personal projects.</p>
                                </div>
                                <span className="pj-handle">
                                    @she1028
                                    <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                                </span>
                            </a>

                            <ReelCard onOpen={setOpenId} />
                        </div>
                    )}
                </div>
            </div>

            <ProjectDialog id={openId} onClose={() => setOpenId(null)} />
        </section>
    );
}
