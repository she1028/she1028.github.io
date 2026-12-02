export interface Milestone {
    icon: string;
    date: string;
    title: string;
    org: string;
    desc: string;
    credential?: string;
    // link to the certificate, and a picture of it in public/
    link?: string;
    image?: string;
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
        image: 'img/certificates/data-science-python.png',
        link: 'img/certificates/Data_Science_Essentials_with_Python.pdf',
    },
    {
        icon: CERTIFICATE_ICON,
        date: 'December 2025',
        title: 'Seminar on AI and Machine Learning',
        org: 'PUP Research Institute for Strategic Foresight and Innovation',
        desc: 'Certificate of participation for "From Algorithms to Intelligence: Your Journey into Artificial Intelligence & Machine Learning", held at PUP Santo Tomas.',
        image: 'img/certificates/seminar-ai-ml.png',
        link: 'img/certificates/e-Certificate for Seminar on AI and ML.pdf',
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
        image: 'img/certificates/FCC certificate.png',
        link: 'https://freecodecamp.org/certification/fcc-a3ed6823-bab3-4a02-a136-7acbcacc3ce8/responsive-web-design-v9',
    },
];

// the order the Journey section shows the certificates in
const CERTIFICATE_ORDER = [
    'Data Science Essentials with Python',
    'Responsive Web Design',
    'Seminar on AI and Machine Learning',
];

export const CERTIFICATES = JOURNEY
    .filter((m) => m.icon === CERTIFICATE_ICON)
    .sort((a, b) => CERTIFICATE_ORDER.indexOf(a.title) - CERTIFICATE_ORDER.indexOf(b.title));

export const CERTIFICATE_COUNT = CERTIFICATES.length;
