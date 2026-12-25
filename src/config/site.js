// The one canonical origin of the site. Vercel redirects azizjoon.uz to the
// www host, so canonical, og:url, og:image, JSON-LD (index.html via the
// %SITE_URL% placeholder, see vite.config.js), usePageMeta and the sitemap /
// robots.txt generator all read it from here. Keep this file plain JS: it is
// also imported by Node scripts.
export const SITE_URL = 'https://www.azizjoon.uz'
