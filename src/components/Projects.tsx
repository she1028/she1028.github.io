import { useLayoutEffect, useRef, useState } from 'react';
import { CURRA_PREVIEW, PROJECTS, type ProjectId } from '../data/projects';
import CreativeGallery from './CreativeGallery';
import ReelCard from './ReelCard';
import ShotScroller from './ShotScroller';
import { asset } from '../asset';

const EARLY: { id: ProjectId; title: string; desc: string; img: string; kicker?: string; thumb?: string }[] = [
    { id: 'renaissance', title: 'Renaissance Gallery', desc: 'Data-driven art gallery', img: 'renaissance' },
    { id: 'ipad', title: 'iPad Air Product Page', desc: 'Landing page with hero video', img: 'ipad-air' },
];

const MAIZE_PHONES = ['maizenex-home', 'maizenex', 'maizenex-results'];

const FILTERS = [
    {
        id: 'web', label: 'Web & Mobile', icon: 'window-stack',
        intro: 'Web and mobile apps, from my capstone to my first websites. Open a card to read its case study.',
    },
    { id: 'creative', label: '3D & Creative', icon: 'badge-3d', intro: '3D renders, animations, and other creative work.' },
] as const;

type FilterId = (typeof FILTERS)[number]['id'];

export default function Projects() {
    const [filter, setFilter] = useState<FilterId>('web');
    const [hasSwitched, setHasSwitched] = useState(false);
    const group = useRef<HTMLDivElement>(null);
    // the sliding pill follows the pressed button via GPU clip-path
    const [pill, setPill] = useState<{ left: number; right: number } | null>(null);

    useLayoutEffect(() => {
        const el = group.current!;
        const place = () => {
            const btn = el.querySelector<HTMLElement>('button[aria-pressed="true"]');
            if (btn) {
                const trackW = Math.max(0, el.clientWidth - 6);
                const left = Math.max(0, btn.offsetLeft - 3);
                const right = Math.max(0, trackW - (left + btn.offsetWidth));
                setPill({ left, right });
            }
        };
        place();
        const watch = new ResizeObserver(place);
        watch.observe(el);
        return () => watch.disconnect();
    }, [filter]);

    const switchFilter = (id: FilterId) => {
        if (id === filter) return;
        setHasSwitched(true);
        setFilter(id);
    };
    // restore with the page-sub line below
    // const active = FILTERS.find((f) => f.id === filter)!;

    const hit = (id: ProjectId, name: string) => (
        <a className="bento-hit" href={'#projects/' + id} aria-label={`Open ${name} case study`}></a>
    );

    return (
        <section className="section" id="projects">
            <div className="container">
                <header className="page-head">
                    <div>
                        <h2 className="page-title">Things I've built.</h2>
                        {/* <p className="page-sub">{active.intro}</p> */}
                    </div>
                    <div className={pill ? 'pj-filter has-pill' : 'pj-filter'} role="group" aria-label="Filter projects"
                        ref={group}>
                        {pill && (
                            <span className="pj-pill" aria-hidden="true"
                                style={{ clipPath: `inset(0 ${pill.right}px 0 ${pill.left}px round 999px)` }}></span>
                        )}
                        {FILTERS.map((f) => (
                            <button type="button" key={f.id} aria-pressed={filter === f.id}
                                onClick={() => switchFilter(f.id)}>
                                <i className={'bi bi-' + f.icon} aria-hidden="true"></i>{f.label}
                            </button>
                        ))}
                    </div>
                </header>

                <div className={hasSwitched ? 'bento-wrap pj-wrap is-switching' : 'bento-wrap pj-wrap'} key={filter}>
                    {filter === 'creative' ? <CreativeGallery /> : (
                        <div className="pj-grid">
                            <article className="bento-card pj-maize">
                                <div className="bento-text">
                                    <h3 className="bento-title">MaizeNex · Capstone</h3>
                                    {/* <p className="bento-kicker">Android app · Capstone</p> */}
                                    <p className="bento-desc">A mobile decision support system designed to support corn farmers</p>
                                </div>
                                <div className="pj-phones">
                                    {MAIZE_PHONES.map((img) => (
                                        <img className="pj-phone" src={asset(`img/projects/maizenex/${img}.webp`)} alt="" loading="lazy"
                                            decoding="async" key={img} />
                                    ))}
                                </div>
                                {hit('maizenex', 'MaizeNex')}
                            </article>

                            <article className="bento-card pj-col">
                                <div className="bento-text">
                                    <h3 className="bento-title">YMZM Catering</h3>
                                    <p className="bento-kicker">Catering booking site · Team project</p>
                                    <p className="bento-desc">Co-designed the booking flow and built the front end for a team catering and rentals site.</p>
                                </div>
                                <ShotScroller position="scroller-col" shots={PROJECTS.ymzm.gallery} fill />
                                {hit('ymzm', 'YMZM Catering')}
                            </article>

                            <div className="pj-early">
                                {EARLY.map((p) => (
                                    <article className="bento-card bento-row" key={p.id}>
                                        <img className={p.thumb ? 'row-thumb ' + p.thumb : 'row-thumb'}
                                            src={asset(`img/projects/${p.id}/${p.img}.webp`)} alt="" loading="lazy" decoding="async" />
                                        <div className="row-text">
                                            <h3 className="row-title">{p.title}</h3>
                                            <p className="bento-kicker">{p.kicker ?? 'Early project'}</p>
                                            <p className="row-desc">{p.desc}</p>
                                        </div>
                                        <span className="row-arrow"><i className="bi bi-arrow-up-right"></i></span>
                                        {hit(p.id, p.title)}
                                    </article>
                                ))}
                            </div>

                            <article className="bento-card pj-wide">
                                <div className="bento-text">
                                    <h3 className="bento-title">Curra · Full Stack</h3>
                                    {/* <p className="bento-kicker">Full-stack web app</p> */}
                                    <p className="bento-desc">Personal project finance tracker</p>
                                </div>
                                <ShotScroller position="scroller-side" shots={CURRA_PREVIEW} fill />
                                {hit('curra', 'Curra')}
                            </article>

                            <ReelCard />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
