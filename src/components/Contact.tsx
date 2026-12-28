import { useEffect, useRef, useState } from 'react';
import { asset } from '../asset';
import { useReducedMotion } from '../hooks/useAccessibility';

const LINKEDIN = 'https://www.linkedin.com/in/shellamay-cuenca';
const EMAIL = 'shellamaycuenca21@gmail.com';

export default function Contact() {
    const [copied, setCopied] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const copyTimer = useRef(0);
    const still = useReducedMotion();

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
                        <span className="eyebrow">Available for OJT</span>
                        <h2 className="section-title">Looking for an intern?</h2>
                        <p className="lead-text mt-3">I'm currently looking for an <strong>OJT / internship</strong> in
                            front-end or web development. If your team has an opening, or you just want to talk about my
                            work, I'd love to hear from you.</p>
                    </div>
                    <div className="col-lg-6">
                        <div className="quote-card mb-3">
                            <p className="contact-kicker mb-3">What I'm looking for</p>
                            <ul className="looking-list">
                                <li><i className="bi bi-briefcase" aria-hidden="true"></i><span><strong>Role:</strong> Front-End / Web
                                    Developer Intern</span></li>
                                <li><i className="bi bi-clock-history" aria-hidden="true"></i><span><strong>Required hours:</strong> 500
                                    hours</span></li>
                                {/* TODO: OJT start date
                                <li><i className="bi bi-calendar-event"></i><span><strong>Available from:</strong>
                                    Month Year</span></li> */}
                                <li><i className="bi bi-geo-alt" aria-hidden="true"></i><span><strong>Location:</strong> Malvar, Batangas
                                    (open to nearby areas)</span></li>
                                <li><i className="bi bi-laptop" aria-hidden="true"></i><span><strong>Setup:</strong> On-site, hybrid, or
                                    remote</span></li>
                            </ul>
                        </div>
                        <div className="contact-lines">
                            <div className="contact-card">
                                <a href={`mailto:${EMAIL}`} className="contact-card-link">
                                    <span className="home-card-icon contact-card-icon"><i className="bi bi-envelope" aria-hidden="true"></i></span>
                                    <span className="contact-card-body">
                                        <span className="stat-label">Email</span>
                                        <span className="contact-line">{EMAIL}</span>
                                    </span>
                                </a>
                                <div className="contact-card-action">
                                    {copied && <span className="copy-toast" aria-hidden="true">Copied</span>}
                                    <button type="button" className="copy-email-btn" onClick={copyEmail}
                                        aria-label={copied ? 'Email copied' : 'Copy email'} title="Copy email">
                                        <i className={copied ? 'bi bi-check-lg' : 'bi bi-copy'} aria-hidden="true"></i>
                                    </button>
                                </div>
                                <span className="visually-hidden" aria-live="polite">
                                    {copied ? 'Email copied to clipboard' : ''}
                                </span>
                            </div>

                            <a href="tel:+639319575334" className="contact-card contact-card-row">
                                <span className="home-card-icon contact-card-icon"><i className="bi bi-telephone" aria-hidden="true"></i></span>
                                <span className="contact-card-body">
                                    <span className="stat-label">Phone</span>
                                    <span className="contact-line">+63 931 957 5334</span>
                                </span>
                                <i className="bi bi-arrow-up-right contact-row-arrow" aria-hidden="true"></i>
                            </a>

                            <a href={LINKEDIN} target="_blank" rel="noopener" className="contact-card contact-card-row">
                                <span className="home-card-icon contact-card-icon"><i className="bi bi-linkedin" aria-hidden="true"></i></span>
                                <span className="contact-card-body">
                                    <span className="stat-label">LinkedIn</span>
                                    <span className="contact-line">linkedin.com/in/shellamay-cuenca</span>
                                </span>
                                <i className="bi bi-arrow-up-right contact-row-arrow" aria-hidden="true"></i>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="logo-wrap">
                    <video ref={videoRef} className="logo-video" autoPlay={!still} loop muted playsInline aria-hidden="true">
                        <source src={asset('video/Logo V3.mp4')} type="video/mp4" />
                    </video>
                </div>
            </div>
        </section>
    );
}
