import { useRef, useState } from 'react';
import type { ProjectId } from '../data/projects';
import { reflow } from '../motion';
import LogoTiles from './LogoTiles';
import { asset } from '../asset';

const ITEMS: { id: ProjectId; name: string; img: string }[] = [
    { id: 'elnido', name: 'El Nido', img: asset('img/projects/elnido.jpg') },
    { id: 'recimeals', name: 'ReciMeals', img: asset('img/projects/recimeals.jpg') },
];

export default function ReelCard({ onOpen }: { onOpen: (id: ProjectId) => void }) {
    const [front, setFront] = useState(0);
    const reel = useRef<HTMLDivElement>(null);
    const current = ITEMS[front];

    const spin = () => {
        // replay the toss animation on every click
        const el = reel.current!;
        el.classList.remove('is-spinning');
        reflow(el);
        el.classList.add('is-spinning');
        setFront((i) => (i + 1) % ITEMS.length);
    };

    return (
        <article className="bento-card pj-reel reel-card-wrap">
            <div className="bento-text">
                <LogoTiles logos={['bootstrap', 'vscode']} />
                <p className="bento-kicker">Websites</p>
                <h3 className="bento-title">Travel &amp; recipe sites</h3>
                <p className="bento-desc"><span className="reel-name">{current.name}</span> is in front. Spin the reel to
                    switch.</p>
                <button className="reel-spin" type="button" onClick={spin}>
                    <i className="bi bi-arrow-repeat"></i>
                    <span>Spin<span className="reel-spin-more"> the reel</span></span>
                </button>
            </div>
            <div className="reel" ref={reel}>
                {ITEMS.map((item, i) => (
                    <div className={i === front ? 'reel-item is-front' : 'reel-item'} key={item.id}>
                        <img src={item.img} alt="" loading="lazy" />
                    </div>
                ))}
            </div>
            <button className="bento-hit" type="button" aria-label={`Open ${current.name} details`}
                onClick={() => onOpen(current.id)}></button>
        </article>
    );
}
