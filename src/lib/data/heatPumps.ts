import type { Product, ProductBrand } from "./products";

export const heatPumpBrands: ProductBrand[] = [
  {
    slug: "haier",
    name: "Haier",
    intro:
      "All-in-one hot water heat pumps in 250 and 330 litres, with built-in Wi-Fi.",
    logo: { src: "/images/brands/haier.webp", width: 517, height: 160 },
  },
  {
    slug: "midea",
    name: "Midea",
    intro:
      "A 280 litre hot water heat pump that plugs into a normal 10 amp power point.",
    logo: { src: "/images/brands/midea.webp", width: 415, height: 160 },
  },
  {
    slug: "reclaim",
    name: "Reclaim",
    intro:
      "Australian-made hot water heat pumps with an 8-year parts and labour warranty.",
    logo: { src: "/images/brands/reclaim.webp", width: 403, height: 122 },
  },
  {
    slug: "rinnai",
    name: "Rinnai",
    intro:
      "Enviroflo hot water heat pumps for bigger households, plus gas continuous flow.",
    logo: { src: "/images/brands/rinnai.webp", width: 640, height: 149 },
  },
  {
    slug: "stiebel-eltron",
    name: "Stiebel Eltron",
    intro:
      "Hot water heat pumps from 200 to 302 litres, and compact electric instant water heaters.",
    logo: { src: "/images/brands/stiebel-eltron.webp", width: 600, height: 92 },
  },
];

type WaterHeater = Pick<
  Product,
  | "id"
  | "name"
  | "model"
  | "brand"
  | "tagline"
  | "description"
  | "accent"
  | "warranty"
> & {
  priceCents: number;
  /** Detail rows, in page order. Only figures the maker publishes. */
  details: [label: string, value: string][];
  /** File names in /images/products/heat-pump-cutouts. First is the card photo. */
  images: string[];
  datasheet?: string;
};

function toProduct(item: WaterHeater): Product {
  const [image, ...gallery] = item.images.map(
    (file) => `/images/products/heat-pump-cutouts/${file}.webp`,
  );

  return {
    id: item.id,
    name: item.name,
    model: item.model,
    brand: item.brand,
    category: "heat-pump",
    tagline: item.tagline,
    description: item.description,
    priceCents: item.priceCents,
    specs: item.details.map(([label, value]) => ({ label, value })),
    warranty: item.warranty,
    accent: item.accent,
    icon: "thermometer",
    image,
    gallery,
    cutout: true,
    datasheetUrl: item.datasheet && `/datasheets/${item.datasheet}.pdf`,
  };
}

const WARRANTY_ON_QUOTE = "Manufacturer warranty, confirmed with your quote";
const R290 = "R290, a natural gas with very low climate impact";

const haier = { brand: "Haier", datasheet: "haier-monoblock" } as const;
const rinnai = { brand: "Rinnai", datasheet: "rinnai-enviroflo" } as const;
const stiebel = { brand: "Stiebel Eltron" } as const;
const shpO = { ...stiebel, datasheet: "stiebel-shp-o-201-301" } as const;

const delDetails: WaterHeater["details"] = [
  ["Type", "Electric, heats water as you use it"],
  ["Phases", "Three-phase, 415 V"],
  ["Water temperature", "Up to 50°C"],
  ["Weather rating", "IP25"],
  ["Dimensions", "466 × 225 × 116 mm"],
  ["Weight", "3.1 kg"],
];

