import { CERTIFICATES } from '../data/journey';
import { MOMENTS } from '../data/moments';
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
                        desc="Android, web and full-stack apps, from a corn-leaf scanner to a personal finance tracker." />
                    <ShotScroller position="scroller-home" shots={PROJECTS.curra.gallery}
                        caption="Featuring Curra, a financial tracker web application" />
                </a>

                <a className="home-card home-card-span2" href="#journey">
                    <CardHead icon="trophy" title="Journey" desc="Moments and certificates." />
                    <ul className="home-awards">
                        {CERTIFICATES.map((cert) => (
                            <li key={cert.title}>
                                <strong>{cert.title}</strong>
                                <span>{cert.org}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="home-moments">
                        <i className="bi bi-geo-alt" aria-hidden="true"></i> {MOMENTS.map((m) => m.title).join(' · ')}
                    </p>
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
