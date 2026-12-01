import { asset } from '../asset';

// white app-icon tiles, logos live in public/img/tools/
export default function LogoTiles({ logos }: { logos: string[] }) {
    return (
        <div className="pj-logos" aria-hidden="true">
            {logos.map((logo) => (
                <span className="pj-logo" key={logo}><img src={asset(`img/tools/${logo}.svg`)} alt="" /></span>
            ))}
        </div>
    );
}
