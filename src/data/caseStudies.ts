import { asset } from '../asset';
import { PROJECTS, type ProjectId, type Shot } from './projects';

export interface Screen extends Shot {
    tab: string;
}

export interface Challenge {
    title: string;
    problem: string;
    fix: string;
}

export interface CaseStudy {
    name: string;
    tagline: string;
    overview: string[];
    problem: string;
    role: string;
    approach: string[];
    challenges?: Challenge[];
    result: string;
    shape: 'phone' | 'wide';
    screens: Screen[];
    // placeholder drafts, replace with your own words
    reflection: { learned: string; next: string };
}

const maizeScreen = (tab: string, img: string, caption: string, alt: string): Screen =>
    ({ tab, src: asset(`img/projects/${img}.webp`), caption, alt });

const gallery = (id: ProjectId, tabs: string[]): Screen[] =>
    PROJECTS[id].gallery!.map((shot, i) => ({ ...shot, tab: tabs[i] }));

const cover = (id: ProjectId): Screen[] => {
    const { img, alt, title } = PROJECTS[id];
    return [{ tab: title, src: img!, alt: alt!, caption: title }];
};

const curraScreen = (tab: string, file: string, caption: string, alt: string): Screen =>
    ({ tab, src: asset(`img/projects/${file}`), caption, alt });

const webScreen = (tab: string, file: string, caption: string, alt: string): Screen =>
    ({ tab, src: asset(`img/projects/${file}`), caption, alt });

// the front page stays first, ahead of any newer screenshots
const front = (id: ProjectId): Screen => ({ ...cover(id)[0], tab: 'Home', caption: 'Front page' });

const curraScreens: Screen[] = [
    gallery('curra', ['Home'])[0],
    curraScreen('Log in', 'curra-login.png', 'Log in to your account', 'Curra log in page with email and password fields'),
    curraScreen('Dashboard', 'curra-dashboard-v2.png', 'Dashboard: savings, expenses, income, and money flow', 'Curra dashboard with savings, expenses, and income cards above a money flow chart'),
    curraScreen('Income', 'curra-income.webp', 'Income: add money in and review past entries', 'Curra income page with an add income form and a list of entries'),
    curraScreen('Savings', 'curra-savings-v2.png', 'Savings: add to savings and see how it grew', 'Curra savings page with totals, an add to savings form, and a monthly chart'),
    ...gallery('curra', ['Home', 'Expenses', 'Shared', 'Currency']).slice(1),
];

