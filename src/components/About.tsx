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
                        <span className="eyebrow">About me</span>
                        <h2 className="section-title">A student who learns by building</h2>
                        <p className="lead-text mt-3">I'm a <strong>4th-year Information Technology student</strong> at
                            the <strong>Polytechnic University of the Philippines – Santo Tomas</strong>, with a focus
                            on designing and developing responsive, user-centered interfaces for web and mobile.</p>
                        <p className="lead-text">While front-end development is my strength, I also have experience with
                            databases, authentication and cloud services, which helps me understand how a product works
                            from the screen to the data behind it.</p>
                        <p className="lead-text">Through academic and personal projects, I've learned to take an idea
                            from planning and design to a working product. I'm eager to bring that experience to an
                            internship, learn from a professional team and build solutions that make a difference.</p>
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
