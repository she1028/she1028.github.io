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
        role: 'Front-End & UI/UX Co-Designer, Back-End Support · Team project',
        desc: 'A mobile decision support system for corn farmers in Padre Garcia, Batangas that detects nitrogen, phosphorus, and potassium deficiencies from leaf photos using an on-device TensorFlow Lite (MobileNetV3) model, classifies field severity, and recommends fertilizers based on Days of Planting (DAP).',
        points: [
            'Co-designed and built 12 screens with a UX and front-end teammate, including camera capture, results with DAP-based fertilizer and plant-specific recommendations, a multi-sample field assessment with severity rating, scan history, weather, and a community feed',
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
            { src: asset('img/projects/curra/curra-login.webp'), caption: 'Log in to your account', alt: 'Curra log in page with email and password fields' },
            { src: asset('img/projects/curra/curra-overview.webp'), caption: 'Overview: savings, expenses, income, today at a glance, and money flow', alt: 'Curra overview dashboard with savings, expenses, and income cards above a monthly money flow chart' },
            { src: asset('img/projects/curra/curra-transactions.webp'), caption: 'Transactions: searchable timeline with category filters, spending breakdown, and CSV export', alt: 'Curra transactions page with money in, money out, savings moves, search filters, and a timeline' },
            { src: asset('img/projects/curra/curra-income.webp'), caption: 'Income: add money in and review past entries', alt: 'Curra income page with remaining income cards, an add income form, and past entries' },
            { src: asset('img/projects/curra/curra-expenses.webp'), caption: 'Daily expense tracker: a week strip, categories, and a daily receipt', alt: 'Curra daily expense tracker with a 7-day strip, an add expense form, and a daily receipt card' },
            { src: asset('img/projects/curra/curra-savings.webp'), caption: 'Savings: add to savings and track how it grew over time', alt: 'Curra savings page with total savings, an add to savings form, and a monthly growth chart' },
            { src: asset('img/projects/curra/curra-reports.webp'), caption: 'Reports: income vs. expenses chart, spending by category, and PDF export', alt: 'Curra reports page with total income and expenses, a comparison chart, and category breakdown' },
            { src: asset('img/projects/curra/curra-currency.webp'), caption: 'Currency: display preference, live converter, and 30-day exchange rate trends', alt: 'Curra currency page with a converter and a 30-day USD to PHP exchange rate trend chart' },
            { src: asset('img/projects/curra/curra-settings.webp'), caption: 'Settings: switch appearance theme and choose which pages appear in the side menu', alt: 'Curra settings page with a theme selector and sidebar menu toggles' },
            { src: asset('img/projects/curra/curra-profile.webp'), caption: 'Profile: manage account details and update password', alt: 'Curra profile page with account summary, personal info form, and password update fields' }
        ],
        links: [{ label: 'Live site', href: 'https://she1028.github.io/Curra/', icon: 'box-arrow-up-right' }]
    },
    ymzm: {
        kind: 'Catering booking site · Team project',
        title: 'YMZM Catering & Event Rentals',
        role: 'Front-End & UI/UX Co-Designer · Team project',
        desc: 'A team-built catering booking and event rental website where I co-designed the UX and built the responsive front end.',
        points: [
            'Co-designed and built the landing page, catering packages, food menu, rentals catalog, and sign-in/sign-up pages with a UX and front-end teammate',
            'Collaborated on the booking flow, from choosing and customizing a package to requesting a quote and confirming a reservation',
            'Team-built automatic email confirmations and quotations for customers, plus an admin side where the catering head approves and manages bookings'
        ],
        tags: ['PHP', 'CSS3', 'JavaScript', 'Bootstrap', 'Email Integration', 'MySQL'],
        gallery: [
            { src: asset('img/projects/ymzm/ymzm-home.webp'), caption: 'Homepage: catering and event rentals', alt: 'YMZM Catering homepage with the headline Good food, beautifully served' },
            { src: asset('img/projects/ymzm/ymzm-menu.webp'), caption: 'Food menu highlights', alt: 'YMZM food menu section with Chicken Adobo, Garlic Butter Shrimp, Lumpiang Sariwa, and Onion Rings' },
            { src: asset('img/projects/ymzm/ymzm-rentals.webp'), caption: 'Event rentals by category', alt: 'YMZM rentals section with tenting, chairs, tableware, and decorations' }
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
        img: asset('img/projects/elnido/elnido.webp'), alt: 'El Nido website hero with turquoise cove beach and Explore packages button',
        gallery: [
            { src: asset('img/projects/elnido/elnido-about.webp'), caption: 'About El Nido: overview and introduction', alt: 'About El Nido section introducing its lagoons, beaches, and coral reefs' },
            { src: asset('img/projects/elnido/elnido-gallery.webp'), caption: 'Scenes from the islands: photo gallery carousel', alt: 'Scenes from the islands carousel featuring an aerial beach view with navigation arrows' },
            { src: asset('img/projects/elnido/elnido-packages.webp'), caption: 'Tour packages you can filter by tour type', alt: 'El Nido tour packages list with category filter buttons and prices per person' },
            { src: asset('img/projects/elnido/elnido-spots.webp'), caption: 'Top spots: overview, activities, and location', alt: 'Top spots in El Nido section featuring Big Lagoon with activities, address, and map link' },
            { src: asset('img/projects/elnido/elnido-explore.webp'), caption: 'Beyond El Nido: more destinations across the Philippines', alt: 'Beyond El Nido section with cards for Hundred Islands, Baguio, Tagaytay, and Banaue Rice Terraces' },
            { src: asset('img/projects/elnido/elnido-map.webp'), caption: 'Location map with an embedded Google Map', alt: 'Location map section with an embedded Google satellite map of El Nido, Palawan' }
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
        img: asset('img/projects/recimeals/recimeals.webp'), alt: 'ReciMeals website hero',
        gallery: [
            { src: asset('img/projects/recimeals/recimeals-about.webp'), caption: 'About: recipes grouped by meal', alt: 'ReciMeals about section with Breakfast, Lunch and Dinner, and Desserts and Snacks boxes' },
            { src: asset('img/projects/recimeals/recimeals-categories.webp'), caption: 'Food categories in a photo strip', alt: 'ReciMeals food categories strip with one dish highlighted in color' },
            { src: asset('img/projects/recimeals/recimeals-search.webp'), caption: 'Search by category or meal name', alt: 'ReciMeals search results for cake showing four recipe cards' },
            { src: asset('img/projects/recimeals/recimeals-recipe.webp'), caption: 'Recipe page with instructions and ingredients', alt: 'ReciMeals apple cake recipe page with category, area, instructions, and ingredients' }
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
        img: asset('img/projects/renaissance/renaissance.webp'), alt: 'Renaissance Gallery hero',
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
        img: asset('img/projects/ipad/ipad-air.webp'), alt: 'iPad Air product page hero',
        links: [
            { label: 'Live site', href: 'https://she1028.github.io/Apple_iPad_Air/', icon: 'box-arrow-up-right' },
            { label: 'View code', href: 'https://github.com/she1028/Apple_iPad_Air', icon: 'github' }
        ]
    }
} satisfies Record<string, Project>;

export type ProjectId = keyof typeof projects;

export const PROJECTS: Record<ProjectId, Project> = projects;

const CURRA_PREVIEW_INDICES = [1, 2, 4, 5, 6];
export const CURRA_PREVIEW: Shot[] = CURRA_PREVIEW_INDICES.map((i) => PROJECTS.curra.gallery![i]);
