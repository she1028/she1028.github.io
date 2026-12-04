export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const canAnimate = !reduceMotion && 'IntersectionObserver' in window;

// forces a reflow so a CSS animation can start over
export const reflow = (el: HTMLElement) => void el.offsetWidth;

// scrolls whatever holds the element, <main> on wide screens and the window on small ones
export const scrollByAmount = (el: HTMLElement, top: number) => {
    const main = el.closest('main')!;
    const scroller = main.scrollHeight > main.clientHeight + 1 ? main : window;
    const still = reduceMotion || document.documentElement.hasAttribute('data-motion');
    scroller.scrollBy({ top, behavior: still ? 'auto' : 'smooth' });
};
