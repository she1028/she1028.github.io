import Offcanvas from 'bootstrap/js/dist/offcanvas';
import { useRef } from 'react';
import { usePage, type PageId } from '../hooks/usePage';
import { asset } from '../asset';
import AccessibilityMenu from './AccessibilityMenu';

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
                        <svg className="nav-menu-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <circle cx="3.5" cy="6" r="1.4" fill="currentColor" />
                            <circle cx="3.5" cy="12" r="1.4" fill="currentColor" />
                            <circle cx="3.5" cy="18" r="1.4" fill="currentColor" />
                            <line x1="8" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            <line x1="8" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            <line x1="8" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>
            </nav>

            {/* scrolling stays on so the link taps can still jump to a section */}
            <aside className="offcanvas-xl offcanvas-start sidebar" id="sidebar" ref={panel} tabIndex={-1}
                aria-label="Sidebar" data-bs-scroll="true">
                <div className="sidebar-inner">
                    <button type="button" className="btn-close sidebar-close d-xl-none" data-bs-dismiss="offcanvas"
                        data-bs-target="#sidebar" aria-label="Close menu"></button>

                    <div className="text-center sidebar-profile">
                        <div className="sidebar-avatar">
                            <img src={asset('img/myPic.png')} alt="" />
                        </div>
                        <p className="sidebar-name">Shella May Cuenca</p>
                        <p className="sidebar-role">Front-End Developer</p>
                        <p className="sidebar-status">
                            <span className="status-dot" aria-hidden="true"></span>
                            Open to OJT
                        </p>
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
                        <div className="sidebar-copy">
                            <AccessibilityMenu />
                            <p>© 2026<br />Shella May Cuenca. All rights reserved.</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
