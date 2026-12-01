import { JOURNEY } from '../data/journey';

export default function Journey() {
    return (
        <section className="section" id="journey">
            <div className="container">
                <div className="text-center">
                    <span className="eyebrow">Journey</span>
                    <h2 className="section-title mb-5">Education &amp; milestones</h2>
                </div>
                <ol className="timeline">
                    {JOURNEY.map((item) => (
                        <li className="timeline-item" key={item.title}>
                            <div className="timeline-dot"><i className={'bi bi-' + item.icon}></i></div>
                            <div className="timeline-card">
                                <span className="timeline-date">{item.date}</span>
                                <h3 className="timeline-title">{item.title}</h3>
                                <p className="timeline-org">{item.org}</p>
                                <p>
                                    {item.desc}
                                    {item.credential && (
                                        <><br /><span className="credential">Credential ID: {item.credential}</span></>
                                    )}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
