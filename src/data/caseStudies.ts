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
}

const maizeScreen = (tab: string, img: string, caption: string, alt: string): Screen =>
    ({ tab, src: asset(`img/projects/maizenex/${img}.webp`), caption, alt });

const gallery = (id: ProjectId, tabs: string[]): Screen[] =>
    PROJECTS[id].gallery!.map((shot, i) => ({ ...shot, tab: tabs[i] }));

const cover = (id: ProjectId): Screen[] => {
    const { img, alt, title } = PROJECTS[id];
    return [{ tab: title, src: img!, alt: alt!, caption: title }];
};

const curraScreen = (tab: string, file: string, caption: string, alt: string): Screen =>
    ({ tab, src: asset(`img/projects/curra/${file}`), caption, alt });

const webScreen = (folder: ProjectId, tab: string, file: string, caption: string, alt: string): Screen =>
    ({ tab, src: asset(`img/projects/${folder}/${file}`), caption, alt });

// the front page stays first, ahead of any newer screenshots
const front = (id: ProjectId): Screen => ({ ...cover(id)[0], tab: 'Home', caption: 'Front page' });

const curraScreens: Screen[] = [
    curraScreen('Log in', 'curra-login.webp', 'Log in to your account', 'Curra log in page with email and password fields'),
    curraScreen('Overview', 'curra-overview.webp', 'Overview: savings, expenses, income, today at a glance, and money flow', 'Curra overview dashboard with savings, expenses, and income cards above a monthly money flow chart'),
    curraScreen('Transactions', 'curra-transactions.webp', 'Transactions: searchable timeline with category filters, spending breakdown, and CSV export', 'Curra transactions page with money in, money out, savings moves, search filters, and a timeline'),
    curraScreen('Income', 'curra-income.webp', 'Income: add money in and review past entries', 'Curra income page with remaining income cards, an add income form, and past entries'),
    curraScreen('Expenses', 'curra-expenses.webp', 'Daily expense tracker: a week strip, categories, and a daily receipt', 'Curra daily expense tracker with a 7-day strip, an add expense form, and a daily receipt card'),
    curraScreen('Savings', 'curra-savings.webp', 'Savings: add to savings and track how it grew over time', 'Curra savings page with total savings, an add to savings form, and a monthly growth chart'),
    curraScreen('Reports', 'curra-reports.webp', 'Reports: income vs. expenses chart, spending by category, and PDF export', 'Curra reports page with total income and expenses, a comparison chart, and category breakdown'),
    curraScreen('Currency', 'curra-currency.webp', 'Currency: display preference, live converter, and 30-day exchange rate trends', 'Curra currency page with a converter and a 30-day USD to PHP exchange rate trend chart'),
    curraScreen('Settings', 'curra-settings.webp', 'Settings: switch appearance theme and choose which pages appear in the side menu', 'Curra settings page with a theme selector and sidebar menu toggles'),
    curraScreen('Profile', 'curra-profile.webp', 'Profile: manage account details and update password', 'Curra profile page with account summary, personal info form, and password update fields'),
];

