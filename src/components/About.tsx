const FACTS = [
    { icon: 'mortarboard', label: 'Course', value: 'BS Information Technology' },
    { icon: 'building', label: 'School', value: 'PUP – Santo Tomas Branch' },
    { icon: 'calendar3', label: 'Expected graduation', value: '2027' },
    { icon: 'geo-alt', label: 'Based in', value: 'Malvar, Batangas' },
];

export default function About() {
    return (
        <section className="section" id="about">
            <div className="container">
                <div className="row g-5 align-items-center">
                    <div className="col-lg-6">
                        <span className="eyebrow">About Me</span>
                        <h2 className="section-title">A student who learns by building</h2>
                        <p className="lead-text mt-3">I'm a <strong>4th-year BS Information Technology</strong> student at
                            the <strong>Polytechnic University of the Philippines – Santo Tomas</strong> and
                            a <strong>President's Lister</strong> (GWA 1.18). I enjoy the whole path from a Figma design
                            to a working, responsive app.</p>
                        <p className="lead-text">For our capstone, MaizeNex, I designed and built the screens of an Android
                            app that uses on-device machine learning to spot nutrient deficiencies in corn, and I
                            handled merging my teammates' work into each release. I've also built Curra, a full-stack
                            finance tracker on Supabase, and the front end of a catering booking site. Next, I'm
                            deepening my JavaScript and learning React.</p>
                    </div>
                    <div className="col-lg-6">
                        <div className="row g-3">
                            {FACTS.map((fact) => (
                                <div className="col-sm-6" key={fact.label}>
                                    <div className="fact-card">
                                        <div className="stat-icon"><i className={'bi bi-' + fact.icon}></i></div>
                                        <div>
                                            <div className="stat-label">{fact.label}</div>
                                            <div className="fact-value">{fact.value}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
