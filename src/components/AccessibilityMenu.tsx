import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
    isDefault,
    resetAccessibility,
    setAccessibility,
    useAccessibility,
    type TextSize,
} from '../hooks/useAccessibility';
import { useFocusTrap } from '../hooks/useFocusTrap';

const SIZES: { label: string; value: TextSize }[] = [
    { label: 'A', value: 0 },
    { label: 'A+', value: 1 },
    { label: 'A++', value: 2 },
];

const SWITCHES = [
    { key: 'contrast', title: 'High contrast', note: 'Brighter text, stronger edges' },
    { key: 'reduceMotion', title: 'Reduce motion', note: 'No animation or drifting' },
    { key: 'underline', title: 'Underline links', note: 'Every link gets a line' },
] as const;

// the round button in the sidebar (or floating on case studies) and the settings panel it opens
export default function AccessibilityMenu({ floating = false }: { floating?: boolean }) {
    const settings = useAccessibility();
    const [open, setOpen] = useState(false);
    const [pos, setPos] = useState({ left: 12, bottom: 12, maxHeight: 'calc(100dvh - 24px)' });
    const trigger = useRef<HTMLButtonElement>(null);
    const panel = useRef<HTMLDivElement>(null);

    useFocusTrap(open, panel, () => setOpen(false));

    // fixed to the button, the sidebar clips anything inside it
    useLayoutEffect(() => {
        if (!open || !trigger.current) return;
        const place = () => {
            const rect = trigger.current!.getBoundingClientRect();
            const panelW = Math.min(262, window.innerWidth - 24);
            const left = Math.min(Math.max(12, rect.left), Math.max(12, window.innerWidth - panelW - 12));
            const rawBottom = window.innerHeight - rect.top + 12;
            const panelH = panel.current?.offsetHeight ?? 320;
            const maxBottom = Math.max(12, window.innerHeight - panelH - 12);
            const bottom = Math.min(Math.max(12, rawBottom), maxBottom);
            setPos({ left, bottom, maxHeight: 'calc(100dvh - 24px)' });
        };
        place();
        window.addEventListener('resize', place);
        document.addEventListener('scroll', place, true);
        return () => {
            window.removeEventListener('resize', place);
            document.removeEventListener('scroll', place, true);
        };
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const onPointer = (event: PointerEvent) => {
            const target = event.target as Node;
            if (!panel.current?.contains(target) && !trigger.current?.contains(target)) setOpen(false);
        };
        document.addEventListener('pointerdown', onPointer);
        return () => {
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [open]);

    return (
        <>
            <button type="button" className={floating ? 'sidebar-badge is-floating' : 'sidebar-badge'}
                ref={trigger} aria-label="Accessibility options"
                aria-haspopup="dialog" aria-expanded={open} aria-controls="a11y-panel"
                onClick={() => setOpen((value) => !value)}>
                <i className="bi bi-person-arms-up" aria-hidden="true"></i>
            </button>

            {open && createPortal(
                <div className="a11y-panel" id="a11y-panel" role="dialog" aria-modal="true"
                    aria-label="Accessibility" tabIndex={-1}
                    ref={panel} style={{ left: pos.left, bottom: pos.bottom, maxHeight: pos.maxHeight, overflowY: 'auto' }}>
                    <div className="a11y-head">
                        <h2>Accessibility</h2>
                        <button type="button" className="a11y-close" aria-label="Close accessibility options"
                            onClick={() => setOpen(false)}>
                            <i className="bi bi-x-lg" aria-hidden="true"></i>
                        </button>
                    </div>

                    <p className="a11y-label" id="a11y-size">Text size</p>
                    <div className="a11y-sizes" role="group" aria-labelledby="a11y-size">
                        {SIZES.map((size) => (
                            <button type="button" key={size.value} aria-pressed={settings.textSize === size.value}
                                onClick={() => setAccessibility({ textSize: size.value })}>
                                {size.label}
                            </button>
                        ))}
                    </div>

                    <ul className="a11y-switches">
                        {SWITCHES.map((item) => (
                            <li key={item.key}>
                                <span className="a11y-switch-text">
                                    <strong id={'a11y-' + item.key}>{item.title}</strong>
                                    <span>{item.note}</span>
                                </span>
                                <button type="button" role="switch" className="a11y-switch"
                                    aria-checked={settings[item.key]} aria-labelledby={'a11y-' + item.key}
                                    onClick={() => setAccessibility({ [item.key]: !settings[item.key] })}>
                                    <span></span>
                                </button>
                            </li>
                        ))}
                    </ul>

                    <button type="button" className="a11y-reset" disabled={isDefault(settings)}
                        onClick={resetAccessibility}>
                        <i className="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Reset to default
                    </button>
                </div>,
                document.body,
            )}
        </>
    );
}
