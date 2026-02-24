export interface Product {
  slug: string;
  name: string;
  category: string;
  brand: "Seaga" | "Federal" | "AMS";
  description: string;
  features: string[];
  specifications?: Record<string, string>;
  image: string;
  condition?: string;
}

const allProducts: Product[] = [
  // ─── Combo Vending Machines ───
  {
    slug: "cs-snakmart-23-mini-combo",
    name: "CS SnakMart 23 Mini Combo",
    category: "combo",
    brand: "Seaga",
    description:
      "The perfect machine for the small volume location. Small size big service. Take cash coins and credit cards in a machine that'll fit your budget and space. The Seaga SM23 Mini Combo Compact Combination Vending Machine – While this is small don't be fooled by the small footprint, this machine is the updated model of Seaga's most popular combo vending machine! It has the same features of premium equipment.",
    features: [
      "Accepts nickels, dimes, quarters, dollar coin",
      "Bill validator accepts $1, $5 bills",
      "Full sales reporting",
      "Individual selection pricing from $0.00 to $99.95",
      "MDB compatible and debit/credit card ready",
      "LED lighted customer display",
      "Anti-Theft design",
      "All metal product trays",
      "Space conscious design",
      "Quiet, office friendly operation",
      "Available in black or silver",
      "1-Year manufacturer's parts warranty",
    ],
    specifications: {
      Dimensions: '69.5" H x 30" W x 29" D',
      Selections: "16 snacks and 7 cold drinks",
      "Snack Capacity": "168 items",
      "Drink Capacity": "85 (45 12oz cans & 40 16oz bottles)",
      Weight: "440 lbs",
      Power: "115V or 220V, 60Hz, 12 amps",
    },
    image: "https://www.coinserv.com/wp-content/uploads/2019/09/SM23.png",
    condition:
      "Brand new vending machine shipped direct from Seaga Manufacturing with a full warranty.",
  },
  {
    slug: "cs-inf-5-wide-outdoor-combo",
    name: "CS INF-5 Wide Outdoor Combo",
    category: "combo",
    brand: "Seaga",
    description:
      "The Infinity Outdoor combo is built to withstand the elements while providing the same great vending experience. Ideal for outdoor break areas, construction sites, and covered patios.",
    features: [
      "Weather-resistant outdoor design",
      "Guaranteed delivery system",
      "LED lighting for brilliant merchandising",
      "High security model",
      "Energy saver settings",
      "Credit/debit card ready",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2020/01/INF5C-Outdoor.png",
  },
  {
    slug: "cs-inf-5-wide-combo",
    name: "CS INF-5 Wide Combo",
    category: "combo",
    brand: "Seaga",
    description:
      "The Infinity 5-Wide Combo is a full-featured combination vending machine offering both snacks and beverages. With LED lighting, guaranteed delivery, and a seamless payment system, it's perfect for medium to high-traffic locations.",
    features: [
      "Guaranteed delivery system",
      "Seamless payment system integration",
      "Telemetry ready",
      "Energy saver settings",
      "LED lighting for brilliant merchandising",
      "Interlock door construction",
      "Endura motors tested for perfect performance",
      "High efficiency refrigeration",
      "Double pane glass",
      "On-board flash technology",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2020/01/Seaga-INF5C-Combo-e1580321082870.png",
  },
  {
    slug: "cs-inf4-4-wide-combo",
    name: "CS Inf4 4 Wide Combo",
    category: "combo",
    brand: "Seaga",
    description:
      "A more compact 4-wide combo machine delivering the same reliable Infinity line performance in a slightly smaller footprint. Great for locations with space constraints.",
    features: [
      "Guaranteed delivery system",
      "Seamless payment integration",
      "LED lighting",
      "Energy saver settings",
      "Credit/debit card ready",
      "Double pane glass",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/Seaga-INF4C.png",
  },
  {
    slug: "sz3w-single-zone-3-wide-chill-center",
    name: "SZ3W Single Zone 3 Wide Chill Center",
    category: "combo",
    brand: "Federal",
    description:
      "The 3-Wide Single Zone Chill Center provides versatile refrigerated vending in a compact footprint. A great option for medium-traffic locations needing both food and beverage options.",
    features: [
      "Single zone refrigeration",
      "Elevator delivery system",
      "ADA compliant",
      "Credit/debit card ready",
      "Energy efficient operation",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/11/SZ3W.png",
  },
  {
    slug: "cs-dz3w-25-select-chill-center",
    name: "CS-DZ3W 25 Select Chill Center",
    category: "combo",
    brand: "Federal",
    description:
      "The DZ3W 25 Select Dual Zone Chill Center offers independent temperature zones in a 3-wide cabinet, allowing you to vend both ambient and refrigerated products.",
    features: [
      "Dual zone temperature control",
      "25 selections",
      "Elevator delivery",
      "ADA compliant",
      "Energy efficient",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/11/DZ3W.png",
  },
  {
    slug: "cs-dz5w-chill-center",
    name: "CS DZ5W Chill Center Merchandiser",
    category: "combo",
    brand: "Federal",
    description:
      "The 5-Wide Dual Zone Chill Center is our largest multi-temperature merchandiser, offering maximum selection variety for high-traffic locations.",
    features: [
      "Dual zone temperature control",
      "5-wide cabinet with maximum selections",
      "Elevator delivery",
      "ADA compliant",
      "Energy efficient",
      "Full sales & accounting features",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/DZ5W.png",
  },
  {
    slug: "cs-trimline-ii-combo",
    name: "CS Trimline II Combo Merchandiser",
    category: "combo",
    brand: "Federal",
    description:
      "The Trimline II is a proven combo merchandiser with a reliable spiral delivery system. An economical choice for locations wanting snack and drink options.",
    features: [
      "Spiral delivery system",
      "Combo snack and drink capability",
      "Credit/debit card ready",
      "Full accounting features",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/trimline-II-combo.png",
  },
  {
    slug: "evoke-vt3",
    name: "Evoke VT3 Combo Vending Machine",
    category: "combo",
    brand: "Federal",
    description:
      "The Evoke VT3 represents the next generation of vending. Its sleek design, elevator delivery, and flexible tray configuration make it the premium choice for high-end locations.",
    features: [
      "Up to 36 item selections",
      "All industry standard MDB compatible devices",
      "DEX/UCS data communication",
      "Super 1/3 HP R134a or R-513a refrigeration",
      "Elevator delivery system",
      "Premium design aesthetic",
    ],
    specifications: {
      Selections: "Up to 36 items",
      "Payment Systems": "All Industry standard MDB compatible devices",
      "Data Communication": "DEX/UCS",
      Electrical: "115 VAC/60Hz, 5.5 AMPS",
      Refrigeration: "Super 1/3 HP, R134a or R-513a Closed System",
      Height: '72" (183 cm)',
      Width: '29.5" (75 cm)',
      Depth: '38" (97 cm)',
      "Ship Weight": "691 lbs (313.4 kg)",
    },
    image: "https://www.coinserv.com/wp-content/uploads/2020/04/Evoke-VT3-combo.png",
  },
  {
    slug: "evoke-st3",
    name: "Evoke ST3 Combo Vending Machine",
    category: "combo",
    brand: "Federal",
    description:
      "The Evoke ST3 features the same innovative technology as the VT3 in a slightly different form factor, designed for flexible installation in diverse environments.",
    features: [
      "Elevator delivery system",
      "Flexible tray configuration",
      "MDB compatible",
      "DEX/UCS data communication",
      "Premium design",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2020/04/Evoke-ST3-combo.png",
  },
  {
    slug: "evoke-vt5",
    name: "Evoke VT5 Combo",
    category: "combo",
    brand: "Federal",
    description:
      "The larger Evoke VT5 provides more selections and higher capacity while maintaining the premium Evoke design language and elevator delivery technology.",
    features: [
      "Extended selection capacity",
      "Elevator delivery",
      "MDB compatible",
      "Premium design",
      "High efficiency refrigeration",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2020/04/Evoke-VT5-combo.png",
  },
  {
    slug: "evoke-st5",
    name: "Evoke ST5 Combo",
    category: "combo",
    brand: "Federal",
    description:
      "The Evoke ST5 combines extended capacity with the sleek Evoke design. Built for locations that demand both volume and sophistication.",
    features: [
      "Extended selection capacity",
      "Elevator delivery",
      "MDB compatible",
      "Premium design",
    ],
    image: "/st5.png",
  },
  {
    slug: "evoke-elevator",
    name: "Evoke Elevator Combo",
    category: "others",
    brand: "Federal",
    description:
      "The Evoke Elevator is purpose-built for fragile or premium products, using a gentle elevator delivery system to ensure every item arrives intact.",
    features: [
      "Gentle elevator delivery",
      "Ideal for fragile products",
      "MDB compatible",
      "Premium Evoke design",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2020/04/Evoke-Elevator-combo.png",
  },
  {
    slug: "evoke-outdoor",
    name: "Evoke Outdoor Combo Vending Machine",
    category: "others",
    brand: "Federal",
    description:
      "The outdoor-rated Evoke brings premium vending technology to exterior locations with weather-resistant construction and robust security features.",
    features: [
      "Weather-resistant outdoor construction",
      "Elevator delivery",
      "High security",
      "MDB compatible",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2020/04/Evoke-Outdoor-combo.png",
  },
  // ─── Snack Vending Machines ───
  {
    slug: "cs-inf-5-wide-snack",
    name: "CS Inf-5 Wide Snack",
    category: "snack",
    brand: "Seaga",
    description:
      "The Infinity 5-Wide Snack machine offers maximum snack selection with Seaga's proven reliable delivery system. LED lighting showcases products beautifully.",
    features: [
      "Guaranteed delivery system",
      "LED lighting",
      "Energy saver settings",
      "Telemetry ready",
      "Steel trays for durability",
      "Double pane glass",
      "Credit/debit card ready",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/Seaga-INF5S-snack.png",
  },
  {
    slug: "cs-inf-4-wide-snack",
    name: "CS INF-4 Wide Snack",
    category: "snack",
    brand: "Seaga",
    description:
      "A 4-wide snack machine from the Infinity line. Same great features in a more compact form factor for smaller locations.",
    features: [
      "Guaranteed delivery system",
      "LED lighting",
      "Energy saver settings",
      "Credit/debit card ready",
      "Compact 4-wide design",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/Seaga-INF4S.png",
  },
  {
    slug: "cs-inf-5-satellite-snack",
    name: "CS INF-5 Satellite Snack",
    category: "snack",
    brand: "Seaga",
    description:
      "The Satellite Snack model is designed to pair alongside a beverage machine, creating a complete snack and drink solution with shared payment systems.",
    features: [
      "Satellite design pairs with beverage machines",
      "Shared payment capability",
      "LED lighting",
      "Guaranteed delivery",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/Seaga-INF5S-Satellite.png",
  },
  {
    slug: "mp40-snack-vending-machine",
    name: "MP40 Snack Vending Machine",
    category: "snack",
    brand: "Federal",
    description:
      "The MP40 is a 40-select snack merchandiser from Federal Machine's Black Diamond series. Reliable spiral delivery with a large selection window.",
    features: [
      "40 selections",
      "Black Diamond series design",
      "Spiral delivery",
      "Credit/debit card ready",
      "Full sales accounting",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/mp40_blkdmnd-snack.png",
  },
  {
    slug: "mp32-snack-vending-machine",
    name: "MP32 Snack Vending Machine",
    category: "snack",
    brand: "Federal",
    description:
      "A 32-select snack machine from the Black Diamond line. Great capacity in a standard width for most locations.",
    features: [
      "32 selections",
      "Black Diamond series",
      "Spiral delivery",
      "Credit/debit card ready",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/mp32_blkdmnd-snack.png",
  },
  {
    slug: "mp23-snack-vending-machine",
    name: "MP23 Snack Vending Machine",
    category: "snack",
    brand: "Federal",
    description:
      "The compact MP23 offers 23 selections in a smaller footprint. Ideal for locations with limited space but still wanting snack variety.",
    features: [
      "23 selections",
      "Compact design",
      "Spiral delivery",
      "Credit/debit card ready",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/mp23_blkdmnd-snack.png",
  },
  {
    slug: "s40-vend-revv-glass-front",
    name: "S40 Vend Revv Glass Front Merchandiser",
    category: "snack",
    brand: "Federal",
    description:
      "The S40 Vend Revv features a large glass front for maximum product visibility. Modern design with proven reliability.",
    features: [
      "Large glass front display",
      "Modern design",
      "40 selections",
      "Credit/debit card ready",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/s40-vend-revv-snack.png",
  },
  // ─── Cold Drinks Vending Machines ───
  {
    slug: "cs-inf-5-wide-cold-beverage",
    name: "CS INF-5 Wide Cold Beverage",
    category: "cold-drinks",
    brand: "Seaga",
    description:
      "Our Infinity Line is a great alternative to more expensive brands while still maintaining a high quality standard. The INF5B Beverage Center looks great in any location and the LED lighting will show off the products behind double pane glass window. This standard 5 wide vending machine can hold up to 40 products and is easy to restock.",
    features: [
      "Guaranteed delivery system",
      "Seamless payment system integration",
      "Telemetry ready",
      "Energy saver settings",
      "LED lighting for brilliant merchandising",
      "High efficiency refrigeration",
      "Slide in cooling deck",
      "Dual coils for better product flexibility",
      "Steel trays for solidity and strength",
      "Double pane glass",
      "On-board flash technology",
    ],
    specifications: {
      Weight: "756 lbs",
      Dimensions: '37" x 39" x 72"',
    },
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/Seaga-INF5B-cold-drink.png",
  },
  {
    slug: "cs-inf-4-wide-cold-drink",
    name: "CS INF-4 Wide Cold Drink",
    category: "cold-drinks",
    brand: "Seaga",
    description:
      "A 4-wide cold beverage machine from the Infinity line. Same quality refrigeration in a slightly more compact cabinet.",
    features: [
      "Guaranteed delivery system",
      "LED lighting",
      "High efficiency refrigeration",
      "Credit/debit card ready",
      "Compact 4-wide design",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/Seaga-INF4B.png",
  },
  {
    slug: "bc40-black-diamond",
    name: "BC40 Black Diamond",
    category: "cold-drinks",
    brand: "Federal",
    description:
      "The BC40 Black Diamond is a 40-select cold drink merchandiser featuring Federal Machine's proven refrigeration technology and modern design.",
    features: [
      "40 selections",
      "Black Diamond series design",
      "High efficiency refrigeration",
      "Credit/debit card ready",
      "ADA compliant",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/bc40_blkdmnd-cold-drink.png",
  },
  {
    slug: "cs-bd36-black-diamond",
    name: "CS BD36 Black Diamond",
    category: "cold-drinks",
    brand: "Federal",
    description:
      "A 36-select cold drink merchandiser from the Black Diamond series. Reliable performance for high-demand beverage locations.",
    features: [
      "36 selections",
      "Black Diamond series",
      "High efficiency refrigeration",
      "Credit/debit card ready",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/bd36_blkdmnd-cold-drink.png",
  },
  {
    slug: "cs-bc10-cold-drink",
    name: "CS BC10 Cold Drink Vending Machine",
    category: "cold-drinks",
    brand: "Federal",
    description:
      "A compact 10-select cold drink vendor. Perfect for small offices and limited-space locations needing basic beverage vending.",
    features: [
      "10 selections",
      "Compact design",
      "Reliable refrigeration",
      "Credit/debit card ready",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/bc10-cold-drink.png",
  },
  // ─── Food Vending Machines ───
  {
    slug: "mp30-e-food-vending-machine",
    name: "MP30 E Food Vending Machine",
    category: "food",
    brand: "Federal",
    description:
      "The 30 selection Chill Center E is designed to provide the best refrigerated food service available. A wide variety of packaged meals, sandwiches, salads, dairy, fresh fruit & beverages are softly served via a patented elevator delivery.",
    features: [
      "Best in class energy efficiency",
      "Proven elevator delivery system",
      "ADA compliant",
      "First in first out loading",
      "Programmable health safety by selection, range or row",
      "Vends wide range of package sizes",
      "Motor pairing capable",
      "Large point of sale window",
      "Lighted delivery area",
      "Full sales & accounting features",
      "Credit/debit card reader ready",
      "Self cleaning condenser coil",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/mp30_blkdmnd-food.png",
  },
  {
    slug: "mpz-combo-food-vending-machine",
    name: "MPZ Combo Food Vending Machine",
    category: "food",
    brand: "Federal",
    description:
      "The MPZ Combo Food machine combines food and snack vending in a single unit with elevator delivery for delicate food items.",
    features: [
      "Combo food and snack capability",
      "Elevator delivery",
      "ADA compliant",
      "Refrigerated food safe",
      "Credit/debit card ready",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/mpz-combo-food.png",
  },
  {
    slug: "mpz-frozen-food-vending-machine",
    name: "MPZ Frozen Food Vending Machine",
    category: "food",
    brand: "Federal",
    description:
      "A dedicated frozen food vending machine with temperature-controlled vending for ice cream, frozen meals, and other frozen items.",
    features: [
      "Frozen food capable",
      "Elevator delivery",
      "ADA compliant",
      "Temperature controlled",
      "Credit/debit card ready",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/mpz-frozen-food.png",
  },
  {
    slug: "cs-sz5w-chill-center",
    name: "CS SZ5W Chill Center Vending Machine",
    category: "food",
    brand: "Federal",
    description:
      "The 5-Wide Single Zone Chill Center is a large-capacity refrigerated merchandiser ideal for locations needing extensive food and beverage options.",
    features: [
      "5-wide cabinet",
      "Single zone refrigeration",
      "Elevator delivery",
      "ADA compliant",
      "High capacity",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/sz5w-food.png",
  },
  // ─── Coffee Vending Machines ───
  {
    slug: "cafe-express-fresh-brew-coffee",
    name: "Cafe Express Fresh Brew Coffee",
    category: "coffee",
    brand: "Seaga",
    description:
      "The Cafe Express delivers fresh brewed coffee on demand. Compact and reliable, it's ideal for offices, waiting rooms, and any location where hot beverages are in demand.",
    features: [
      "Fresh brew technology",
      "Multiple beverage selections",
      "Compact design",
      "Easy to maintain",
      "Credit/debit card ready",
    ],
    image: "https://www.coinserv.com/wp-content/uploads/2019/10/cafe-express-coffee.png",
  },
];

// Hide Seaga products site-wide per current catalog strategy.
export const products: Product[] = allProducts.filter((product) => product.brand !== "Seaga");

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}
