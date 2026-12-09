import { images } from "./images";

// The full menu, as on the printed menu. Prices are left out on purpose.
// Each group has two lists (sections).

export const dailyMeals = {
  id: "daily-meals",
  title: "Daily Meals",
  text: "Nutritious, delicious and made with pure superfoods.",
  groups: [
    {
      title: "Salads & Sandwiches",
      image: images.menuSandwich,
      sections: [
        {
          label: "Toasts & Sandwiches",
          items: ["Peanut Butter Toast", "Peanut Butter & Banana Toast", "Avocado Toast", "Avocado Sandwich"],
        },
        {
          label: "Salads",
          items: ["Asian Cucumber Salad", "Ribbon Cucumber & Carrot Salad", "Mix Fruit Salad", "Avocado Salad"],
        },
      ],
    },
    {
      title: "Juice Shots & Soups",
      image: images.menuSoup,
      sections: [
        { label: "Juice Shots", items: ["Kiwi Shot", "Cranberry Shot", "Green Apple & Cucumber Shot"] },
        {
          label: "Hot Soups",
          items: ["Hot Corn Soup", "Hot Mix Veg Soup", "Hot Ragi Soup", "Hot Tomato Soup", "Hot Paneer Soup"],
        },
      ],
    },
    {
      title: "Chia Pudding & Berry Oatmeals",
      image: images.popularOatMeal,
      sections: [
        {
          label: "Berry Oatmeals",
          items: [
            "Blueberry Oatmeal",
            "Blackberry Oatmeal",
            "Raspberry Oatmeal",
            "Strawberry Oatmeal",
            "Mixberry Oatmeal",
          ],
        },
        {
          label: "Chia Puddings",
          items: [
            "Blueberry Chia Pudding",
            "Blackberry Chia Pudding",
            "Raspberry Chia Pudding",
            "Strawberry Chia Pudding",
            "Mixberry Chia Pudding",
          ],
        },
      ],
    },
    {
      title: "Smoothies & Smoothie Bowls",
      image: images.popularSmoothie,
      sections: [
        {
          label: "Smoothies",
          items: [
            "Kiwi Smoothie",
            "Avocado Smoothie",
            "Strawberry Smoothie",
            "Raspberry Smoothie",
            "Mixberry Smoothie",
            "Blackberry Smoothie",
            "Blueberry Smoothie",
          ],
        },
        {
          label: "Smoothie Bowls",
          items: [
            "Blueberry Smoothie Bowl",
            "Blackberry Smoothie Bowl",
            "Raspberry Smoothie Bowl",
            "Mixberry Smoothie Bowl",
            "Kiwi Smoothie Bowl",
            "Avocado Smoothie Bowl",
            "Strawberry Smoothie Bowl",
          ],
        },
      ],
    },
  ],
};

export const gifting = {
  id: "gifting",
  title: "Healthy Sweet Gifting",
  text: "Perfect for guilt-free, healthy and premium gifting.",
  items: [
    { name: "Chocolate Coated Protein Bar", image: images.popularBar },
    { name: "15 Nuts & Seeds Mix Laddu", image: images.whyChoose },
    { name: "Chocolate Coated Nuts & Seeds Laddu", image: { src: "/images/gift-choco-laddu.webp", alt: "Chocolate coated nuts and seeds laddus", original: true } },
    { name: "Chocolate Coated Berries", image: { src: "/images/gift-choco-berries-2.webp", alt: "Gift box of chocolate coated strawberries and berries", original: true } },
  ],
};

// photos of each item, named after it: small one for the cards, large one for the full-size view
const slug = (name) => name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// a few photos were swapped for new ones: a new file name makes browsers load the new picture, not the cached old one
const file = (name) => ({ "Mixberry Smoothie": "mixberry-smoothie-jar" })[name] ?? slug(name);
export const itemImage = (name) => ({ src: `/images/menu/${file(name)}.webp`, alt: name, original: true });
export const itemImageLarge = (name) => ({ src: `/images/menu-lg/${file(name)}.webp`, alt: name, original: true });

// every item name, used for search engine data
export const allDailyItems = dailyMeals.groups.flatMap((g) => g.sections.flatMap((s) => s.items));
