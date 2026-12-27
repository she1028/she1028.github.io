import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const getFocusable = (root: HTMLElement) =>
    Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
    );

export function useFocusTrap(
    active: boolean,
    containerRef: RefObject<HTMLElement | null>,
    onEscape?: () => void,
) {
    const onEscapeRef = useRef(onEscape);
    onEscapeRef.current = onEscape;

    useEffect(() => {
        if (!active) return;
        const container = containerRef.current;
        if (!container) return;

        const prev = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        const initial = getFocusable(container)[0] ?? container;
        initial.focus({ preventScroll: true });

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onEscapeRef.current?.();
                return;
            }
            if (event.key !== 'Tab') return;

            const items = getFocusable(container);
            if (items.length === 0) {
                event.preventDefault();
                container.focus({ preventScroll: true });
                return;
            }
            const first = items[0];
            const last = items[items.length - 1];
            const current = document.activeElement;

            if (event.shiftKey) {
                if (current === first || !container.contains(current)) {
                    event.preventDefault();
                    last.focus();
                }
            } else if (current === last || !container.contains(current)) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            if (prev?.isConnected) prev.focus({ preventScroll: true });
        };
    }, [active, containerRef]);
}
