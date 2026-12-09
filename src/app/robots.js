import { site } from "@/data/site";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(site.url ? { host: site.url } : {}),
    ...(site.url ? { sitemap: `${site.url}/sitemap.xml` } : {}),
  };
}
