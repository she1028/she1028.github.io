import { useSyncExternalStore } from 'react';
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
