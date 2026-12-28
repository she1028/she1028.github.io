export interface ExploreItem {
    num: string;
    label: string;
    title: string;
    desc: string;
    href: string;
}

export const EXPLORE_ITEMS: ExploreItem[] = [
    {
        num: '01',
        label: 'Projects',
        title: "Things I've built.",
        desc: 'From interface design to working web and mobile applications.',
        href: '#projects',
    },
    {
        num: '02',
        label: 'Skills',
        title: 'What I work with.',
        desc: 'Front-end first, with mobile, data, and design tools.',
        href: '#skills',
    },
    {
        num: '03',
        label: 'Journey',
        title: 'Moments & certificates.',
        desc: 'Academic milestones, seminars, and earned credentials.',
        href: '#journey',
    },
    {
        num: '04',
        label: 'About',
        title: 'A student who learns by building.',
        desc: '4th-year BSIT student at PUP – Santo Tomas.',
        href: '#about',
    },
    {
        num: '05',
        label: 'Contact',
        title: 'Looking for an intern?',
        desc: 'Open to a 500-hour OJT — on-site, hybrid, or remote.',
        href: '#contact',
    },
];
