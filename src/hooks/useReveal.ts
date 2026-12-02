import { useLayoutEffect } from 'react';
import { canAnimate, reflow } from '../motion';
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

// replays every time a page opens, only for the page that is showing;
// a layout effect so the elements are hidden before the new page paints
export function useReveal(page: PageId) {
    useLayoutEffect(() => {
        if (!canAnimate) {
            document.documentElement.classList.remove('js');
            return;
        }

        const root = document.querySelector<HTMLElement>('main > .page:not([hidden])');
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

        const reset = (el: HTMLElement) => {
            el.classList.remove(...CLASSES);
            el.style.transitionDelay = '';
        };

        const observer = new IntersectionObserver((entries) => {
            const visible = entries
                .filter((e) => e.isIntersecting)
                .map((e) => e.target as HTMLElement)
                .sort((a, b) => {
                    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
                    return (ra.top - rb.top) || (ra.left - rb.left);
                });

            visible.forEach((el, i) => {
                const delay = Math.min(i * 90, 600);
                observer.unobserve(el);
                el.style.transitionDelay = delay + 'ms';
                reflow(el);
                el.classList.add('is-visible');
                // drop the classes afterwards so hover effects work normally
                timers.push(window.setTimeout(() => reset(el), delay + 1000));
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

        elements.forEach((el) => observer.observe(el));

        return () => {
            observer.disconnect();
            timers.forEach(clearTimeout);
            elements.forEach(reset);
        };
    }, [page]);
}
