import { useSyncExternalStore } from 'react';
import { MOMENTS, type Moment } from '../data/moments';
import { PROJECTS, type ProjectId } from '../data/projects';

export const PAGE_IDS = ['home', 'about', 'skills', 'projects', 'journey', 'contact'] as const;

export type PageId = (typeof PAGE_IDS)[number];

// the url hash picks the page, unknown ones fall back to home
const readPage = (): PageId => {
    const [page] = window.location.hash.slice(1).split('/');
    return PAGE_IDS.find((id) => id === page) ?? 'home';
};

// "#projects/curra" opens that project's case study
const readCase = (): ProjectId | null => {
    const [page, id] = window.location.hash.slice(1).split('/');
    return page === 'projects' && id && Object.hasOwn(PROJECTS, id) ? (id as ProjectId) : null;
};

const subscribe = (onChange: () => void) => {
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
};

export const usePage = () => useSyncExternalStore(subscribe, readPage);
export const useCaseId = () => useSyncExternalStore(subscribe, readCase);

// "#journey/pick-n-go-farm" opens that moment's photos page, the id string keeps the snapshot stable
const readMomentId = (): string | null => {
    const [page, id] = window.location.hash.slice(1).split('/');
    return page === 'journey' && MOMENTS.some((m) => m.id === id) ? id : null;
};

const useMomentId = () => useSyncExternalStore(subscribe, readMomentId);

export function useMoment(): Moment | null {
    const id = useMomentId();
    return MOMENTS.find((m) => m.id === id) ?? null;
}

// "#journey/pick-n-go-farm/2" shows the 2nd photo full screen, the number is 1-based
const readMomentPhoto = (): number | null => {
    const [page, id, n] = window.location.hash.slice(1).split('/');
    const total = MOMENTS.find((m) => m.id === id)?.photos?.length ?? 0;
    const photo = Number(n);
    return page === 'journey' && Number.isInteger(photo) && photo >= 1 && photo <= total ? photo : null;
};

export const useMomentPhoto = () => useSyncExternalStore(subscribe, readMomentPhoto);
