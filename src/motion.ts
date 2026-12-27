export const isReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.hasAttribute('data-motion');

export const canAnimate = () => !isReducedMotion() && 'IntersectionObserver' in window;

// forces a reflow so a CSS animation can start over
export const reflow = (el: HTMLElement) => void el.offsetWidth;

// scrolls whatever holds the element, <main> on wide screens and the window on small ones
export const scrollByAmount = (el: HTMLElement, top: number, instant = false) => {
    const main = el.closest('main')!;
    const scroller = main.scrollHeight > main.clientHeight + 1 ? main : window;
    scroller.scrollBy({ top, behavior: instant || isReducedMotion() ? 'auto' : 'smooth' });
};
