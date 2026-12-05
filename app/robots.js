// Tells search engines they may read every page, and where the sitemap lives.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://scaf-website.vercel.app/sitemap.xml",
  };
}
