import { useEffect, useRef, useState } from 'react';
import { asset } from '../asset';
import { useAccessibility } from '../hooks/useAccessibility';
import ResumeDialog from './ResumeDialog';

const GITHUB = 'https://github.com/she1028';
const LINKEDIN = 'https://www.linkedin.com/in/shellamay-cuenca';
const EMAIL = 'shellamaycuenca21@gmail.com';

export default function Contact() {
    const [resumeOpen, setResumeOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const copyTimer = useRef(0);
    const { reduceMotion } = useAccessibility();
    const still = reduceMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        if (still) video.pause();
        else video.play().catch(() => {});
    }, [still]);

    useEffect(() => () => window.clearTimeout(copyTimer.current), []);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
        } catch {
            // fallback when clipboard API is blocked
            const area = document.createElement('textarea');
            area.value = EMAIL;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            document.execCommand('copy');
            document.body.removeChild(area);
        }
        setCopied(true);
        window.clearTimeout(copyTimer.current);
        copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="section" id="contact">
            <div className="container">
                <div className="row g-5 align-items-center">
                    <div className="col-lg-6">
                        <h2 className="section-title">Looking for an intern?</h2>
                        <p className="lead-text mt-3">I'm currently looking for an <strong>OJT / internship</strong> in
                            front-end or web development. If your team has an opening, or you just want to talk about my
                            work, I'd love to hear from you.</p>
                        <div className="d-flex gap-3 mt-3 flex-wrap">
                            <a href={`mailto:${EMAIL}?subject=Internship%20Opportunity`} className="btn btn-grad">
                                Email Me <i className="bi bi-envelope ms-1"></i>
                            </a>
                            <a href={LINKEDIN} target="_blank" rel="noopener" className="btn btn-outline-soft">
                                <i className="bi bi-linkedin me-1"></i> LinkedIn
                            </a>
                            <button type="button" className="btn btn-outline-soft" onClick={() => setResumeOpen(true)}>
                                <i className="bi bi-file-earmark-person me-1" aria-hidden="true"></i> View Resume
                            </button>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="quote-card mb-4">
                            <p className="text-uppercase small fw-semibold mb-3"
                                style={{ color: 'var(--text-soft)', letterSpacing: '0.03em' }}>What I'm looking for</p>
                            <ul className="looking-list">
                                <li><i className="bi bi-briefcase"></i><span><strong>Role:</strong> Front-End / Web
                                    Developer Intern</span></li>
                                <li><i className="bi bi-clock-history"></i><span><strong>Required hours:</strong> 500
                                    hours</span></li>
                                {/* TODO: OJT start date
                                <li><i className="bi bi-calendar-event"></i><span><strong>Available from:</strong>
                                    Month Year</span></li> */}
                                <li><i className="bi bi-geo-alt"></i><span><strong>Location:</strong> Malvar, Batangas
                                    (open to nearby areas)</span></li>
                                <li><i className="bi bi-laptop"></i><span><strong>Setup:</strong> On-site, hybrid, or
                                    remote</span></li>
                            </ul>
                        </div>
                        <div>
                            <div className="social-row mb-3">
                                <a href={GITHUB} target="_blank" rel="noopener" aria-label="GitHub"><i className="bi bi-github"></i></a>
                                <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>
                                <a href={`mailto:${EMAIL}`} aria-label="Email"><i className="bi bi-envelope"></i></a>
                            </div>
                            <div className="contact-email-row mb-1">
                                <a href={`mailto:${EMAIL}`} className="contact-line small">
                                    <i className="bi bi-envelope me-2" aria-hidden="true"></i>{EMAIL}
                                </a>
                                <button type="button" className="copy-email-btn" onClick={copyEmail}>
                                    <i className={copied ? 'bi bi-check-lg' : 'bi bi-copy'} aria-hidden="true"></i>
                                    <span>{copied ? 'Copied' : 'Copy email'}</span>
                                </button>
                                <span className="visually-hidden" aria-live="polite">
                                    {copied ? 'Email copied to clipboard' : ''}
                                </span>
                            </div>
                            <p className="small mb-1">
                                <a href="tel:+639319575334" className="contact-line">
                                    <i className="bi bi-telephone me-2"></i>+63 931 957 5334
                                </a>
                            </p>
                            <p className="small">
                                <a href={LINKEDIN} target="_blank" rel="noopener" className="contact-line">
                                    <i className="bi bi-linkedin me-2"></i>linkedin.com/in/shellamay-cuenca
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
                <div className="logo-wrap">
                    <video ref={videoRef} className="logo-video" autoPlay={!still} loop muted playsInline aria-hidden="true">
                        <source src={asset('video/Logo V3.mp4')} type="video/mp4" />
                    </video>
                </div>
            </div>
            <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </section>
    );
}
