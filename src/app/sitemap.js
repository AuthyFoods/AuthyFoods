import { site } from "@/data/site";

// Empty until `site.url` is filled in, because a sitemap needs full addresses.
export default function sitemap() {
  return site.url
    ? [
        { url: site.url, changeFrequency: "monthly", priority: 1 },
        { url: `${site.url}/menu`, changeFrequency: "monthly", priority: 0.8 },
      ]
    : [];
}
