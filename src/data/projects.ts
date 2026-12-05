import { asset } from '../asset';

export interface Shot {
    src: string;
    caption: string;
    alt: string;
}

export interface ProjectLink {
    label: string;
    href: string;
    icon: string;
}

export interface Project {
    kind: string;
    title: string;
    role: string;
    desc: string;
    points: string[];
    tags: string[];
    links: ProjectLink[];
    note?: string;
    gallery?: Shot[];
    img?: string;
    alt?: string;
}

const projects = {
    maizenex: {
        kind: 'Android app · Capstone project',
        title: 'MaizeNex: Corn Nutrient Deficiency Detector',
        role: 'Front-End Developer & UI/UX Designer · Team project',
        desc: 'An Android app that detects nitrogen, phosphorus, and potassium deficiencies from a photo of a corn leaf using an on-device TensorFlow Lite (MobileNetV3) model, then recommends matching fertilizers.',
        points: [
            'Designed and built 12 screens, including camera capture, results, a multi-sample field assessment with severity rating, scan history, weather, and a community feed',
            'Dark mode and English/Filipino language support',
            'Connected Firebase Auth, Firestore, and Storage, and sent weather requests through Cloud Functions so the API key never ships in the app',
            "Merged and tested teammates' feature branches over 8 integration rounds while keeping the build, tests, and lint passing"
        ],
        tags: ['Kotlin', 'XML', 'Firebase', 'TensorFlow Lite', 'CameraX', 'ML Kit', 'Android Studio'],
        note: 'Capstone code is private (team project).',
        links: []
    },
    curra: {
        kind: 'Full-stack web app',
        title: 'Curra: Personal Finance Tracker',
        role: 'Full-Stack Web Developer',
        desc: 'Log income and expenses, track savings goals, and set daily spending budgets.',
        points: [
            'Responsive Chart.js dashboards, PDF reports, CSV import/export, live exchange rates, notifications, and a light/dark theme',
            'Designed the Supabase (PostgreSQL) database with Row Level Security so each user sees only their own records',
            'Savings goals that can be shared across groups of users'
        ],
        tags: ['HTML5/CSS3', 'JavaScript', 'Bootstrap', 'Chart.js', 'Supabase', 'PostgreSQL'],
        gallery: [
            { src: asset('img/projects/curra-dashboard.webp'), caption: 'Dashboard: savings, this month\'s expenses and income, and a money flow chart', alt: 'Curra dashboard with savings, expenses, and income cards above a monthly money flow chart' },
            { src: asset('img/projects/curra-expenses.webp'), caption: 'Daily expense tracker: a week strip, categories, and a daily receipt', alt: 'Curra daily expense tracker with a week strip, an add expense form, and a receipt' },
            { src: asset('img/projects/curra-savings.webp'), caption: 'Shared savings: members log what they put aside toward one goal', alt: 'Curra shared savings page with the total saved, a progress bar, and members' },
            { src: asset('img/projects/curra-currency.webp'), caption: 'Currency: a converter and exchange rate trends', alt: 'Curra currency page with a converter and a 30 day exchange rate chart' }
        ],
        links: [{ label: 'Live site', href: 'https://she1028.github.io/Curra/', icon: 'box-arrow-up-right' }]
    },
    ymzm: {
        kind: 'Catering booking site',
        title: 'YMZM Catering & Event Rentals',
        role: 'Front-End Developer & UI/UX Designer',
        desc: 'The responsive front end of a catering booking and event rental website.',
        points: [
            'Built the landing page, catering packages, food menu, rentals catalog, and sign-in/sign-up pages',
            'Designed the booking flow, from choosing and customizing a package to requesting a quote and confirming a reservation',
            'Automatic email confirmations and quotations for customers, plus an admin side where the catering head approves and manages bookings'
        ],
        tags: ['PHP', 'CSS3', 'JavaScript', 'Bootstrap', 'Email Integration', 'MySQL'],
        gallery: [
            { src: asset('img/projects/ymzm-home.webp'), caption: 'Homepage: catering and event rentals', alt: 'YMZM Catering homepage with the headline Good food, beautifully served' },
            { src: asset('img/projects/ymzm-menu.webp'), caption: 'Food menu highlights', alt: 'YMZM food menu section with Chicken Adobo, Garlic Butter Shrimp, Lumpiang Sariwa, and Onion Rings' },
            { src: asset('img/projects/ymzm-rentals.webp'), caption: 'Event rentals by category', alt: 'YMZM rentals section with tenting, chairs, tableware, and decorations' }
        ],
        links: [{ label: 'View code', href: 'https://github.com/she1028/YMZM', icon: 'github' }]
    },
    elnido: {
        kind: 'Travel website',
        title: 'El Nido, Palawan',
        role: 'Designer & Developer',
        desc: 'A travel site for El Nido with a photo gallery, tour packages you can filter by tour type, guides to the top spots, and an embedded Google Map.',
        points: [],
        tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
        img: asset('img/projects/elnido.jpg'), alt: 'El Nido website hero',
        gallery: [
            { src: asset('img/projects/elnido-packages.png'), caption: 'Tour packages you can filter by tour type', alt: 'El Nido tour packages list with filter buttons and prices per person' },
            { src: asset('img/projects/elnido-spots.webp'), caption: 'Top spots: overview, activities, and location', alt: 'El Nido top spots page showing Big Lagoon with its activities and address' },
            { src: asset('img/projects/elnido-explore.webp'), caption: 'Explore more places in the Philippines', alt: 'Explore More section with Hundred Islands, Baguio, Tagaytay, and Banaue cards' },
            { src: asset('img/projects/elnido-map.png'), caption: 'Location map with an embedded Google Map', alt: 'Location Map section with an embedded Google Map of El Nido, Palawan' }
        ],
        links: [
            { label: 'Live site', href: 'https://she1028.github.io/ElNido/', icon: 'box-arrow-up-right' },
            { label: 'View code', href: 'https://github.com/she1028/ElNido', icon: 'github' }
        ]
    },
    recimeals: {
        kind: 'Recipe website',
        title: 'ReciMeals',
        role: 'Designer & Developer',
        desc: 'A recipe website with breakfast, lunch and dinner, and dessert categories, a recipe search page, and pages for each recipe.',
        points: [],
        tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'API Integration'],
        img: asset('img/projects/recimeals.jpg'), alt: 'ReciMeals website hero',
        gallery: [
            { src: asset('img/projects/recimeals-about.png'), caption: 'About: recipes grouped by meal', alt: 'ReciMeals about section with Breakfast, Lunch and Dinner, and Desserts and Snacks boxes' },
            { src: asset('img/projects/recimeals-categories.webp'), caption: 'Food categories in a photo strip', alt: 'ReciMeals food categories strip with one dish highlighted in color' },
            { src: asset('img/projects/recimeals-search.webp'), caption: 'Search by category or meal name', alt: 'ReciMeals search results for cake showing four recipe cards' },
            { src: asset('img/projects/recimeals-recipe.webp'), caption: 'Recipe page with instructions and ingredients', alt: 'ReciMeals apple cake recipe page with category, area, instructions, and ingredients' }
        ],
        links: [
            { label: 'Live site', href: 'https://she1028.github.io/ReciMeals/', icon: 'box-arrow-up-right' },
            { label: 'View code', href: 'https://github.com/she1028/ReciMeals', icon: 'github' }
        ]
    },
    renaissance: {
        kind: 'Early project',
        title: 'Renaissance Gallery',
        role: 'Designer & Developer',
        desc: 'An art gallery site showcasing Renaissance paintings and sculptures, with artwork details loaded from a JavaScript data file.',
        points: [],
        tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
        img: asset('img/projects/renaissance.jpg'), alt: 'Renaissance Gallery hero',
        links: [
            { label: 'Live site', href: 'https://she1028.github.io/Renaissance_Gallery/', icon: 'box-arrow-up-right' },
            { label: 'View code', href: 'https://github.com/she1028/Renaissance_Gallery', icon: 'github' }
        ]
    },
    ipad: {
        kind: 'Early project',
        title: 'iPad Air Product Page',
        role: 'Designer & Developer',
        desc: "A product landing page in the style of Apple's iPad Air page, with a hero video, feature sections, and tech specs.",
        points: [],
        tags: ['HTML', 'CSS', 'Bootstrap'],
        img: asset('img/projects/ipad-air.jpg'), alt: 'iPad Air product page hero',
        links: [
            { label: 'Live site', href: 'https://she1028.github.io/Apple_iPad_Air/', icon: 'box-arrow-up-right' },
            { label: 'View code', href: 'https://github.com/she1028/Apple_iPad_Air', icon: 'github' }
        ]
    },
    calculator: {
        kind: 'Early project',
        title: 'Calculator',
        role: 'Designer & Developer',
        desc: 'A working calculator with basic operations, percent, delete, clear, and a calculation history.',
        points: [],
        tags: ['HTML', 'CSS', 'JavaScript'],
        img: asset('img/projects/calculator.jpg'), alt: 'Calculator app',
        links: [
            { label: 'Live site', href: 'https://she1028.github.io/Calculator/', icon: 'box-arrow-up-right' },
            { label: 'View code', href: 'https://github.com/she1028/Calculator', icon: 'github' }
        ]
    }
} satisfies Record<string, Project>;

export type ProjectId = keyof typeof projects;

export const PROJECTS: Record<ProjectId, Project> = projects;
