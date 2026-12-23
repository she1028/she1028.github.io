import { useState } from 'react';
import { CERTIFICATES } from '../data/journey';
import { MOMENTS } from '../data/moments';
import { asset } from '../asset';

// local files live under the site's base path, filenames may contain spaces
const fileUrl = (path: string) => (/^https?:/.test(path) ? path : encodeURI(asset(path)));

export default function Journey() {
    const [open, setOpen] = useState(0);

    return (
        <section className="section" id="journey">
            <div className="container">
                <div className="text-center">
                    <h2 className="section-title mb-4">Moments &amp; certificates</h2>
                </div>

                <h3 className="journey-label">Moments</h3>
                <div className="moments">
                    {MOMENTS.map((m, i) => {
                        const photo = m.photos?.[0];
                        const total = m.photos?.length ?? 0;
                        const isOpen = i === open;
                        return (
                            <div key={m.title} className={'moment' + (isOpen ? ' is-open' : '')}
                                onMouseEnter={() => setOpen(i)}>
                                {photo
                                    ? <img className="moment-photo" src={asset(photo)} alt="" loading="lazy" />
                                    : <i className="bi bi-geo-alt moment-fallback" aria-hidden="true"></i>}
                                <span className="moment-strip"><span>{m.title}</span></span>
                                <span className="moment-info">
                                    <span className="moment-meta">
                                        {m.date && <span className="moment-date">{m.date}</span>}
                                        <span><i className="bi bi-geo-alt-fill" aria-hidden="true"></i> {m.place}</span>
                                    </span>
                                    <span className="moment-title">{m.title}</span>
                                    {m.desc && <span className="moment-desc">{m.desc}</span>}
                                    {total > 0 && (
                                        <a className="moment-view" href={'#journey/' + m.id}
                                            aria-label={`View ${total} ${total === 1 ? 'photo' : 'photos'} of ${m.title}`}>
                                            {total} {total === 1 ? 'photo' : 'photos'} <span aria-hidden="true">&middot;</span> View photos <i className="bi bi-arrow-right" aria-hidden="true"></i>
                                        </a>
                                    )}
                                </span>
                                {/* covers the folded card, opens it on click or keyboard focus */}
                                <button type="button" className="moment-toggle" aria-expanded={isOpen}
                                    aria-label={m.title} onFocus={() => setOpen(i)} onClick={() => setOpen(i)}></button>
                            </div>
                        );
                    })}
                </div>

                <h3 className="journey-label">Certificates</h3>
                <ul className="certs">
                    {CERTIFICATES.map((c) => (
                        <li className="cert-card" key={c.title}>
                            {c.image && (
                                <a className="cert-image" href={fileUrl(c.link ?? c.image)} target="_blank" rel="noopener noreferrer"
                                    aria-label={'Open the ' + c.title + ' certificate'}>
                                    <img src={fileUrl(c.image)} alt={c.title + ' certificate'} loading="lazy" />
                                </a>
                            )}
                            <div className="cert-body">
                                <span className="cert-date">{c.date}</span>
                                <h4 className="cert-title">{c.title}</h4>
                                <p className="cert-org">{c.org}</p>
                                {c.link && (
                                    <a className="cert-link" href={fileUrl(c.link)} target="_blank" rel="noopener noreferrer">
                                        View certificate <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                                    </a>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
