import { useRef, useState } from 'react';
import type { ProjectId } from '../data/projects';
import { reflow } from '../motion';
import { asset } from '../asset';

const ITEMS: { id: ProjectId; name: string; summary: string; img: string }[] = [
    { id: 'renaissance', name: 'Renaissance Gallery', summary: 'Data-driven art gallery', img: asset('img/projects/renaissance.jpg') },
    { id: 'recimeals', name: 'ReciMeals', summary: 'Recipe API search & meal guide', img: asset('img/projects/recimeals.jpg') },
];

export default function ReelCard() {
    const [front, setFront] = useState(0);
    const reel = useRef<HTMLDivElement>(null);
    const current = ITEMS[front];

    const animate = () => {
        // replay the toss animation whenever the front card changes
        const el = reel.current!;
        el.classList.remove('is-spinning');
        reflow(el);
        el.classList.add('is-spinning');
    };

    const spin = () => {
        animate();
        setFront((i) => (i + 1) % ITEMS.length);
    };

    return (
        <article className="bento-card pj-reel reel-card-wrap">
            <div className="bento-text">
                <h3 className="bento-title">Data &amp; API websites</h3>
                <p className="bento-desc"><span className="reel-name">{current.name}</span> — {current.summary}.</p>
                <button className="reel-spin" type="button" onClick={spin}>
                    <i className="bi bi-arrow-repeat" aria-hidden="true"></i>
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
            <a className="bento-hit" href={'#projects/' + current.id} aria-label={`Open ${current.name} case study`}></a>
        </article>
    );
}
