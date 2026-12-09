import { site, mapsUrl } from "./site";
import { dailyMeals, gifting } from "./menu";

// Search engine text. The location and product words here help local searches find the site.
export const seo = {
  title: "Authy Foods | Healthy Sugar Free Food near Electronic City, Bangalore",
  description:
    "Sugar free superfood meals in Pragathi Nagar near Electronic City, Bangalore: oatmeals, smoothie bowls, salads, laddus. Delivery within 15-20 km.",
  keywords: [
    "Authy Foods",
    "healthy food in Pragathi Nagar",
    "healthy food in Bangalore",
    "sugar free food Bangalore",
    "sugar free laddu Bangalore",
    "nuts and seeds laddu",
    "protein bar Bangalore",
    "smoothie bowl Bangalore",
    "salad delivery Bangalore",
    "avocado toast Bangalore",
    "chia pudding Bangalore",
    "berry oatmeal",
    "juice shots and hot soups",
    "healthy meal subscription Bangalore",
    "healthy sweet gifting Bangalore",
    "chocolate coated berries Bangalore",
    "healthy food delivery near Electronic City",
    "authyfoods.shop",
    "Basapura Main Road",
    ...site.nearbyAreas.map((area) => `healthy food in ${area}`),
  ],
};

// one menu section per group on the menu page, plus the gifting items
const menu = {
  ...Object.fromEntries(dailyMeals.groups.map((g) => [g.title, g.sections.flatMap((sec) => sec.items)])),
  [gifting.title]: gifting.items.map((it) => it.name),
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
  areaServed: [
    { "@type": "City", name: site.address.city },
    ...[site.address.area, ...site.nearbyAreas].map((area) => ({
      "@type": "Place",
      name: `${area}, ${site.address.city}`,
    })),
  ],
  // we deliver within about 15-20 km of the kitchen
  knowsAbout: ["sugar free food", "superfood meals", "nuts and seeds laddu", "healthy gifting"],
  hasMap: mapsUrl,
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
