export interface Tool {
    name: string;
    // file name in public/img/tools/
    logo: string;
    // for black logos that would vanish on the dark background
    invert?: boolean;
}

// logos are from Devicon (MIT), github.com/devicons/devicon
export const TOOLS: Tool[] = [
    { name: 'VS Code', logo: 'vscode' },
    { name: 'GitHub', logo: 'github', invert: true },
    { name: 'Git', logo: 'git' },
    { name: 'Figma', logo: 'figma' },
    { name: 'Android Studio', logo: 'androidstudio' },
    { name: 'Kotlin', logo: 'kotlin' },
    { name: 'Firebase', logo: 'firebase' },
    { name: 'Supabase', logo: 'supabase' },
    { name: 'Vercel', logo: 'vercel' },
    { name: 'Bootstrap', logo: 'bootstrap' },
    { name: 'Canva', logo: 'canva' },
    { name: 'Blender', logo: 'blender' },
];
