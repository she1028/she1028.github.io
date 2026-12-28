import { EXPLORE_ITEMS } from '../data/home';
import { CERTIFICATES } from '../data/journey';
import { PROJECTS } from '../data/projects';
import ShotScroller from './ShotScroller';

function CardHead({ icon, title, desc }: { icon: string; title: string; desc?: string }) {
    return (
        <div className="home-card-head">
            <span className="home-card-icon"><i className={'bi bi-' + icon} aria-hidden="true"></i></span>
            <h3>{title}</h3>
            {desc && <p>{desc}</p>}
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
                        desc="From interface design to working applications." />
                    <ShotScroller position="scroller-home" shots={PROJECTS.curra.gallery}
                        caption="Featuring Curra, a financial tracker web application" />
                </a>

                <a className="home-card home-card-span2" href="#journey">
                    <CardHead icon="trophy" title="Journey" />
                    <ul className="home-awards">
                        {CERTIFICATES.map((cert) => (
                            <li key={cert.title}>
                                <strong>{cert.title}</strong>
                                <span>{cert.date.split(' ').pop()}</span>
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

            <nav className="home-explore" aria-label="Explore portfolio">
                <div className="explore-head">
                    <span className="explore-range">01–05</span>
                    <span className="explore-kicker">Explore</span>
                    <span className="explore-rule" aria-hidden="true"></span>
                </div>
                <ol className="explore-list">
                    {EXPLORE_ITEMS.map((item) => (
                        <li key={item.href}>
                            <a className="explore-item" href={item.href}>
                                <span className="explore-node" aria-hidden="true"></span>
                                <span className="explore-copy">
                                    <span className="explore-meta">{item.num} {item.label}</span>
                                    <strong className="explore-title">{item.title}</strong>
                                    <span className="explore-desc">{item.desc}</span>
                                </span>
                                <i className="bi bi-chevron-right explore-chevron" aria-hidden="true"></i>
                            </a>
                        </li>
                    ))}
                </ol>
            </nav>
        </div>
    );
}