export const CASE_STUDIES: Record<ProjectId, CaseStudy> = {
    maizenex: {
        name: 'MaizeNex',
        tagline: 'A mobile decision support system for corn nutrient deficiency detection and crop management.',
        overview: [
            'MaizeNex is a mobile decision support system built as a team capstone project for corn farmers in Padre Garcia, Batangas. It detects nitrogen, phosphorus, and potassium deficiencies from corn leaf photos using an on-device TensorFlow Lite (MobileNetV3) model.',
            'Beyond leaf scanning, the app classifies deficiency severity across the affected field, recommends fertilizers based on Days of Planting (DAP), and provides plant-specific management approaches to help farmers make timely, accurate decisions that boost productivity and cut costs.',
        ],
        problem: "Corn is a staple crop that supports farmers' livelihoods in Padre Garcia, Batangas, yet nutrient deficiencies—such as nitrogen yellowing and phosphorus stunting—can reduce yields by up to 30% annually and drive up crop management costs. Manual observation is slow and error-prone, and without reliable tools to monitor crop health, many farmers rely on personal assumptions when applying fertilizers, leading to late detection, inappropriate fertilizer use, and lower profits.",
        role: "I worked on this team project as a front-end developer and UI/UX designer alongside a co-designer for UX and front-end, and also helped with the back-end. Together we designed and built 12 screens in Kotlin and XML, while I also helped connect the app to Firebase (Auth, Firestore, Storage, and Cloud Functions) and integrated my teammates' feature branches.",
        approach: [
            'We designed and built the app around one main task, scanning a leaf, with a shared header and bottom navigation so the other tools stay within reach. A single scan gives a quick diagnosis with plant-specific guidance, while a multi-sample field assessment classifies deficiency severity across the field and recommends fertilizers based on Days of Planting (DAP).',
            'We also added English and Filipino language support and dark mode, and routed weather requests through Cloud Functions so the API key never ships inside the app.',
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
        result: "A working mobile decision support app for corn farmers in Padre Garcia, Batangas, taking them from a leaf photo to a severity rating, DAP-based fertilizer recommendation, and plant-specific care approach in English or Filipino. I merged and tested the team's work over 8 integration rounds, keeping the build, tests, and lint passing.",
        shape: 'phone',
        screens: [
            maizeScreen('Welcome', 'maizenex', 'Welcome screen with a language switcher', 'MaizeNex welcome screen with Create Account and Log In buttons'),
            maizeScreen('Home', 'maizenex-home', 'Live weather, quick leaf scan, and recent scans', 'MaizeNex home screen with a weather card and recent scans'),
            maizeScreen('Results', 'maizenex-results', 'Field assessment: multi-sample results with severity', 'MaizeNex assessment results with two leaf samples and severity rated Severe'),
            maizeScreen('Community', 'maizenex-community', 'Community feed with sensitive-photo blur', 'MaizeNex community feed with a blurred sensitive photo'),
            maizeScreen('Facts', 'maizenex-facts', 'Articles on corn care and nutrient deficiencies', 'MaizeNex facts screen listing articles about corn care'),
        ],
    },
    curra: {
        name: 'Curra',
        tagline: 'A personal finance tracker with dashboards, budgets, and shared savings goals.',
        overview: [
            'Curra is a full-stack personal finance tracker built to help users manage everyday money in one place. You can log income and daily expenses, track personal and shared savings goals, set daily spending budgets, and review your balance at a glance through interactive Chart.js dashboards.',
            'Beyond basic tracking, the app supports PDF reports, CSV import and export, live currency conversion with 30-day exchange rate trends, account notifications, and a light and dark theme—all backed by Supabase authentication and a PostgreSQL database.',
        ],
        problem: "Managing personal finances often gets scattered across notes, spreadsheets, and separate apps, making it hard to see what came in, what went out, and how much was actually saved. Without a clear daily picture and structured history, staying within a budget or tracking a shared goal with family or friends quickly becomes messy. Curra brings income, daily expenses, savings, and currency tools together into a single, organized workspace.",
        role: "I designed and built Curra on my own as a full-stack web developer. On the front end, I built the responsive pages, forms, and Chart.js visualizations with HTML5, CSS3, Bootstrap, and JavaScript. On the back end, I designed the PostgreSQL schema in Supabase, configured authentication, and wrote Row Level Security policies to protect every user's financial records.",
        approach: [
            'I gave each type of money activity its own dedicated page—Income, Daily Expenses with a week strip and daily receipt, Savings with a monthly growth chart, and Currency conversion—so there is never any guesswork about where an entry belongs. The dashboard then pulls everything together into summary cards and a money flow chart for quick review.',
            'Because financial records are sensitive, I enforced privacy at the database level with Supabase Row Level Security so users can only access their own entries. For group goals, I built shared savings spaces using invite codes where members can log contributions toward a common target and watch the progress bar move together.',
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
        result: 'A live, responsive full-stack web application featuring Chart.js dashboards, daily expense receipts, personal and shared savings goals, PDF reports, CSV import and export, live exchange rates, and light and dark themes—secured with PostgreSQL Row Level Security and email verification codes.',
        shape: 'wide',
        screens: curraScreens,
    },
    ymzm: {
        name: 'YMZM Catering',
        tagline: 'Catering packages and event rentals, from browsing to a confirmed booking.',
        overview: [
            'YMZM Catering & Event Rentals is a responsive web application built as a team project to bring catering packages, food menus, and event equipment rentals into one online booking experience. Visitors can explore dishes and rental categories, customize packages for their event, and submit reservation requests without back-and-forth messaging.',
            'The system connects customer bookings with automatic email quotations and confirmations, paired with an admin side where the catering head can review, approve, and manage incoming reservations.',
        ],
        problem: 'Planning catering and event rentals usually involves piecing together menus, equipment lists, and pricing through scattered messages or phone calls. Customers struggle to compare packages and estimate costs clearly, while catering staff have to track inquiries and approvals manually. YMZM streamlines both sides by turning browsing, customization, quoting, and reservation management into one structured online flow.',
        role: "I worked on this team project as a front-end developer and UI/UX designer alongside a co-designer for UX and front-end. Together we designed the layout and booking experience and built the responsive landing page, catering packages view, food menu showcase, categorized event rentals catalog, and customer sign-in and sign-up pages using HTML, CSS3, Bootstrap, and JavaScript, integrating with the team's PHP and MySQL back end.",
        approach: [
            'We organized the site around how customers naturally plan an event: first presenting the brand and signature dishes on the homepage and food menu, then letting visitors browse rentals by category—such as tenting, chairs, tableware, and decorations—before stepping into package selection.',
            'For the reservation flow, we broke the process into clear stages—choosing and customizing a package, requesting a quote, and confirming the booking—so users always know what step they are on and what details are needed before submitting.',
        ],
        result: 'A responsive catering and event rental platform where customers can browse menus and equipment, customize packages, and receive automatic email quotations and booking confirmations, while the catering head can approve and manage reservations from the admin side.',
        shape: 'wide',
        screens: gallery('ymzm', ['Home', 'Food menu', 'Rentals']),
    },
    elnido: {
        name: 'El Nido, Palawan',
        tagline: 'A travel site for El Nido.',
        overview: [
            'El Nido, Palawan is a responsive travel website designed to help visitors explore the destination and plan their trip in one place. It combines destination photography, guides to top island spots, filterable tour packages with per-person pricing, and an embedded Google Map for location reference.',
            'Built with HTML, CSS, Bootstrap, and JavaScript, the site also features an Explore More section highlighting other Philippine travel destinations such as Hundred Islands, Baguio, Tagaytay, and Banaue.',
        ],
        problem: 'Travelers researching a trip to El Nido often have to jump between separate blogs, tour sheets, and map apps just to see what each spot looks like, which tour covers it, and how much it costs. The goal was to bring visual inspiration, tour comparison, spot details, and geography together in one clean, easy-to-browse site.',
        role: 'I designed and developed the entire website from layout and visual hierarchy to interactive filtering and responsive styling using HTML, CSS, Bootstrap, and JavaScript.',
        approach: [
            'I structured the site so visitors move smoothly from visual discovery to practical planning: opening with a full-bleed hero and gallery, then presenting top spots like Big Lagoon with clear summaries, activities, and location details.',
            'For the tour packages section, I added client-side filter buttons by tour type so visitors can narrow options and compare prices per person without reloading the page, followed by an embedded Google Map so travelers can immediately orient themselves in El Nido.',
        ],
        result: 'A live, responsive travel website for El Nido, Palawan that pairs destination photography and spot guides with interactive tour package filtering and an embedded location map.',
        shape: 'wide',
        screens: [front('elnido'), ...gallery('elnido', ['About', 'Gallery', 'Packages', 'Top spots', 'Explore', 'Location'])],
    },
    recimeals: {
        name: 'ReciMeals',
        tagline: 'A recipe website with categories and search.',
        overview: [
            'ReciMeals is a recipe discovery website powered by a live recipe API. Visitors can browse meals grouped into Breakfast, Lunch and Dinner, and Desserts and Snacks, explore categories through an interactive photo strip, and search dishes by meal name or category.',
            "Selecting any recipe opens a dedicated detail page that displays the dish's category, culinary area, ingredient list, and step-by-step cooking instructions in a clean, readable layout.",
        ],
        problem: 'Deciding what to cook is often frustrating when recipe sites feel cluttered or force users to dig through long posts just to find ingredients and steps. ReciMeals focuses on quick meal discovery—making it easy to browse by meal time, search for a specific dish, and jump straight to clear cooking instructions.',
        role: 'I designed and developed ReciMeals on my own using HTML, CSS, Bootstrap, and JavaScript, handling both the responsive interface and the JavaScript API integration that fetches and renders recipe data dynamically.',
        approach: [
            'I organized the browsing experience into two clear paths: visual exploration on the homepage—with meal-type sections and a category photo strip that highlights the focused dish in color—and direct lookup on the search page by meal name or category.',
            "On the technical side, I connected the search and detail views to a recipe API so cards and full recipe pages populate dynamically with each dish's image, category, origin, ingredients, and preparation steps without hard-coding individual recipes.",
        ],
        result: 'A live, responsive recipe website backed by API integration, offering meal-based browsing, category and keyword search, and structured recipe detail pages ready for everyday cooking.',
        shape: 'wide',
        screens: [front('recimeals'), ...gallery('recimeals', ['About', 'Categories', 'Search', 'Recipe'])],
    },
    renaissance: {
        name: 'Renaissance Gallery',
        tagline: 'Renaissance paintings and sculptures in one gallery.',
        overview: [
            'Renaissance Gallery is a curated art gallery website showcasing classic Renaissance paintings and sculptures in a museum-inspired layout. It opens with a featured painting in a gold frame, moves through framed painting and sculpture collections, and closes with a directory of master artists and their eras.',
            'Built as one of my early front-end projects with HTML, CSS, Bootstrap, and JavaScript, the site loads its artwork catalog from a structured JavaScript data file rather than hard-coding each card by hand.',
        ],
        problem: 'Presenting a collection of artworks on the web means giving each piece room to stand out while keeping metadata—like the artist, year, and medium—consistent and easy to scan. Writing separate HTML blocks for every painting and sculpture would also make the gallery tedious to expand or maintain.',
        role: 'I designed and built the site myself, crafting the gallery-inspired framed card styling in CSS and Bootstrap and writing the JavaScript logic that populates the paintings, sculptures, and artwork details from a single data file.',
        approach: [
            'I styled the page to echo an exhibition wall, pairing framed artwork cards with clear typography so paintings and sculptures feel curated rather than crowded. Each painting and sculpture entry surfaces key details such as artist, date, and materials right alongside the work.',
            'Instead of duplicating markup for every piece, I separated the catalog into a JavaScript data file and rendered the gallery items dynamically. That kept the HTML clean and made adding or editing artworks a simple data update.',
        ],
        result: 'A live, data-driven Renaissance art gallery website featuring framed painting and sculpture collections and a master artists directory—an early project that taught me the value of separating content from layout.',
        shape: 'wide',
        screens: [
            webScreen('renaissance', 'Home', 'renaissance-hero.webp', 'Front page with a featured painting', 'Renaissance Gallery front page with a headline and Saint George and the Dragon in a gold frame'),
            webScreen('renaissance', 'Paintings', 'renaissance-paintings.webp', 'On the wall: paintings in framed cards', 'Renaissance Gallery paintings section with four framed paintings and their titles'),
            webScreen('renaissance', 'Sculpture', 'renaissance-sculpture.webp', 'Sculpture: details for each work', 'Renaissance Gallery sculpture section with four framed sculptures, artists, dates, and materials'),
            webScreen('renaissance', 'The masters', 'renaissance-masters.webp', 'The masters and footer', 'Renaissance Gallery footer with a list of master artists and their years'),
        ],
    },
    ipad: {
        name: 'iPad Air Product Page',
        tagline: "A landing page in the style of Apple's iPad Air page.",
        overview: [
            "The iPad Air Product Page is a responsive product landing page crafted in the style of Apple's official iPad Air showcase. It pairs bold typography and generous whitespace with a hero video, feature highlights, and a structured tech specs breakdown.",
            'Built as one of my early projects using HTML, CSS, and Bootstrap, it focuses on visual hierarchy, pacing, and presenting hardware features—like the M3 chip and Liquid Retina Display—in a clean commercial layout.',
        ],
        problem: 'A hardware product page has to communicate both design appeal and technical specs without overwhelming the visitor. The challenge was recreating that calm, editorial flow—where every section builds interest in a clear sequence from the opening visual down to the final call to action.',
        role: 'I designed and coded the landing page on my own using HTML, CSS, and Bootstrap, focusing on section spacing, responsive card layouts, visual balance, and smooth presentation across screen sizes.',
        approach: [
            'I laid out the page in a deliberate product-story order: opening with a high-impact hero video, large title, and Buy Now and Explore features actions, then transitioning into four scannable key specs covering display, M3 chip, camera, and storage.',
            'Below the specs, I built a Take a closer look section featuring Models and Liquid Retina Display cards, followed by a focused Find your iPad Air closing banner above the footer so visitors always have a clear next step.',
        ],
        result: "A live, responsive product landing page inspired by Apple's iPad Air showcase—an early front-end exercise in typography, visual pacing, and clean Bootstrap layout design.",
        shape: 'wide',
        screens: [
            webScreen('ipad', 'Hero', 'ipad-hero.webp', 'Hero with the product name and calls to action', 'iPad Air product page hero with a large title and Buy Now and Explore features buttons'),
            webScreen('ipad', 'Specs', 'ipad-specs.webp', 'Key specs: display, chip, camera, storage', 'iPad Air product page showing an iPad above four key specs: display, M3 chip, camera, and storage'),
            webScreen('ipad', 'Closer look', 'ipad-closer-look.webp', 'Take a closer look: models and display cards', 'iPad Air product page with Models and Liquid Retina Display cards'),
            webScreen('ipad', 'Buy', 'ipad-cta.webp', 'Closing call to action and footer', 'iPad Air product page closing banner reading Find your iPad Air, above the footer'),
        ],
    },
};

// order of the "next case study" links
export const CASE_ORDER = Object.keys(CASE_STUDIES) as ProjectId[];
