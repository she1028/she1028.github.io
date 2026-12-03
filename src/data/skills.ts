export interface SkillGroup {
    id: string;
    title: string;
    icon: string;
    skills: string[];
    // one line about where these were used
    note?: string;
    // skill name → logo file in public/img/tools/
    logos?: Record<string, string>;
    // skill name → short line, shown as tiles instead of chips
    details?: Record<string, string>;
    // big logo tiles shown above the chips
    apps?: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
    {
        id: 'front',
        title: 'Front-End',
        icon: 'window',
        skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Bootstrap', 'Tailwind CSS', 'Responsive Web Design', 'Chart.js'],
        note: 'Where I spend most of my time: responsive layouts, components and charts.',
        logos: { TypeScript: 'typescript', 'React.js': 'react', Bootstrap: 'bootstrap' },
    },
    {
        id: 'mobile',
        title: 'Mobile',
        icon: 'phone',
        skills: ['Kotlin', 'Android XML Layouts', 'CameraX', 'Localization (EN/FIL)'],
        note: 'Built MaizeNex with these.',
        apps: ['kotlin', 'androidstudio'],
    },
    {
        id: 'backend',
        title: 'Back-End & Databases',
        icon: 'database',
        skills: ['Firebase Auth', 'Cloud Firestore', 'Firebase Storage', 'Cloud Functions', 'Supabase', 'PostgreSQL (RLS)', 'REST APIs', 'Vercel'],
        note: 'Firebase powers MaizeNex. Supabase with Row Level Security powers Curra.',
        logos: {
            'Firebase Auth': 'firebase',
            'Cloud Firestore': 'firebase',
            'Firebase Storage': 'firebase',
            'Cloud Functions': 'firebase',
            Supabase: 'supabase',
            'PostgreSQL (RLS)': 'supabase',
            Vercel: 'vercel',
        },
    },
    {
        id: 'ai',
        title: 'AI & ML',
        icon: 'cpu',
        skills: ['TensorFlow Lite', 'Image Classification', 'ML Kit'],
        note: 'An on-device MobileNetV3 model reads corn leaves in MaizeNex.',
    },
    {
        id: 'languages',
        title: 'Other Languages',
        icon: 'code-slash',
        skills: ['Python', 'PHP', 'SQL', 'MySQL'],
        details: {
            Python: 'Data science basics',
            PHP: 'YMZM back end',
            SQL: 'Queries and joins',
            MySQL: 'YMZM bookings',
        },
    },
    {
        id: 'tools',
        title: 'Tools & Design',
        icon: 'tools',
        skills: ['Git & GitHub', 'Android Studio', 'VS Code', 'Figma', 'Canva', 'Blender'],
    },
];

export const LEARNING = [
    { name: 'React', note: 'This portfolio runs on it' },
    { name: 'Advanced JavaScript', note: 'Going past the basics' },
];

export const SKILL_COUNT = new Set(SKILL_GROUPS.flatMap((g) => g.skills.map((s) => s.toLowerCase()))).size;
