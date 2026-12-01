export interface Milestone {
    icon: string;
    date: string;
    title: string;
    org: string;
    desc: string;
    credential?: string;
}

const CERTIFICATE_ICON = 'patch-check-fill';

// ordered oldest to newest
export const JOURNEY: Milestone[] = [
    {
        icon: 'book-fill',
        date: 'Graduated 2023',
        title: 'Senior High School, STEM Strand',
        org: 'Malvar Senior High School · Poblacion, Malvar, Batangas',
        desc: 'Consistently With Honors.',
    },
    {
        icon: 'mortarboard-fill',
        date: '2023 – 2027 (expected)',
        title: 'BS Information Technology',
        org: 'PUP – Santo Tomas Branch · Santo Tomas, Batangas',
        desc: 'Consistent academic honors. Capstone: MaizeNex, an Android app that detects corn nutrient deficiencies with on-device machine learning.',
    },
    {
        icon: CERTIFICATE_ICON,
        date: 'October 2025',
        title: 'Data Science Essentials with Python',
        org: 'Cisco Networking Academy',
        desc: 'Python fundamentals for data analysis: working with data, basic statistics, and visualization.',
    },
    {
        icon: 'trophy-fill',
        date: '2026',
        title: "President's Lister",
        org: 'PUP – Santo Tomas Branch',
        desc: 'Academic honor for a semester GWA of 1.18.',
    },
    {
        icon: CERTIFICATE_ICON,
        date: 'October 2026',
        title: 'Responsive Web Design',
        org: 'freeCodeCamp',
        desc: 'Semantic HTML, modern CSS, Flexbox, Grid, and responsive layouts, practiced through hands-on projects.',
        credential: 'fcc-a3ed6823-bab3-4a02-a136-7acbcacc3ce8-rwdv9',
    },
];

export const CERTIFICATE_COUNT = JOURNEY.filter((m) => m.icon === CERTIFICATE_ICON).length;
