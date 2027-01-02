import { inverterBrands } from "./inverters";
import type { Product, ProductBrand } from "./products";

const logoOf = (slug: string) =>
  inverterBrands.find((brand) => brand.slug === slug)?.logo;

export const evChargerBrands: ProductBrand[] = [
  {
    slug: "zappi",
    name: "Zappi",
    intro:
      "The solar-aware charger from myenergi. It can fill your car from spare solar power, on single or three-phase supply.",
  },
  {
    slug: "goodwe",
    name: "GoodWe",
    intro:
      "HCA G2 smart chargers in 7 kW and 22 kW, made to work with GoodWe solar inverters and batteries.",
    logo: logoOf("goodwe"),
  },
  {
    slug: "foxess",
    name: "FoxESS",
    intro:
      "Compact smart chargers from 7.3 kW to 22 kW that can charge your car straight from your solar.",
    logo: logoOf("foxess"),
  },
];

type Charger = Pick<
  Product,
  "id" | "name" | "model" | "brand" | "tagline" | "description" | "accent"
> & {
  priceCents: number;
  power: string;
  phases: string;
  /** Connector, and the cable length where the charger comes with one. */
  connector: string;
  dimensions: string;
  weight?: string;
  rating: string;
  start: string;
  connectivity: string;
  warranty?: string;
  /** File names in /images/products/ev-cutouts. The first is the card photo. */
  images: string[];
  datasheet: string;
};

function toProduct(item: Charger): Product {
  const [image, ...gallery] = item.images.map(
    (file) => `/images/products/ev-cutouts/${file}.webp`,
  );

  return {
    id: item.id,
    name: item.name,
    model: item.model,
    brand: item.brand,
    category: "ev-chargers",
    tagline: item.tagline,
    description: item.description,
    priceCents: item.priceCents,
    specs: [
      { label: "Charging power", value: item.power },
      { label: "Phases", value: item.phases },
      { label: "Connector", value: item.connector },
      { label: "Weather rating", value: item.rating },
    ],
    warranty:
      item.warranty ?? "Manufacturer warranty, confirmed with your quote",
    datasheet: [
      { label: "Start charging by", value: item.start },
      { label: "Connectivity", value: item.connectivity },
      { label: "Dimensions", value: item.dimensions },
      ...(item.weight ? [{ label: "Weight", value: item.weight }] : []),
    ],
    accent: item.accent,
    icon: "ev",
    image,
    gallery,
    cutout: true,
    datasheetUrl: `/datasheets/${item.datasheet}.pdf`,
  };
}

const zappi = {
  brand: "Zappi",
  power: "7 kW single-phase or 22 kW three-phase",
  phases: "Single-phase or three-phase",
  connector: "Type 2, fixed 6.5 m cable",
  dimensions: "282 × 439 × 122 mm",
  rating: "IP65, suits outdoor mounting",
  start: "Buttons on the unit or the app, with a PIN lock",
  connectivity: "Wi-Fi and Ethernet",
  warranty: "3-year manufacturer",
  datasheet: "zappi-v2-1",
} as const;

const goodwe = {
  brand: "GoodWe",
  dimensions: "208 × 450 × 170 mm",
  rating: "IP66 body, IP55 plug",
  start: "App, RFID card or automatically",
  connectivity: "Wi-Fi, Bluetooth and Ethernet",
  datasheet: "goodwe-hca-g2-ev",
} as const;

const foxess = {
  brand: "FoxESS",
  start: "App, RFID card or plug and charge",
  connectivity: "Wi-Fi, Bluetooth and Ethernet",
} as const;

