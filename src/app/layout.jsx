import { Nunito } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { seo, businessJsonLd } from "@/data/seo";

// Rounded font that matches the lettering in the logo
const nunito = Nunito({ subsets: ["latin"], variable: "--font-logo" });

export const metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  applicationName: site.name,
  category: "food",
  authors: [{ name: site.name, url: site.url }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  openGraph: {
    title: seo.title,
    description: seo.description,
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    url: "/",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={nunito.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
