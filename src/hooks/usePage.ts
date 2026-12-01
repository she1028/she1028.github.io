import { useSyncExternalStore } from 'react';

export const PAGE_IDS = ['home', 'about', 'skills', 'projects', 'journey', 'contact'] as const;

export type PageId = (typeof PAGE_IDS)[number];

// the url hash picks the page, unknown ones fall back to home
const readPage = (): PageId => PAGE_IDS.find((id) => '#' + id === window.location.hash) ?? 'home';

const subscribe = (onChange: () => void) => {
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
};

export const usePage = () => useSyncExternalStore(subscribe, readPage);