export const evChargers: Product[] = (
  [
    {
      ...goodwe,
      id: "goodwe-hca-7kw",
      name: "GoodWe HCA G2 7kW",
      model: "GW7K-HCA-20, single-phase",
      tagline: "Smart home charger with a long 7.5 m cable and RFID access.",
      description:
        "The GoodWe HCA G2 7kW is a smart charger for single-phase homes. It works with your GoodWe inverter and battery, so you can charge from solar first, charge quickly from the grid, or set a schedule in the app. The 7.5 metre cable reaches most parking spots, and two RFID cards are included.",
      accent: "blue",
      priceCents: 71400,
      power: "7 kW",
      phases: "Single-phase",
      connector: "Type 2, fixed 7.5 m cable",
      weight: "5.6 kg",
      images: ["goodwe-hca-7kw"],
    },
    {
      ...zappi,
      id: "zappi-2h22tw-t",
      name: "Zappi V2.1 Multiphase White",
      model: "2H22TW-T, 7/22 kW",
      tagline: "Solar-aware charger with a fixed cable, in white.",
      description:
        "The white Zappi V2.1 watches how much spare solar power your home has and adjusts the charge to match. ECO+ mode waits for surplus solar, ECO tops up from the grid when needed, and FAST charges at full power. One unit suits both single-phase and three-phase homes, and the 6.5 metre cable wraps around its built-in holder.",
      accent: "blue",
      priceCents: 131500,
      images: ["zappi-white-and-black", "zappi-white"],
    },
    {
      ...zappi,
      id: "zappi-2h22tb-t",
      name: "Zappi V2.1 Multiphase Black",
      model: "2H22TB-T, 7/22 kW",
      tagline: "Solar-aware charger with a fixed cable, in black.",
      description:
        "The black Zappi V2.1 watches how much spare solar power your home has and adjusts the charge to match. ECO+ mode waits for surplus solar, ECO tops up from the grid when needed, and FAST charges at full power. One unit suits both single-phase and three-phase homes, and the 6.5 metre cable wraps around its built-in holder.",
      accent: "slate",
      priceCents: 133000,
      images: ["zappi-black", "zappi-black-side"],
    },
    {
      ...goodwe,
      id: "goodwe-hca-22kw",
      name: "GoodWe HCA G2 22kW",
      model: "GW22K-HCA-20, three-phase",
      tagline: "Fast three-phase charger that works with your solar.",
      description:
        "The GoodWe HCA G2 22kW is a fast charger for three-phase homes and workplaces. It switches between phases to make the most of spare solar, and you can choose solar-first, fast or scheduled charging in the app. Two RFID cards are included.",
      accent: "deep",
      priceCents: 88200,
      power: "22 kW",
      phases: "Three-phase",
      connector: "Type 2, fixed 6 m cable (7.5 m optional)",
      weight: "6.4 kg with the 6 m cable",
      images: ["goodwe-hca-22kw"],
    },
    {
      ...foxess,
      id: "foxess-l07p",
      name: "FoxESS L Series 7.3kW",
      model: "EV-L07PC-BLACK, single-phase",
      tagline: "Small, neat home charger in matte black.",
      description:
        "The FoxESS L Series 7.3kW is one of the smallest chargers we supply, at under 20 cm square. It can use your solar power directly, adjusts its speed to what else your home is using, and lets you set a charging time in the app.",
      accent: "slate",
      priceCents: 61500,
      power: "7.3 kW",
      phases: "Single-phase",
      connector: "Type 2, fixed 5 m cable (6 m optional)",
      dimensions: "197 × 196 × 105 mm",
      weight: "3.7 kg",
      rating: "IP55, suits outdoor mounting",
      images: ["foxess-l-7kw"],
      datasheet: "foxess-l-series-ev",
    },
    {
      ...foxess,
      id: "foxess-l11p",
      name: "FoxESS L Series 11kW",
      model: "EV-L011PC-BLACK, three-phase",
      tagline: "The same neat black charger, for three-phase homes.",
      description:
        "The FoxESS L Series 11kW gives three-phase homes faster charging from the same small black case. It can use your solar power directly, adjusts its speed to what else your home is using, and lets you set a charging time in the app.",
      accent: "slate",
      priceCents: 68500,
      power: "11 kW",
      phases: "Three-phase",
      connector: "Type 2, fixed 5 m cable (6 m optional)",
      dimensions: "197 × 196 × 105 mm",
      weight: "4.0 kg",
      rating: "IP55, suits outdoor mounting",
      images: ["foxess-l-11kw"],
      datasheet: "foxess-l-series-ev",
    },
    {
      // The supplier calls this a socket version, but its photos and the
      // datasheet show a fixed cable, so the page does not promise either.
      ...foxess,
      id: "foxess-a022k",
      name: "FoxESS A Series 22kW",
      model: "EV-A-022KP1-E-B-WO, three-phase",
      tagline: "Full-speed three-phase charger for homes and workplaces.",
      description:
        "The FoxESS A Series 22kW charges at full three-phase speed. It can send surplus solar straight to your car, balances its load against the rest of the building, and lets you set a charging time in the app. The case is treated against salt mist and sun.",
      accent: "deep",
      priceCents: 96000,
      power: "22 kW",
      phases: "Three-phase",
      connector: "Type 2",
      dimensions: "190 × 320 × 130 mm",
      rating: "IP65 body, IP55 socket",
      images: ["foxess-a-22kw"],
      datasheet: "foxess-a-series-ev",
    },
  ] satisfies Charger[]
).map(toProduct);
