import { useEffect, useLayoutEffect, useRef, type ComponentType } from 'react';
import About from './components/About';
import AccessibilityMenu from './components/AccessibilityMenu';
import CaseStudy from './components/CaseStudy';
import Contact from './components/Contact';
import CursorRing from './components/CursorRing';
import Hero from './components/Hero';
import Journey from './components/Journey';
import MomentPhotos from './components/MomentPhotos';
import PhotoViewer from './components/PhotoViewer';
import Navbar from './components/Navbar';
import Particles from './components/Particles';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { useReducedMotion } from './hooks/useAccessibility';
import { useCaseId, useMoment, useMomentPhoto, usePage, type PageId } from './hooks/usePage';
import { useReveal } from './hooks/useReveal';

const PAGES: Record<PageId, ComponentType> = {
    home: Hero,
    about: About,
    skills: Skills,
    projects: Projects,
    journey: Journey,
    contact: Contact,
};

export default function App() {
    const page = usePage();
    const caseId = useCaseId();
    const moment = useMoment();
    const photo = useMomentPhoto();
    const reduced = useReducedMotion();
    useReveal(page, reduced);
    const main = useRef<HTMLElement>(null);

    // each page opens at the top, focus lets the keyboard scroll it
    useLayoutEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        main.current?.scrollTo({ top: 0, behavior: 'instant' });
        main.current?.focus({ preventScroll: true });
    }, [page, caseId, moment]);

    // tracks pointer position over glass cards for the subtle specular spotlight
    useEffect(() => {
        if (reduced || !window.matchMedia('(pointer: fine)').matches) return;
        const CARD_SELECTOR = '.home-card, .bento-card, .fact-card, .cert-card, .quote-card, .contact-card';
        let raf = 0;
        let lastEvent: PointerEvent | null = null;
        let activeCard: HTMLElement | null = null;

        const update = () => {
            raf = 0;
            if (!lastEvent) return;
            const target = lastEvent.target as Element | null;
            const card = target?.closest<HTMLElement>(CARD_SELECTOR) ?? null;
            if (activeCard && activeCard !== card) {
                activeCard.style.removeProperty('--mx');
                activeCard.style.removeProperty('--my');
            }
            activeCard = card;
            if (card) {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${lastEvent.clientX - rect.left}px`);
                card.style.setProperty('--my', `${lastEvent.clientY - rect.top}px`);
            }
        };

        const onMove = (e: PointerEvent) => {
            lastEvent = e;
            if (!raf) raf = requestAnimationFrame(update);
        };

        const onLeave = () => {
            lastEvent = null;
            if (activeCard) {
                activeCard.style.removeProperty('--mx');
                activeCard.style.removeProperty('--my');
                activeCard = null;
            }
        };

        document.addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('pointerleave', onLeave);
        return () => {
            if (raf) cancelAnimationFrame(raf);
            if (activeCard) {
                activeCard.style.removeProperty('--mx');
                activeCard.style.removeProperty('--my');
            }
            document.removeEventListener('pointermove', onMove);
            document.documentElement.removeEventListener('pointerleave', onLeave);
        };
    }, [reduced]);

    return (
        <>
            <div className="bg-particles" aria-hidden="true">
                <div className="bg-aurora" aria-hidden="true" />
                <Particles
                    particleColors={['#ffffff', '#d6a4ff', '#ffffff']}
                    particleCount={120}
                    particleSpread={14}
                    speed={0.07}
                    particleBaseSize={95}
                    glow={0.5}
                    twinkle={0.28}
                    moveParticlesOnHover={false}
                    hoverEffect="repel"
                    sizeRandomness={1}
                    shape="circle"
                    depthOfField={0}
                    connections={false}
                    connectionDistance={110}
                    particleHoverFactor={1}
                    hoverRadius={140}
                    drift="up"
                    driftSpeed={0.42}
                    alphaParticles={false}
                    disableRotation={false}
                    cameraDistance={20}
                    variation={0}
                    opacity={0.85}
                    clickBurst={false}
                    intro={false}
                    lightMode={false}
                    paused={reduced}
                />
            </div>

            <Navbar />

            {/* hidden pages stay mounted so they keep their state */}
            <main ref={main} tabIndex={-1}>
                {Object.entries(PAGES).map(([id, Section]) => (
                    <div className="page" key={id} hidden={id !== page || caseId !== null || moment !== null}>
                        <Section />
                    </div>
                ))}
                {moment && (
                    <div className="page" key={'moment-' + moment.id}>
                        <MomentPhotos moment={moment} />
                        {/* opens over the photos page, which stays where it was scrolled */}
                        {photo !== null && <PhotoViewer moment={moment} photo={photo} />}
                    </div>
                )}
                {caseId && (
                    <div className="page" key={'case-' + caseId}>
                        <CaseStudy id={caseId} />
                    </div>
                )}
            </main>

            {caseId && <AccessibilityMenu floating />}

            <CursorRing />
        </>
    );
}
