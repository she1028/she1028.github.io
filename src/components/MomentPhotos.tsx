import type { Moment } from '../data/moments';
import { asset } from '../asset';

// the photos page of one moment, opened from "View photos" on the Journey page
export default function MomentPhotos({ moment }: { moment: Moment }) {
    const photos = moment.photos ?? [];

    return (
        <section className="section moment-page" id="moment-photos">
            <div className="container">
                <a className="cs-back" href="#journey">
                    <i className="bi bi-arrow-left" aria-hidden="true"></i>Back to moments
                </a>

                <header className="mp-head">
                    <p className="mp-meta">
                        {moment.date && <span className="mp-date">{moment.date}</span>}
                        <span><i className="bi bi-geo-alt-fill" aria-hidden="true"></i> {moment.place}</span>
                        <span>{photos.length} {photos.length === 1 ? 'photo' : 'photos'}</span>
                    </p>
                    <h1 className="page-title">{moment.title}</h1>
                    {moment.desc && <p className="page-sub">{moment.desc}</p>}
                </header>

                <ul className="mp-grid">
                    {photos.map((photo, i) => (
                        <li key={photo}>
                            {/* opens the photo full screen on its own page */}
                            <a className="mp-photo" href={`#journey/${moment.id}/${i + 1}`}
                                aria-label={`Open photo ${i + 1} of ${photos.length}, ${moment.title}, full screen`}>
                                <img src={asset(photo)} alt={`${moment.title}, photo ${i + 1}`} loading="lazy" />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
