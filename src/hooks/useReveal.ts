import { useLayoutEffect } from 'react';
import { reflow } from '../motion';
import type { PageId } from './usePage';

// elements fade and slide in on screen, ones that appear together are staggered
const GROUPS = [
    { selector: '.home-top > *, .drivers', from: 'up' },
    { selector: '.home-card', from: 'up' },
    { selector: '.section .eyebrow, .section .section-title, .page-head > *', from: 'up' },
    { selector: '#about .lead-text, .fact-card', from: 'up' },
    { selector: '.sk-stats', from: 'up' },
    { selector: '#projects .lead-text, .bento-card', from: 'up' },
    { selector: '#projects .btn-outline-soft', from: 'up' },
    { selector: '.journey-label, .moment, .cert-card', from: 'up' },
    { selector: '#contact .lead-text, #contact .d-flex, .quote-card, #contact .social-row, #contact .small', from: 'up' },
];

const CLASSES = ['reveal', 'reveal-up', 'reveal-left', 'reveal-right', 'is-visible'];
const DELAYS = [0, 35, 65, 90, 110, 125];

const reset = (el: HTMLElement) => {
    el.classList.remove(...CLASSES);
    el.style.transitionDelay = '';
};

// replays every time a page opens, only for the page that is showing;
// a layout effect so the elements are hidden before the new page paints
export function useReveal(page: PageId, reduced: boolean) {
    useLayoutEffect(() => {
        const root = document.querySelector<HTMLElement>('main > .page:not([hidden])');
        if (reduced || !('IntersectionObserver' in window)) {
            root?.querySelectorAll<HTMLElement>('.reveal').forEach(reset);
            return;
        }
        if (!root) return;

        const elements: HTMLElement[] = [];
        const timers: number[] = [];

        GROUPS.forEach(({ selector, from }) => {
            root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
                if (el.classList.contains('reveal')) return;
                // jump straight to hidden, a transition here would fade it out first
                el.style.transition = 'none';
                el.classList.add('reveal', 'reveal-' + from);
                elements.push(el);
            });
        });
        reflow(root);
        elements.forEach((el) => (el.style.transition = ''));

        const observer = new IntersectionObserver((entries) => {
            const visible = entries
                .filter((e) => e.isIntersecting)
                .map((e) => e.target as HTMLElement)
                .sort((a, b) => {
                    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
                    return (ra.top - rb.top) || (ra.left - rb.left);
                });

            if (visible.length === 0) return;

            visible.forEach((el, i) => {
                const delay = DELAYS[Math.min(i, DELAYS.length - 1)];
                observer.unobserve(el);
                el.style.transitionDelay = delay + 'ms';
            });
            reflow(root);
            visible.forEach((el, i) => {
                const delay = DELAYS[Math.min(i, DELAYS.length - 1)];
                el.classList.add('is-visible');
                // drop the classes afterwards so hover effects work normally
                timers.push(window.setTimeout(() => reset(el), delay + 320));
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

        elements.forEach((el) => observer.observe(el));

        return () => {
            observer.disconnect();
            timers.forEach(clearTimeout);
            elements.forEach(reset);
        };
    }, [page, reduced]);
}
