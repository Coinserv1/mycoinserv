export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Vending Machines",
    href: "/vending-machines",
    children: [
      { label: "Combo Vending Machines", href: "/vending-machines/combo" },
      { label: "Snack Vending Machines", href: "/vending-machines/snack" },
      { label: "Cold Drinks Vending Machines", href: "/vending-machines/cold-drinks" },
      { label: "Food Vending Machines", href: "/vending-machines/food" },
      { label: "Others", href: "/vending-machines/others" },
    ],
  },
  { label: "Buyer Guide", href: "/start-up" },
  {
    label: "Financing",
    href: "/financing",
    children: [{ label: "Financial Application", href: "/financing/apply" }],
  },
  { label: "Contact Us", href: "/contact" },
];
