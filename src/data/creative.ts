import { asset } from '../asset';

// put new files in public/creative/ and add one entry per work
export interface CreativeWork {
    title: string;
    kind: string;
    type: 'image' | 'video';
    src: string;
    // only for videos rendered on pure black, hides that black
    blackBg?: boolean;
}

export const CREATIVE_WORKS: CreativeWork[] = [
    {
        title: 'Windmill Animation',
        kind: '3D animation',
        type: 'video',
        // MKV does not play in every browser, switch to an MP4 export when ready
        src: asset('video/Windmill Animation.mkv'),
    },
    {
        title: 'Logo Animation',
        kind: '3D animation',
        type: 'video',
        src: asset('video/Logo V3.mp4'),
        blackBg: true,
    },
];
