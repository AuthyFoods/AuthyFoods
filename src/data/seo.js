import { site } from "./site";

// Search engine text. The location and product words here help local searches find the site.
export const seo = {
  title: "Authy Foods | Healthy Sugar Free Food near Electronic City, Bangalore",
  description:
    "Sugar free superfood meals in Pragathi Nagar near Electronic City, Bangalore: oat meals, smoothie bowls, salads, high protein laddus. Order online.",
  keywords: [
    "Authy Foods",
    "healthy food in Pragathi Nagar",
    "healthy food in Bangalore",
    "sugar free food Bangalore",
    "sugar free laddu Bangalore",
    "high protein laddu",
    "nuts and seeds bar",
    "smoothie bowl Bangalore",
    "salad delivery Bangalore",
    "detox juice Bangalore",
    "healthy meal subscription Bangalore",
    "healthy sweet gifting Bangalore",
    "Basapura Main Road",
    ...site.nearbyAreas.map((area) => `healthy food in ${area}`),
  ],
};

const menu = {
  "Daily Meals": [
    "Exotic fruits and berries oat meal",
    "Smoothie",
    "Smoothie bowls",
    "Beans and avocado salad",
    "ABC juice and detox juice",
  ],
  "Healthy Sweet Gifting": [
    "Sugar free high protein laddu",
    "High protein 15 mix nuts and seeds bar",
    "Dark chocolate coated nuts and seeds bar",
  ],
};

// Structured data (schema.org): tells search engines who the business is and where it is.
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: site.name,
  slogan: site.tagline,
  description: seo.description,
  telephone: `+91${site.phone}`,
  email: site.email,
  ...(site.url ? { url: site.url, image: `${site.url}/opengraph-image.png`, logo: `${site.url}/images/logo.png` } : {}),
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.area}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    addressCountry: "IN",
  },
  areaServed: [site.address.area, ...site.nearbyAreas].map((area) => ({
    "@type": "Place",
    name: `${area}, ${site.address.city}`,
  })),
  servesCuisine: ["Healthy Food", "Salad"],
  sameAs: [site.instagramUrl, site.zomatoUrl, site.swiggyUrl],
  hasMenu: {
    "@type": "Menu",
    hasMenuSection: Object.entries(menu).map(([name, items]) => ({
      "@type": "MenuSection",
      name,
      hasMenuItem: items.map((item) => ({ "@type": "MenuItem", name: item })),
    })),
  },
};