export const heatPumps: Product[] = (
  [
    // ---- Hot water heat pumps ----
    {
      id: "midea-hp280",
      brand: "Midea",
      name: "Midea HP280 280L",
      model: "RSJ-23/300RDN7-L2",
      tagline: "280 litre heat pump that plugs into a normal power point.",
      description:
        "The Midea HP280 takes heat from the outside air and uses it to warm a 280 litre tank, so it needs far less power than a standard electric hot water system. It plugs into a 10 amp power point and can be controlled over Wi-Fi. Choose Economy to use the heat pump only, Hybrid to add the booster element, or E-heater when the weather is very cold.",
      accent: "slate",
      warranty: "7-year manufacturer, terms confirmed with your quote",
      priceCents: 185000,
      details: [
        ["Tank size", "280 L"],
        ["Water temperature", "55 to 70°C, set to 60°C"],
        ["Booster element", "1 kW"],
        ["Works in", "-7 to 43°C, or -20 to 45°C with the element"],
        ["Noise", "48 dB(A)"],
        ["Refrigerant", R290],
        ["Connectivity", "Wi-Fi"],
        ["Dimensions", "650 × 1962 mm (diameter × height)"],
        ["Weight", "138 kg empty"],
      ],
      images: ["midea-hp280", "midea-hp280-side", "midea-hp280-top"],
      datasheet: "midea-hp280",
    },
    {
      ...shpO,
      id: "stiebel-shp-o-201",
      name: "Stiebel Eltron SHP-O 201 200L",
      model: "Premium, 207264",
      tagline: "Neat 200 litre outdoor heat pump with app control.",
      description:
        "The SHP-O 201 Premium is the shorter of the two Stiebel Eltron Premium models, for homes that do not need a 300 litre tank. It is made to sit outdoors, connects to your Wi-Fi, and can use your own solar power. A timer lets you choose when it heats, and a hygiene program looks after the water in the tank.",
      accent: "slate",
      warranty: WARRANTY_ON_QUOTE,
      priceCents: 299000,
      details: [
        ["Tank size", "200 L"],
        ["Water temperature", "Up to 65°C, or 75°C with the element"],
        ["Booster element", "1.5 kW"],
        ["Works in", "-10 to 43°C"],
        ["Refrigerant", R290],
        ["Connectivity", "Built-in Wi-Fi, app control"],
        ["Dimensions", "650 × 1478 mm (diameter × height)"],
        ["Weight", "100 kg empty"],
      ],
      images: ["stiebel-shp-o-201", "stiebel-shp-o-201-scene"],
    },
    {
      ...shpO,
      id: "stiebel-shp-o-301",
      name: "Stiebel Eltron SHP-O 301 300L",
      model: "Premium, 207265",
      tagline: "300 litre outdoor heat pump for busier homes.",
      description:
        "The SHP-O 301 Premium gives larger households a 300 litre tank in the same slim white and black design. It is made to sit outdoors, connects to your Wi-Fi, and can use your own solar power. A timer lets you choose when it heats, and a hygiene program looks after the water in the tank.",
      accent: "slate",
      warranty: WARRANTY_ON_QUOTE,
      priceCents: 315000,
      details: [
        ["Tank size", "300 L"],
        ["Water temperature", "Up to 65°C, or 75°C with the element"],
        ["Booster element", "1.5 kW"],
        ["Works in", "-10 to 43°C"],
        ["Refrigerant", R290],
        ["Connectivity", "Built-in Wi-Fi, app control"],
        ["Dimensions", "650 × 1903 mm (diameter × height)"],
        ["Weight", "120 kg empty"],
      ],
      images: ["stiebel-shp-o-301"],
    },
    {
      id: "reclaim-300rec25p",
      brand: "Reclaim",
      name: "Reclaim Eco R290 300L",
      model: "300REC25P",
      tagline: "Australian-made heat pump with a long warranty.",
      description:
        "The Reclaim Eco R290 is designed and made in Australia. The heat pump and the 287 litre tank come as one unit that plugs in, which keeps the installation simple. Eco mode is for everyday savings, Boost is for extra hot water, and Holiday mode cuts power use while you are away. You can set times to match your solar.",
      accent: "slate",
      warranty: "8-year manufacturer, parts and labour",
      priceCents: 329900,
      details: [
        ["Tank size", "287 L"],
        ["Booster element", "1.2 kW"],
        ["Refrigerant", R290],
        ["Connectivity", "Controller or Reclaim app"],
        ["Dimensions", "620 × 2005 mm (diameter × height)"],
        ["Weight", "125 kg empty"],
      ],
      images: ["reclaim-300rec25p"],
      datasheet: "reclaim-eco-r290",
    },
    {
      ...haier,
      id: "haier-250m1",
      name: "Haier Monoblock 250L",
      model: "250M1-U1",
      tagline: "Quiet all-in-one heat pump with built-in Wi-Fi.",
      description:
        "The Haier 250L has the heat pump and tank in one unit, and is one of the quietest in our range. Use the app to pick from five modes, heat water when power is cheaper, or make the most of your solar. An electric element is there when you need extra hot water.",
      accent: "slate",
      warranty: "7 years on the cylinder, 5 years on parts and labour",
      priceCents: 235000,
      details: [
        ["Tank size", "246 L"],
        ["Water temperature", "Up to 65°C, or 75°C with the element"],
        ["Booster element", "1.5 kW"],
        ["Works in", "-7 to 45°C"],
        ["Noise", "43 dB(A)"],
        ["Refrigerant", R290],
        ["Connectivity", "Built-in Wi-Fi, app control"],
        ["Weather rating", "IP24"],
        ["Dimensions", "600 × 630 × 1951 mm"],
        ["Weight", "106 kg empty"],
      ],
      images: ["haier-250m1"],
    },
    {
      ...haier,
      id: "haier-hp330m1",
      name: "Haier Monoblock 330L",
      model: "HP330M1U1",
      tagline: "Large 330 litre heat pump with a boost mode.",
      description:
        "The Haier 330L is made for homes that use a lot of hot water. It has a bigger tank, a stronger heat pump and a 2.2 kW element for boost mode. Use the app to pick from five modes, heat water when power is cheaper, or make the most of your solar. This model is hard-wired by an electrician.",
      accent: "slate",
      warranty: WARRANTY_ON_QUOTE,
      priceCents: 245000,
      details: [
        ["Tank size", "330 L"],
        ["Water temperature", "Up to 65°C, or 75°C with the element"],
        ["Booster element", "2.2 kW"],
        ["Works in", "-7 to 45°C"],
        ["Noise", "47 dB(A)"],
        ["Refrigerant", R290],
        ["Connectivity", "Built-in Wi-Fi, app control"],
        ["Weather rating", "IP24"],
        ["Dimensions", "710 × 758 × 1941 mm"],
        ["Weight", "122 kg empty"],
      ],
      images: ["haier-hp330m1", "haier-hp330m1-side"],
    },
    {
      ...rinnai,
      id: "rinnai-ehpg300",
      name: "Rinnai Enviroflo GR 300L",
      model: "EHPG300VM10",
      tagline: "300 litre heat pump with a built-in booster element.",
      description:
        "The Rinnai Enviroflo GR takes heat from the air to warm a 300 litre tank, and its electric element keeps hot water coming on cold or busy days. Built-in Wi-Fi lets you control it from anywhere, and you can link it to your solar or run it only at off-peak times.",
      accent: "slate",
      warranty: WARRANTY_ON_QUOTE,
      priceCents: 258000,
      details: [
        ["Tank size", "300 L"],
        ["Booster element", "1 kW"],
        ["Works in", "-7 to 45°C"],
        ["Noise", "46 dB(A)"],
        ["Refrigerant", R290],
        ["Connectivity", "Built-in Wi-Fi, app control"],
        ["Weather rating", "IP24"],
        ["Dimensions", "640 × 2055 mm (diameter × height)"],
        ["Weight", "124 kg empty"],
      ],
      images: ["rinnai-gr-300", "rinnai-gr-300-back", "rinnai-gr-300-home"],
    },
    {
      ...rinnai,
      id: "rinnai-ehpa340",
      name: "Rinnai Enviroflo AR 340L",
      model: "EHPA340VM",
      tagline: "Our biggest tank, designed and built in Australia.",
      description:
        "The Rinnai Enviroflo AR has a 340 litre tank, the largest in our range, and Rinnai rates it for up to seven people. It is designed and built in Australia, runs quietly, and has a 2.4 kW element for cold or busy days. Built-in Wi-Fi lets you control it from anywhere, and you can link it to your solar.",
      accent: "slate",
      warranty: "7 years on the cylinder, other parts confirmed with your quote",
      priceCents: 325000,
      details: [
        ["Tank size", "340 L"],
        ["Booster element", "2.4 kW"],
        ["Works in", "-7 to 45°C"],
        ["Noise", "45 dB(A)"],
        ["Refrigerant", R290],
        ["Connectivity", "Built-in Wi-Fi, app control"],
        ["Weather rating", "IP24"],
        ["Dimensions", "652 × 2095 mm (diameter × height)"],
        ["Weight", "138 kg empty"],
      ],
      images: ["rinnai-ar-340", "rinnai-ar-340-back", "rinnai-ar-340-home"],
    },
    {
      ...stiebel,
      id: "stiebel-wwk-302h",
      name: "Stiebel Eltron WWK 302 H 302L",
      model: "232905",
      tagline: "Well-insulated 302 litre heat pump with a booster element.",
      description:
        "The WWK 302 H is made for outdoor installation and has a well-insulated 302 litre tank. A clear display shows how much hot water is ready to use. It can connect to your solar system, and its smart element steps in when you need more hot water.",
      accent: "slate",
      warranty: WARRANTY_ON_QUOTE,
      priceCents: 285000,
      details: [
        ["Tank size", "302 L"],
        ["Water temperature", "Up to 65°C"],
        ["Works in", "-5 to 42°C"],
        ["Noise", "45 dB(A) at 1 m"],
        ["Dimensions", "690 × 1905 mm (diameter × height)"],
        ["Weight", "135 kg empty"],
      ],
      images: ["stiebel-wwk-302h", "stiebel-wwk-302h-garden"],
      datasheet: "stiebel-wwk-302h",
    },

    // ---- Instant water heaters: no tank, and not heat pumps ----
    {
      ...stiebel,
      id: "stiebel-del-18",
      name: "Stiebel Eltron DEL 18 Plus",
      model: "Electric instant water heater",
      tagline: "Small wall unit that heats water as you use it.",
      description:
        "The DEL 18 Plus heats water only when you turn on a tap, so there is no tank and it takes up very little wall space. Set the exact temperature on the display, save your favourites, and limit the heat to help protect children. Eco mode saves water and power. It needs a three-phase supply, which we can check for you.",
      accent: "slate",
      warranty: "7-year manufacturer for homes",
      priceCents: 90000,
      details: [["Maximum power", "19.4 kW, 27 A per phase"], ...delDetails],
      images: [
        "stiebel-del-18",
        "stiebel-del-18-side",
        "stiebel-del-18-display",
      ],
    },
    {
      ...stiebel,
      id: "stiebel-del-27",
      name: "Stiebel Eltron DEL 27 Plus",
      model: "Electric instant water heater",
      tagline: "The stronger model, for homes that use more hot water.",
      description:
        "The DEL 27 Plus is the same size as the DEL 18 Plus but has more power, so it can heat more water at once. There is no tank, and it only uses power when a tap is on. Set the exact temperature on the display and save your favourites. It needs a three-phase supply, which we can check for you.",
      accent: "slate",
      warranty: "7-year manufacturer for homes",
      priceCents: 99000,
      details: [["Maximum power", "28 kW, 39 A per phase"], ...delDetails],
      images: [
        "stiebel-del-27",
        "stiebel-del-27-side",
        "stiebel-del-27-bathroom",
      ],
    },
    {
      brand: "Rinnai",
      id: "rinnai-b26",
      name: "Rinnai Infinity B26",
      model: "Gas instant water heater",
      tagline: "Gas hot water that does not run out.",
      description:
        "The Rinnai Infinity B26 uses gas to heat water as it flows through, so there is no tank to run out. It only burns gas while a tap is on, and its slim case mounts on an outside wall. Natural gas and LPG models are available. Gas work must be done by a licensed gas fitter.",
      accent: "slate",
      warranty: WARRANTY_ON_QUOTE,
      priceCents: 88000,
      details: [
        ["Type", "Gas, heats water as you use it"],
        ["Hot water flow", "Up to 26 litres a minute"],
        ["Gas type", "Natural gas or LPG"],
        ["Energy rating", "6 star gas rating"],
      ],
      images: ["rinnai-b26"],
    },
  ] satisfies WaterHeater[]
).map(toProduct);
