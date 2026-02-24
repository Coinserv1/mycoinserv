export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
}

export const categories: Category[] = [
  {
    slug: "combo",
    name: "Combo Vending Machines",
    description:
      "All-in-one vending solutions offering snacks and beverages in a single unit. Perfect for offices, break rooms, and high-traffic locations.",
    image: "/combomachine1.png",
  },
  {
    slug: "snack",
    name: "Snack Vending Machines",
    description:
      "Dedicated snack machines with flexible tray configurations for chips, candy, pastries, and more.",
    image: "/snackmachine1.png",
  },
  {
    slug: "cold-drinks",
    name: "Cold Drinks Vending Machines",
    description:
      "Refrigerated beverage machines for cans, bottles, and energy drinks. High-efficiency cooling keeps drinks perfectly chilled.",
    image: "/colddrinkmachine1.png",
  },
  {
    slug: "food",
    name: "Food Vending Machines",
    description:
      "Refrigerated food merchandisers with elevator delivery for sandwiches, salads, dairy, and fresh meals.",
    image: "/foodmachine1.png",
  },
  {
    slug: "coffee",
    name: "Coffee Vending Machines",
    description:
      "Fresh brew coffee vending machines delivering hot beverages on demand for offices and waiting areas.",
    image: "/coffeemachine1.png",
  },
  {
    slug: "others",
    name: "Others",
    description:
      "Specialty vending machines including the Evoke series with advanced elevator delivery and outdoor-rated models.",
    image: "/st5.png",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
