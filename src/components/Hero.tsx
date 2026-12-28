import { useState } from 'react';
import { asset } from '../asset';
import DailyDrivers from './DailyDrivers';
import HomeCards from './HomeCards';
import ResumeDialog from './ResumeDialog';

export default function Hero() {
    const [resumeOpen, setResumeOpen] = useState(false);

    return (
        <header className="home" id="home">
            <div className="container">
                <div className="home-top">
                    <div className="home-portrait" aria-hidden="true">
                        <img src={asset('img/myPic.png')} alt="" />
                    </div>
                    <div>
                        <p className="home-role-kicker">Front-End Developer</p>
                        <h1 className="home-title">Still learning. <span className="text-grad">Already building.</span></h1>
                        <p className="home-sub">A front-end developer who builds functional web and mobile solutions from design to deployment, with working experience in back-end services and databases.</p>
                    </div>
                    {/* opens the viewer, the download button lives inside it */}
                    <button type="button" className="home-contact" onClick={() => setResumeOpen(true)}>
                        <i className="bi bi-file-earmark-person" aria-hidden="true"></i>
                        <span>View Resume</span>
                        <i className="bi bi-arrow-up-right home-contact-arrow" aria-hidden="true"></i>
                    </button>
                </div>

                <DailyDrivers />
                <HomeCards />
            </div>
            <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </header>
    );
}
