// Business details used across the page. Update links here only.
export const site = {
  name: "Authy Foods",
  tagline: "Zero Sugar, Pure Superfoods",
  email: "authyfoods.dash@outlook.com",
  phone: "7019241509",
  whatsapp: "917019241509", // with country code, digits only
  instagram: "authyfoods",
  instagramUrl: "https://www.instagram.com/authyfoods",
  swiggyUrl: "https://www.swiggy.com/direct/brand/754879?source=swiggy-direct&subSource=generic",
  zomatoUrl: "https://zoma.to/r/22523036",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Menu", href: "#menu" },
  { label: "Subscription", href: "#subscription" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// There is no backend: orders and enquiries open a WhatsApp chat with the message already typed.
export const whatsappLink = (message) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const messages = {
  order: "Hi Authy Foods! I would like to place an order.",
  subscribe: "Hi Authy Foods! I would like to know about your subscription plans.",
  item: (name) => `Hi Authy Foods! I would like to order: ${name}.`,
};
