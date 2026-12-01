import DailyDrivers from './DailyDrivers';
import HomeCards from './HomeCards';

export default function Hero() {
    return (
        <header className="home" id="home">
            <div className="container">
                <div className="home-top">
                    <div>
                        <span className="status-pill mb-3"><span className="dot-live"></span> Open to OJT / Internship</span>
                        <h1 className="home-title">Still learning. <span className="text-grad">Already building.</span></h1>
                        <p className="home-sub">I'm Shella May, a 4th-year IT student who designs and builds responsive
                            web and mobile apps.</p>
                    </div>
                    <a href="#contact" className="home-contact">
                        <i className="bi bi-chat-fill" aria-hidden="true"></i> Contact Me
                    </a>
                </div>

                <DailyDrivers />
                <HomeCards />
            </div>
        </header>
    );
}
