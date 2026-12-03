import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
    isDefault,
    resetAccessibility,
    setAccessibility,
    useAccessibility,
    type TextSize,
} from '../hooks/useAccessibility';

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

// the round button in the sidebar and the settings panel it opens
export default function AccessibilityMenu() {
    const settings = useAccessibility();
    const [open, setOpen] = useState(false);
    const [pos, setPos] = useState({ left: 0, bottom: 0 });
    const trigger = useRef<HTMLButtonElement>(null);
    const panel = useRef<HTMLDivElement>(null);

    // fixed to the button, the sidebar clips anything inside it
    useLayoutEffect(() => {
        if (!open || !trigger.current) return;
        const place = () => {
            const rect = trigger.current!.getBoundingClientRect();
            setPos({ left: Math.max(12, rect.left), bottom: window.innerHeight - rect.top + 12 });
        };
        place();
        window.addEventListener('resize', place);
        return () => window.removeEventListener('resize', place);
    }, [open]);

    useEffect(() => {
        if (!open) return;
        panel.current?.focus();
        const onKey = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;
            setOpen(false);
            trigger.current?.focus();
        };
        const onPointer = (event: PointerEvent) => {
            const target = event.target as Node;
            if (!panel.current?.contains(target) && !trigger.current?.contains(target)) setOpen(false);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [open]);

    return (
        <>
            <button type="button" className="sidebar-badge" ref={trigger} aria-label="Accessibility options"
                aria-haspopup="dialog" aria-expanded={open} aria-controls="a11y-panel"
                onClick={() => setOpen((value) => !value)}>
                <i className="bi bi-person-arms-up" aria-hidden="true"></i>
            </button>

            {open && createPortal(
                <div className="a11y-panel" id="a11y-panel" role="dialog" aria-label="Accessibility" tabIndex={-1}
                    ref={panel} style={{ left: pos.left, bottom: pos.bottom }}>
                    <div className="a11y-head">
                        <h2>Accessibility</h2>
                        <button type="button" className="a11y-close" aria-label="Close accessibility options"
                            onClick={() => { setOpen(false); trigger.current?.focus(); }}>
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
