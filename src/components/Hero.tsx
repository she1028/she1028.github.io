import DailyDrivers from './DailyDrivers';
import HomeCards from './HomeCards';

export default function Hero() {
    return (
        <header className="home" id="home">
            <div className="container">
                <div className="home-top">
                    <div>
                        <h1 className="home-title">Still learning. <span className="text-grad">Already building.</span></h1>
                        <p className="home-sub">I'm Shella May, a 4th-year IT student who designs and builds responsive
                            web and mobile apps.</p>
                    </div>
                    {/* off for now, the file is public/resume/Shella_May_Cuenca_Resume_.pdf */}
                    <button type="button" className="home-contact" disabled>
                        <i className="bi bi-download" aria-hidden="true"></i> Download Resume
                    </button>
                </div>

                <DailyDrivers />
                <HomeCards />
            </div>
        </header>
    );
}
