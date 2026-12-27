import { useLayoutEffect, useRef, type ComponentType } from 'react';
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

    return (
        <>
            <div className="bg-particles" aria-hidden="true">
                <Particles
                    particleColors={['#ffffff', '#c282ff', '#ffffff']}
                    particleCount={140}
                    particleSpread={14}
                    speed={0.09}
                    particleBaseSize={100}
                    glow={0.5}
                    twinkle={0.3}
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
                    driftSpeed={0.5}
                    alphaParticles={false}
                    disableRotation={false}
                    cameraDistance={20}
                    variation={0}
                    opacity={1}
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
