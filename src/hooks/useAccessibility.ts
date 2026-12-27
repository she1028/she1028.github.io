import { useSyncExternalStore } from 'react';

export type TextSize = 0 | 1 | 2;

export interface Accessibility {
    textSize: TextSize;
    contrast: boolean;
    reduceMotion: boolean;
    underline: boolean;
}

const KEY = 'portfolio-accessibility';

export const DEFAULTS: Accessibility = { textSize: 0, contrast: false, reduceMotion: false, underline: false };

// storage can be blocked, the settings then just last for the visit
function load(): Accessibility {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null');
        if (saved) {
            return {
                textSize: saved.textSize === 1 || saved.textSize === 2 ? saved.textSize : 0,
                contrast: saved.contrast === true,
                reduceMotion: saved.reduceMotion === true,
                underline: saved.underline === true,
            };
        }
    } catch {
        // fall through to the defaults
    }
    return DEFAULTS;
}

// the stylesheet reads these attributes on <html>
function apply(s: Accessibility) {
    const root = document.documentElement;
    root.dataset.textSize = String(s.textSize);
    root.toggleAttribute('data-contrast', s.contrast);
    root.toggleAttribute('data-motion', s.reduceMotion);
    root.toggleAttribute('data-underline', s.underline);
}

let state = load();
const listeners = new Set<() => void>();

// applied as soon as the module loads, so the page never flashes the defaults
apply(state);

export function setAccessibility(patch: Partial<Accessibility>) {
    state = { ...state, ...patch };
    apply(state);
    try {
        localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
        // not saved, still applied
    }
    listeners.forEach((listener) => listener());
}

export const resetAccessibility = () => setAccessibility(DEFAULTS);

export const isDefault = (s: Accessibility) =>
    s.textSize === 0 && !s.contrast && !s.reduceMotion && !s.underline;

const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

export const useAccessibility = () => useSyncExternalStore(subscribe, () => state);

const motionQuery = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

const subscribeSystemMotion = (listener: () => void) => {
    if (!motionQuery) return () => {};
    motionQuery.addEventListener('change', listener);
    return () => motionQuery.removeEventListener('change', listener);
};

const getSystemMotion = () => motionQuery?.matches ?? false;

export function useReducedMotion(): boolean {
    const { reduceMotion } = useAccessibility();
    const systemReduced = useSyncExternalStore(subscribeSystemMotion, getSystemMotion, () => false);
    return reduceMotion || systemReduced;
}
