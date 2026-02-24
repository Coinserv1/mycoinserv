import type { Product } from "@/data/products";

export interface ProductEducationContent {
  buyerSummary: string;
  idealLocations: string[];
  bestForProducts: string[];
  technicalSpecifications: Record<string, string>;
  confidenceNote: string;
}

const educationBySlug: Record<string, ProductEducationContent> = {
  "sz3w-single-zone-3-wide-chill-center": {
    buyerSummary:
      "Compact single-zone chill center for operators that need refrigerated snack, drink, and food flexibility in a smaller footprint.",
    idealLocations: ["Offices", "Schools", "Hospitals", "Multi-tenant buildings"],
    bestForProducts: ["Sandwiches", "Yogurt and dairy", "Cold beverages", "Packaged snacks"],
    technicalSpecifications: {
      Cabinet: "3-wide single-zone refrigerated merchandiser",
      Delivery: "Elevator delivery platform",
      Compliance: "ADA-ready operation",
      Payments: "MDB cashless and traditional cash support",
      Temperature: "Single-zone refrigerated operation",
    },
    confidenceNote:
      "Core feature set is verified; request final factory sheet for exact dimensions and amp draw.",
  },
  "cs-dz3w-25-select-chill-center": {
    buyerSummary:
      "Dual-zone 3-wide chill center that supports mixed ambient and refrigerated merchandising from one cabinet.",
    idealLocations: ["Distribution centers", "Manufacturing breakrooms", "Hospitals", "Colleges"],
    bestForProducts: ["Cold drinks", "Fresh foods", "Shelf-stable snacks", "Grab-and-go meals"],
    technicalSpecifications: {
      Selections: "25 selections",
      Cabinet: "3-wide dual-zone",
      Delivery: "Elevator delivery",
      Controls: "Programmable dual temperature zones",
      Compliance: "ADA-ready operation",
    },
    confidenceNote:
      "Selection count and dual-zone architecture are verified; confirm dimensions/electrical on quote.",
  },
  "cs-dz5w-chill-center": {
    buyerSummary:
      "Large-format dual-zone chill center for high-traffic locations that need broad SKU variety and mixed temperature merchandising.",
    idealLocations: ["Large offices", "Distribution hubs", "Industrial campuses", "Universities"],
    bestForProducts: ["Cold beverages", "Prepared foods", "Fresh snacks", "Standard snacks"],
    technicalSpecifications: {
      Cabinet: "5-wide dual-zone",
      Delivery: "Elevator delivery",
      Controls: "Independent temperature management",
      Merchandising: "High-capacity, multi-format shelf setup",
      Accounting: "Electronic sales and accounting features",
    },
    confidenceNote:
      "Model positioning and core capabilities are verified; request final build sheet for exact technical values.",
  },
  "cs-trimline-ii-combo": {
    buyerSummary:
      "Proven combo platform with a balanced snack/drink mix and straightforward operation for cost-conscious deployments.",
    idealLocations: ["Small offices", "Auto shops", "Community centers", "Municipal buildings"],
    bestForProducts: ["Chips and candy", "Pastries", "Bottled drinks", "Canned drinks"],
    technicalSpecifications: {
      Selections: "Approx. 20 snack + 9 drink selections",
      Dimensions: '74.5" H x 34.5" W x 31.23" D',
      "Ship Weight": "Approx. 621 lbs",
      Electrical: "120 VAC / 60Hz / 2.5A",
      Delivery: "Spiral snack and beverage delivery",
      Payments: "Cash, bill validator, card-ready",
    },
    confidenceNote: "Specs align with published reseller/manufacturer references.",
  },
  "evoke-vt3": {
    buyerSummary:
      "Premium compact Evoke model designed to combine modern customer experience, fragile-item delivery, and broad product flexibility.",
    idealLocations: ["Corporate offices", "Hospitals", "Class A properties", "High-end breakrooms"],
    bestForProducts: ["Fresh food", "Premium snacks", "Cold beverages", "Fragile-packaged items"],
    technicalSpecifications: {
      Selections: "Up to 36",
      Dimensions: '72" H x 29.5" W x 38" D',
      "Ship Weight": "Approx. 691 lbs",
      Electrical: "115 VAC / 60Hz / 5.5A",
      Refrigeration: "1/3 HP closed system (R134a or R-513a)",
      Delivery: "Elevator delivery with vend assurance",
      Payments: "MDB compatible; card/mobile payment ready",
      Communication: "DEX/UCS capable",
    },
    confidenceNote: "This model is one of the best-documented in the catalog.",
  },
  "evoke-st3": {
    buyerSummary:
      "Single-temperature Evoke 3-wide model for operators prioritizing premium look, gentle delivery, and compact deployment.",
    idealLocations: ["Healthcare waiting areas", "Professional offices", "Schools", "Small campuses"],
    bestForProducts: ["Cold drinks", "Fresh foods", "Packaged snacks", "Delicate packaged items"],
    technicalSpecifications: {
      Selections: "Up to 36",
      Dimensions: '72" H x 29.5" W x 38" D',
      "Ship Weight": "Approx. 691 lbs",
      Electrical: "115 VAC / 60Hz / 8A",
      Display: '3.5" color display (7" touchscreen optional)',
      Delivery: "Elevator delivery with vend sensing",
      Payments: "Cash + card/mobile payment options",
    },
    confidenceNote: "Core dimensions and feature set are strongly corroborated by market listings.",
  },
  "evoke-vt5": {
    buyerSummary:
      "Higher-capacity Evoke platform with variable temperature support and broad SKU flexibility for busy locations.",
    idealLocations: ["Large office campuses", "Distribution centers", "Universities", "Hospitals"],
    bestForProducts: ["Cold beverages", "Prepared foods", "Premium snacks", "Mixed ambient/refrigerated SKUs"],
    technicalSpecifications: {
      Selections: "Up to 60-65 (configuration dependent)",
      Dimensions: '72" H x 41" W x 38" D',
      "Ship Weight": "Approx. 791 lbs",
      Refrigeration: "1/3 HP closed system",
      Display: '3.5" display standard, 7" touchscreen optional',
      Delivery: "Elevator/iVend-style guaranteed delivery",
      Compliance: "ADA-ready controls",
    },
    confidenceNote: "Capacity varies by tray configuration and product mix.",
  },
  "evoke-st5": {
    buyerSummary:
      "High-capacity single-temperature Evoke machine built for premium environments that need volume and polished presentation.",
    idealLocations: ["Corporate HQs", "Hospitals", "Large multi-shift operations", "University centers"],
    bestForProducts: ["Cold food", "Bottled drinks", "Snacks", "Premium packaged products"],
    technicalSpecifications: {
      Selections: "Up to 60-65 (configuration dependent)",
      Dimensions: '72" H x 41" W x 38" D',
      "Ship Weight": "Approx. 791-811 lbs",
      Electrical: "115 VAC / 60Hz / 5.5A (varies with options)",
      Refrigeration: "1/3 HP, R134a or R-513a",
      Payments: "MDB compatible payment ecosystem",
      Communication: "DEX/UCS capable",
    },
    confidenceNote: "Published values vary slightly by options and market listing.",
  },
  "evoke-elevator": {
    buyerSummary:
      "Purpose-built for delicate product vending where gentle handling protects quality and reduces customer complaints.",
    idealLocations: ["Hospitals", "Corporate wellness programs", "Airports", "Education campuses"],
    bestForProducts: ["Sandwiches", "Salads", "Parfaits", "Premium beverages"],
    technicalSpecifications: {
      Selections: "Up to 33 standard; expanded configurations available",
      Dimensions: '72" H x 41" W x 38" D',
      "Ship Weight": "Approx. 831 lbs",
      Delivery: "Soft elevator delivery with vend sensing",
      Controls: "Programmable health safety controls",
      Display: 'Optional 7" touchscreen with shopping cart mode',
      Payments: "Cashless + card/mobile ready",
    },
    confidenceNote: "Strong confidence on elevator-specific capabilities and cabinet class.",
  },
  "evoke-outdoor": {
    buyerSummary:
      "Outdoor-ready premium combo machine with reinforced weather and security package for unattended exterior placements.",
    idealLocations: ["Construction sites", "Transit facilities", "Parks", "Outdoor break areas"],
    bestForProducts: ["Beverages", "Snacks", "Prepared grab-and-go items"],
    technicalSpecifications: {
      Selections: "Up to 60",
      Dimensions: '72.25" H x 44.9" W x 40.7" D',
      "Ship Weight": "Approx. 830 lbs",
      Construction: "Impact-resistant viewing panel and reinforced enclosure",
      Security: "Outdoor weather + vandal resistance package",
      Delivery: "iVend guaranteed delivery technology",
      Payments: "MDB, card, and mobile-ready",
    },
    confidenceNote: "Outdoor package details are verified; final options vary by build.",
  },
  "mp40-snack-vending-machine": {
    buyerSummary:
      "High-selection snack merchandiser for locations where product variety drives repeat purchases and larger basket size.",
    idealLocations: ["Large offices", "Factories", "Schools", "Mixed-use properties"],
    bestForProducts: ["Chips", "Candy", "Protein bars", "Pastries"],
    technicalSpecifications: {
      Selections: "40",
      Cabinet: "Full-size snack merchandiser",
      Delivery: "Spiral delivery with vend sensing options",
      Lighting: "High-visibility LED showcase",
      Payments: "Card/mobile cashless compatible",
      Compliance: "ADA-ready configurations available",
    },
    confidenceNote: "Selection architecture and positioning are well-documented.",
  },
  "mp32-snack-vending-machine": {
    buyerSummary:
      "Balanced snack machine that combines meaningful variety with a lower footprint than ultra-high-capacity models.",
    idealLocations: ["Mid-size offices", "Service centers", "Schools", "Light industrial"],
    bestForProducts: ["Core snack SKUs", "Candy", "Crackers", "Pastries"],
    technicalSpecifications: {
      Selections: "32",
      Delivery: "Spiral delivery with vend assurance support",
      "Tray System": "Adjustable trays for varied package sizes",
      Controls: "Electronic controls and accounting",
      Payments: "Cash and cashless capable",
    },
    confidenceNote: "Configuration details can vary by tray plan and operator setup.",
  },
  "mp23-snack-vending-machine": {
    buyerSummary:
      "Compact snack machine for tighter spaces that still need an upgraded payment and merchandising experience.",
    idealLocations: ["Small offices", "Dealership waiting areas", "Gyms", "Community facilities"],
    bestForProducts: ["Top-turn snacks", "Candy", "Gum/mints", "Pastries"],
    technicalSpecifications: {
      Selections: "23",
      Dimensions: 'Approx. 72" H x 29.3" W x 34.75" D',
      Delivery: "Spiral delivery with iVend-style protection",
      "Tray System": "Flexible tray spacing",
      Payments: "Cash + card-reader ready",
      Construction: "All-steel cabinet class",
    },
    confidenceNote: "Dimensions and capacities may vary slightly by exact sub-model.",
  },
  "s40-vend-revv-glass-front": {
    buyerSummary:
      "Modern glass-front snack merchandiser focused on visibility, flexible planograms, and reliable vend performance.",
    idealLocations: ["Corporate breakrooms", "Education campuses", "Medical centers", "Warehouses"],
    bestForProducts: ["High-margin snacks", "Functional beverages", "Healthy options", "Impulse items"],
    technicalSpecifications: {
      Selections: "40-class snack configuration",
      Capacity: "Up to 528 items (configuration dependent)",
      Merchandising: "Large glass front with high-output LED lighting",
      Delivery: "iVend guaranteed delivery support",
      Serviceability: "Pull-out tilt trays and intuitive service menus",
      Payments: "Cashless/card-ready",
    },
    confidenceNote: "Capacity and tray setup depend on coil and product arrangement.",
  },
  "bc40-black-diamond": {
    buyerSummary:
      "High-selection cold beverage platform designed for sites where drink velocity and variety are top revenue drivers.",
    idealLocations: ["Factories", "Distribution hubs", "Large offices", "School campuses"],
    bestForProducts: ["20oz bottles", "12oz cans", "Energy drinks", "Water"],
    technicalSpecifications: {
      Selections: "40 (model family naming)",
      Cabinet: "High-capacity refrigerated beverage merchandiser",
      Refrigeration: "Commercial high-efficiency system",
      Payments: "Cashless/card/mobile compatible",
      Compliance: "ADA-ready operation",
    },
    confidenceNote:
      "Exact cabinet numbers require final manufacturer sheet; model role and capability are verified.",
  },
  "cs-bd36-black-diamond": {
    buyerSummary:
      "Mid-to-high capacity beverage machine balancing wide drink assortment with a practical deployment footprint.",
    idealLocations: ["Medium to large offices", "Service shops", "Manufacturing", "Campuses"],
    bestForProducts: ["Bottled drinks", "Canned drinks", "Water", "Functional beverages"],
    technicalSpecifications: {
      Selections: "36",
      Refrigeration: "High-efficiency beverage cooling architecture",
      Merchandising: "Glass-front drink visibility",
      Payments: "Card and mobile wallet capable",
      Controls: "Electronic accounting and pricing controls",
    },
    confidenceNote: "Selection family is confirmed; verify electrical and dimensions at quote stage.",
  },
  "cs-bc10-cold-drink": {
    buyerSummary:
      "Compact high-density cold drink machine that excels in smaller locations where dependable beverage sales matter.",
    idealLocations: ["Small offices", "Auto service centers", "Fitness studios", "Waiting areas"],
    bestForProducts: ["12oz cans", "20-24oz bottles", "Bottled water"],
    technicalSpecifications: {
      Selections: "10",
      Capacity: "Up to 500 cans or 240 bottles",
      Dimensions: '72" H x 31.75" W x 36.5" D',
      "Ship Weight": "Approx. 671 lbs",
      Electrical: "115 VAC / 60Hz / 7.0A",
      Refrigeration: "1/3 HP closed system",
      Compliance: "ADA and ENERGY STAR positioning",
    },
    confidenceNote: "Strong published data available for this model family.",
  },
  "mp30-e-food-vending-machine": {
    buyerSummary:
      "Food-forward refrigerated machine built for fresh programs where inventory quality and product safety are critical.",
    idealLocations: ["Hospitals", "Corporate dining support", "24/7 workplaces", "Higher education"],
    bestForProducts: ["Sandwiches", "Fresh meals", "Dairy", "Salads and healthy options"],
    technicalSpecifications: {
      Selections: "30",
      Delivery: "Elevator delivery with product protection",
      "Food Safety": "Programmable health safety by row/range/selection",
      Loading: "First-in-first-out support",
      Refrigeration: "Self-cleaning condenser strategy",
      Payments: "Card and cashless ready",
    },
    confidenceNote: "Feature depth is strong; request current spec sheet for exact electrical/dimensions.",
  },
  "mpz-combo-food-vending-machine": {
    buyerSummary:
      "Multi-zone combo food machine that supports mixed snack and refrigerated programs in one unit.",
    idealLocations: ["Hospitals", "Colleges", "Large breakrooms", "Mixed-use campuses"],
    bestForProducts: ["Fresh food", "Snack packs", "Cold beverages", "Prepared meals"],
    technicalSpecifications: {
      Selections: "28 standard",
      Capacity: "Around 320 standard items (config dependent)",
      Dimensions: '72" H x 29.5-30" W x 38" D',
      Electrical: "115 VAC / 60Hz / 13A class",
      Delivery: "Elevator + vend sensing platform",
      Refrigeration: "High-efficiency modular airflow design",
      Payments: "Cash, card, and mobile-ready",
    },
    confidenceNote: "Published values vary by configuration; confirm final build details at quote.",
  },
  "mpz-frozen-food-vending-machine": {
    buyerSummary:
      "Dedicated frozen vending platform for operators building a meal or dessert program with strict temperature needs.",
    idealLocations: ["College housing", "Hospitals", "24/7 operations", "Transportation facilities"],
    bestForProducts: ["Frozen meals", "Ice cream", "Desserts", "Hard-frozen convenience foods"],
    technicalSpecifications: {
      Selections: "28 standard",
      Capacity: "Approx. 320 standard items",
      Dimensions: '72" H x 29.5-30" W x 38" D',
      Electrical: "115 VAC / 60Hz / 13-13.5A class",
      Delivery: "iVend/elevator protected delivery",
      Refrigeration: "Frozen-capable, modular high-efficiency system",
      Safety: "Temperature-managed vending operation",
    },
    confidenceNote: "Frozen operation capabilities are well established; verify final temp range in quote.",
  },
  "cs-sz5w-chill-center": {
    buyerSummary:
      "Large 5-wide chill center for high-volume environments that need broad refrigerated assortment and strong serviceability.",
    idealLocations: ["Distribution campuses", "Large healthcare sites", "Universities", "Industrial sites"],
    bestForProducts: ["Fresh meals", "Bottled beverages", "Dairy", "Grab-and-go snacks"],
    technicalSpecifications: {
      Selections: "Up to 45 (configuration dependent)",
      Capacity: "Around 304 items standard",
      Dimensions: '72" H x 41" W x 38" D',
      "Ship Weight": "Approx. 975 lbs",
      Electrical: "115 VAC / 9.5A class",
      Delivery: "Elevator-based chilled delivery",
      Controls: "Programmable food safety and accounting controls",
    },
    confidenceNote: "Published data is solid for selection/cabinet class; exact options vary per build.",
  },
};

export function getProductEducation(product: Product): ProductEducationContent {
  const fallback: ProductEducationContent = {
    buyerSummary:
      "Reliable commercial vending solution designed for consistent uptime, flexible merchandising, and modern payment compatibility.",
    idealLocations: ["Offices", "Warehouses", "Healthcare", "Education"],
    bestForProducts: ["Snacks", "Beverages", "Fresh options"],
    technicalSpecifications: product.specifications ?? {},
    confidenceNote:
      "Specifications can vary by build options and region; final values are confirmed on formal quote.",
  };

  const fromMap = educationBySlug[product.slug];
  if (!fromMap) {
    return {
      ...fallback,
      technicalSpecifications: {
        ...fallback.technicalSpecifications,
        ...(product.specifications ?? {}),
      },
    };
  }

  return {
    ...fromMap,
    technicalSpecifications: {
      ...fromMap.technicalSpecifications,
      ...(product.specifications ?? {}),
    },
  };
}
