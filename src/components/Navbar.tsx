import Offcanvas from 'bootstrap/js/dist/offcanvas';
import { useRef } from 'react';
import { usePage, type PageId } from '../hooks/usePage';
import { asset } from '../asset';

const ICONS: Record<PageId, string> = {
    home: 'house',
    about: 'person',
    skills: 'tools',
    projects: 'folder2-open',
    journey: 'signpost-split',
    contact: 'envelope',
};

// links grouped by what they cover, a divider sits between each group
const NAV_GROUPS: PageId[][] = [
    ['home'],
    ['projects', 'skills'],
    ['about', 'journey'],
    ['contact'],
];

const SOCIALS = [
    { label: 'GitHub', icon: 'github', href: 'https://github.com/she1028' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/shellamay-cuenca' },
    { label: 'Email', icon: 'envelope', href: 'mailto:shellamaycuenca21@gmail.com' },
];

export default function Navbar() {
    const active = usePage();
    const panel = useRef<HTMLElement>(null);

    // only has an instance after the mobile menu has been opened
    const closeMenu = () => {
        if (panel.current) Offcanvas.getInstance(panel.current)?.hide();
    };

    return (
        <>
            <nav className="navbar sticky-top d-xl-none py-3">
                <div className="container">
                    <a className="navbar-brand" href="#home" aria-label="Shella May Cuenca, go to home">
                        <img src={asset('img/Logo V3.png')} alt="Shella May logo" style={{ width: 40, height: 'auto' }} />
                    </a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#sidebar"
                        aria-controls="sidebar" aria-label="Open menu">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                </div>
            </nav>

            {/* scrolling stays on so the link taps can still jump to a section */}
            <aside className="offcanvas-xl offcanvas-start sidebar" id="sidebar" ref={panel} tabIndex={-1}
                aria-label="Sidebar" data-bs-scroll="true">
                <div className="sidebar-inner">
                    <button type="button" className="btn-close sidebar-close d-xl-none" data-bs-dismiss="offcanvas"
                        data-bs-target="#sidebar" aria-label="Close menu"></button>

                    <div className="text-center">
                        <div className="sidebar-avatar">
                            <img src={asset('img/myPic.png')} alt="" />
                        </div>
                        <p className="sidebar-name">Shella May Cuenca</p>
                        <p className="sidebar-role">Front-End Developer · Open to OJT</p>
                        <div className="social-row sidebar-social">
                            {SOCIALS.map((social) => (
                                <a href={social.href} target={social.href.startsWith('http') ? '_blank' : undefined}
                                    rel="noopener" aria-label={social.label} key={social.label}>
                                    <i className={'bi bi-' + social.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    <nav aria-label="Sections" className="sidebar-nav">
                        {NAV_GROUPS.map((group) => (
                            <ul className="sidebar-nav-group" key={group[0]}>
                                {group.map((id) => (
                                    <li key={id}>
                                        <a className={id === active ? 'side-link active' : 'side-link'} href={'#' + id}
                                            aria-current={id === active ? 'page' : undefined} onClick={closeMenu}>
                                            <i className={'bi bi-' + ICONS[id]} aria-hidden="true"></i>
                                            {id[0].toUpperCase() + id.slice(1)}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        ))}
                    </nav>

                    <div className="sidebar-foot">
                        {/* TODO: switch to this Resume button once the PDF is uploaded
                        <a href={asset('files/Shella-May-Cuenca-Resume.pdf')} target="_blank" rel="noopener"
                            className="btn btn-grad btn-sm w-100">Resume
                            <i className="bi bi-file-earmark-arrow-down ms-1"></i></a> */}
                        <a href="#contact" className="btn btn-grad btn-sm w-100" onClick={closeMenu}>
                            Let's Talk <i className="bi bi-arrow-up-right ms-1"></i>
                        </a>
                        <p className="sidebar-copy">© 2026 · <a href="https://github.com/she1028/she1028.github.io"
                            target="_blank" rel="noopener" className="footer-link">View source</a></p>
                    </div>
                </div>
            </aside>
        </>
    );
}
