// files in public/ live under the site's base path (/My-Portfolio/ on GitHub Pages)
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '');
