export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const canAnimate = !reduceMotion && 'IntersectionObserver' in window;

// forces a reflow so a CSS animation can start over
export const reflow = (el: HTMLElement) => void el.offsetWidth;
