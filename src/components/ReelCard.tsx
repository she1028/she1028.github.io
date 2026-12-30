import { useState } from 'react';
import type { ProjectId } from '../data/projects';
import { asset } from '../asset';

const ITEMS: { id: ProjectId; name: string; summary: string; img: string }[] = [
    { id: 'elnido', name: 'El Nido, Palawan', summary: 'Tour packages and island guides', img: asset('img/projects/elnido/elnido.webp') },
    { id: 'recimeals', name: 'ReciMeals', summary: 'Recipe API search & meal guide', img: asset('img/projects/recimeals/recimeals.webp') },
];

export default function ReelCard() {
    const [front, setFront] = useState(0);
    const current = ITEMS[front];

    const spin = () => {
        setFront((i) => (i + 1) % ITEMS.length);
    };

    return (
        <article className="bento-card pj-reel reel-card-wrap">
            <div className="bento-text">
                <h3 className="bento-title">Web projects</h3>
                <p className="bento-desc"><span className="reel-name">{current.name}</span> — {current.summary}.</p>
                <button className="reel-spin" type="button" onClick={spin}>
                    <i className="bi bi-arrow-repeat" aria-hidden="true"></i>
                    <span>Spin<span className="reel-spin-more"> the reel</span></span>
                </button>
            </div>
            <div className="reel">
                {ITEMS.map((item, i) => (
                    <div className={i === front ? 'reel-item is-front' : 'reel-item'} key={item.id}>
                        <img src={item.img} alt="" loading="lazy" decoding="async" />
                    </div>
                ))}
            </div>
            <a className="bento-hit" href={'#projects/' + current.id} aria-label={`Open ${current.name} case study`}></a>
        </article>
    );
}
