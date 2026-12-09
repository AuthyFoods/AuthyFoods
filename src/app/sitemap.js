import { site } from "@/data/site";

// Full addresses come from `site.url`; the sitemap stays empty if it is ever cleared.
export default function sitemap() {
  return site.url
    ? [
        { url: site.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
        { url: `${site.url}/menu`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
      ]
    : [];
}
