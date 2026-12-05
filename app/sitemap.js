// Every page on the site, so search engines can find them all.
const base = "https://scaf-website.vercel.app";

const ROUTES = [
  "",
  "/about",
  "/what-is-human-trafficking",
  "/what-we-do",
  "/our-work",
  "/volunteers",
  "/get-help",
  "/donate",
  "/contact",
];

export default function sitemap() {
  return ROUTES.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));
}