export const CASE_STUDIES: Record<ProjectId, CaseStudy> = {
    maizenex: {
        name: 'MaizeNex',
        tagline: 'Corn nutrient deficiency detection from a single leaf photo.',
        overview: [
            'MaizeNex is an Android app that detects nitrogen, phosphorus, and potassium deficiencies from a photo of a corn leaf, then recommends matching fertilizers.',
            'The detection runs on the device with a TensorFlow Lite (MobileNetV3) model. It was built as a team capstone project.',
        ],
        problem: 'Maize farmers need to know which nutrient a struggling plant is missing, and what to do about it. MaizeNex turns a photo of a leaf into an answer: nitrogen, phosphorus, potassium, or healthy, with fertilizer recommendations.',
        role: "I was the front-end developer and UI/UX designer on a team project. I designed and built 12 screens in Kotlin and XML, connected them to Firebase, and brought my teammates' feature branches together.",
        approach: [
            'I built the app around one main task, scanning a leaf, with a shared header and bottom navigation so the other tools stay within reach. A single scan gives a quick answer, while a field assessment looks at several samples and rates how severe the problem is.',
            'I added English and Filipino language support and dark mode. Weather requests go through Cloud Functions, so the API key never ships inside the app.',
        ],
        challenges: [
            {
                title: 'Healthy leaves were reported as deficient',
                problem: 'After a merge, the app skipped the "Healthy" result and showed the second-best guess instead.',
                fix: 'I restored the classifier so it returns its top result.',
            },
            {
                title: 'Large gallery photos',
                problem: 'Big phone photos could make the app run out of memory.',
                fix: 'I decoded gallery photos at a smaller size, and kept each one on screen while it uploaded so the wait is clear.',
            },
            {
                title: 'Mixed-language screens',
                problem: 'Some text stayed in English, and Filipino text boxes showed doubled hints.',
                fix: 'I filled in the missing Filipino strings and fixed the doubled hint text.',
            },
        ],
        result: "A working capstone app that takes a farmer from a leaf photo to a recommendation, in English or Filipino. I merged and tested the team's work over 8 integration rounds, keeping the build, tests, and lint passing.",
        shape: 'phone',
        screens: [
            maizeScreen('Welcome', 'maizenex', 'Welcome screen with a language switcher', 'MaizeNex welcome screen with Create Account and Log In buttons'),
            maizeScreen('Home', 'maizenex-home', 'Live weather, quick leaf scan, and recent scans', 'MaizeNex home screen with a weather card and recent scans'),
            maizeScreen('Results', 'maizenex-results', 'Field assessment: multi-sample results with severity', 'MaizeNex assessment results with two leaf samples and severity rated Severe'),
            maizeScreen('Community', 'maizenex-community', 'Community feed with sensitive-photo blur', 'MaizeNex community feed with a blurred sensitive photo'),
            maizeScreen('Facts', 'maizenex-facts', 'Articles on corn care and nutrient deficiencies', 'MaizeNex facts screen listing articles about corn care'),
        ],
        reflection: {
            learned: 'A model is only one part of the app. Testing after every merge matters, because a small change can quietly give farmers the wrong answer.',
            next: 'Test the scanner on more leaf photos taken in real field conditions, and ask farmers to try the app.',
        },
    },
    curra: {
        name: 'Curra',
        tagline: 'A personal finance tracker with dashboards, budgets, and shared savings goals.',
        overview: ['Curra is a personal finance tracker. You can log income and expenses, track savings goals, and set daily spending budgets.'],
        problem: 'Keeping track of money means knowing what came in, what went out, and what was set aside. Curra puts income, expenses, savings goals, and daily budgets in one place.',
        role: 'I built Curra on my own as a full-stack web developer: the interface in HTML, CSS, and JavaScript, and the database and accounts in Supabase.',
        approach: [
            'Each kind of money has one clear place to be added, so there is no guessing where an entry belongs. The dashboard then gathers everything into one view with charts.',
            'Because this is personal financial data, I used Row Level Security so each user sees only their own records. Saving with other people is handled separately, through shared savings with invite codes.',
        ],
        challenges: [
            {
                title: 'Cleared alerts coming back',
                problem: 'Deleting read notifications would let the same alert be created again.',
                fix: 'I marked them as cleared instead of deleting them, so the app still knows each alert was already sent.',
            },
            {
                title: 'Titles hidden on phones',
                problem: 'The fixed top bar on small screens covered the page titles.',
                fix: 'I added top spacing to page headers on small screens.',
            },
            {
                title: 'Protecting accounts',
                problem: 'A password alone is weak protection against repeated guessing.',
                fix: 'I added an emailed code after 3 wrong passwords, as well as for sign-up and password reset.',
            },
        ],
        result: 'A live, responsive web app with dashboards, reports with PDF export, shared savings, and light and dark themes.',
        shape: 'wide',
        screens: curraScreens,
        reflection: {
            learned: 'Security rules belong in the database, not only in the page. Planning the tables early made later features easier to add.',
            next: 'Ask a few people to use it for a month and simplify the screens they find confusing.',
        },
    },
    ymzm: {
        name: 'YMZM Catering',
        tagline: 'Catering packages and event rentals, from browsing to a confirmed booking.',
        overview: [PROJECTS.ymzm.desc],
        problem: 'Planning an event means choosing a package, adjusting it, and getting a price. The site brings those steps together online.',
        role: 'I was the front-end developer and UI/UX designer. I built the landing page, catering packages, food menu, rentals catalog, and sign-in and sign-up pages.',
        approach: [
            'I designed the booking flow in order: choose and customize a package, request a quote, then confirm the reservation.',
        ],
        result: 'A responsive site where customers get automatic email confirmations and quotations, with an admin side for the catering head to approve and manage bookings.',
        shape: 'wide',
        screens: gallery('ymzm', ['Home', 'Food menu', 'Rentals']),
        reflection: {
            learned: 'A booking flow is easier to build when every step is mapped out first.',
            next: 'Test the booking flow with real customers and shorten the steps that slow them down.',
        },
    },
    elnido: {
        name: 'El Nido, Palawan',
        tagline: 'A travel site for El Nido.',
        overview: [PROJECTS.elnido.desc],
        problem: 'Someone planning a trip wants to see the place, compare tours, and find where things are.',
        role: 'I designed and developed the site.',
        approach: ['I put a photo gallery, tour packages you can filter by tour type, guides to the top spots, and an embedded Google Map on one site.'],
        result: 'A live travel website built with HTML, CSS, Bootstrap, and JavaScript.',
        shape: 'wide',
        screens: [front('elnido'), ...gallery('elnido', ['Packages', 'Top spots', 'Explore', 'Location'])],
        reflection: {
            learned: 'Good photos and simple filters help people decide faster.',
            next: 'Make the images load faster on slow connections.',
        },
    },
    recimeals: {
        name: 'ReciMeals',
        tagline: 'A recipe website with categories and search.',
        overview: [PROJECTS.recimeals.desc],
        problem: 'Deciding what to cook is easier when recipes are grouped by meal and can be searched.',
        role: 'I designed and developed the site.',
        approach: ['I grouped recipes into breakfast, lunch and dinner, and dessert, added a recipe search page, and made a page for each recipe.'],
        result: 'A live recipe website that uses an API for its recipe features.',
        shape: 'wide',
        screens: [front('recimeals'), ...gallery('recimeals', ['About', 'Categories', 'Search', 'Recipe'])],
        reflection: {
            learned: 'Working with an API means planning for loading and for results that come back empty.',
            next: 'Let visitors save their favorite recipes.',
        },
    },
    renaissance: {
        name: 'Renaissance Gallery',
        tagline: 'Renaissance paintings and sculptures in one gallery.',
        overview: [PROJECTS.renaissance.desc],
        problem: 'An art gallery needs to show many works without writing a separate block of page code for each one.',
        role: 'I designed and developed the site.',
        approach: ['I kept the artwork details in a JavaScript data file that the page loads from.'],
        result: 'A live gallery site, one of my early projects.',
        shape: 'wide',
        screens: [
            webScreen('Home', 'renaissance-hero.webp', 'Front page with a featured painting', 'Renaissance Gallery front page with a headline and Saint George and the Dragon in a gold frame'),
            webScreen('Paintings', 'renaissance-paintings.webp', 'On the wall: paintings in framed cards', 'Renaissance Gallery paintings section with four framed paintings and their titles'),
            webScreen('Sculpture', 'renaissance-sculpture.webp', 'Sculpture: details for each work', 'Renaissance Gallery sculpture section with four framed sculptures, artists, dates, and materials'),
            webScreen('The masters', 'renaissance-masters.webp', 'The masters and footer', 'Renaissance Gallery footer with a list of master artists and their years'),
        ],
        reflection: {
            learned: 'Keeping content in a data file makes a page much easier to update.',
            next: 'Add filters by artist and type of work.',
        },
    },
    ipad: {
        name: 'iPad Air Product Page',
        tagline: "A landing page in the style of Apple's iPad Air page.",
        overview: [PROJECTS.ipad.desc],
        problem: 'A product page has to show what the product looks like and what it can do, in a clear order.',
        role: 'I designed and developed the page.',
        approach: ['I built it with a hero video, feature sections, and tech specs.'],
        result: 'A live landing page, one of my early projects.',
        shape: 'wide',
        screens: [
            webScreen('Hero', 'ipad-hero.webp', 'Hero with the product name and calls to action', 'iPad Air product page hero with a large title and Buy Now and Explore features buttons'),
            webScreen('Specs', 'ipad-specs.webp', 'Key specs: display, chip, camera, storage', 'iPad Air product page showing an iPad above four key specs: display, M3 chip, camera, and storage'),
            webScreen('Closer look', 'ipad-closer-look.webp', 'Take a closer look: models and display cards', 'iPad Air product page with Models and Liquid Retina Display cards'),
            webScreen('Buy', 'ipad-cta.webp', 'Closing call to action and footer', 'iPad Air product page closing banner reading Find your iPad Air, above the footer'),
        ],
        reflection: {
            learned: 'Spacing and large visuals do much of the work on a product page.',
            next: 'Check the video and layout on more screen sizes.',
        },
    },
    calculator: {
        name: 'Calculator',
        tagline: 'A working calculator with a calculation history.',
        overview: [PROJECTS.calculator.desc],
        problem: 'A calculator has to handle each button in the right order and let you check what you did before.',
        role: 'I designed and developed it.',
        approach: ['I added basic operations, percent, delete, clear, and a calculation history.'],
        result: 'A live calculator, one of my early projects.',
        shape: 'wide',
        screens: cover('calculator'),
        reflection: {
            learned: 'Small tools still need care with unusual input.',
            next: 'Add keyboard support.',
        },
    },
};

// order of the "next case study" links
export const CASE_ORDER = Object.keys(CASE_STUDIES) as ProjectId[];
