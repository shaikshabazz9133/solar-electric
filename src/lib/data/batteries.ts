import { inverterBrands } from "./inverters";
import type { Product, ProductBrand } from "./products";

const intros: Record<string, string> = {
  sungrow:
    "Stackable SBR and SBH batteries that pair with Sungrow hybrid inverters and grow from 6.4 kWh to 40 kWh in one stack.",
  goodwe:
    "Lynx F and ESA batteries for GoodWe hybrid inverters, built in modules so you can choose the size you need.",
  sigenergy:
    "SigenStor battery modules that stack under a Sigenergy controller, plus the gateway that keeps your home running in an outage.",
  foxess:
    "EQ4800 and CQ7 batteries for FoxESS hybrid inverters, from a compact home stack to a large system.",
};

/** The supplier's fifth brand tile. It holds the CQ7 range, made by FoxESS. */
const jinko: ProductBrand = {
  slug: "jinko",
  name: "Jinko",
  intro:
    "CQ7 high-voltage battery modules, made by FoxESS, for large homes and businesses.",
  logo: { src: "/images/brands/jinko.webp", width: 480, height: 160 },
};

/** The inverter makers these batteries pair with, plus Jinko. */
export const batteryBrands: ProductBrand[] = inverterBrands.flatMap((brand) => {
  const entry = { ...brand, intro: intros[brand.slug] ?? brand.intro };
  return brand.slug === "goodwe" ? [entry, jinko] : [entry];
});

type Battery = Pick<
  Product,
  | "id"
  | "name"
  | "model"
  | "brand"
  | "alsoListedUnder"
  | "tagline"
  | "description"
  | "accent"
> & {
  priceCents: number;
  /** Detail rows, in page order. Only figures the maker publishes. */
  details: [label: string, value: string][];
  warranty?: string;
  /** File names in /images/products/battery-cutouts. First is the card photo. */
  images: string[];
  datasheet?: string;
};

function toProduct(item: Battery): Product {
  const [image, ...gallery] = item.images.map(
    (file) => `/images/products/battery-cutouts/${file}.webp`,
  );

  return {
    id: item.id,
    name: item.name,
    model: item.model,
    brand: item.brand,
    alsoListedUnder: item.alsoListedUnder,
    category: "battery-storage",
    tagline: item.tagline,
    description: item.description,
    priceCents: item.priceCents,
    specs: item.details.map(([label, value]) => ({ label, value })),
    warranty:
      item.warranty ?? "Manufacturer warranty, confirmed with your quote",
    accent: item.accent,
    icon: "battery",
    image,
    gallery,
    cutout: true,
    outOfStock: true,
    datasheetUrl: item.datasheet && `/datasheets/${item.datasheet}.pdf`,
  };
}

const LFP = "Lithium iron phosphate (LFP)";
const TEN_YEARS = "10-year manufacturer";

const sungrow = { brand: "Sungrow", warranty: TEN_YEARS } as const;
const goodwe = { brand: "GoodWe" } as const;
const sigenergy = { brand: "Sigenergy" } as const;
const foxess = { brand: "FoxESS" } as const;
/** FoxESS makes the CQ7, but the supplier lists it under Jinko. */
const foxessCq7 = { brand: "FoxESS", alsoListedUnder: "Jinko" } as const;

const esaDetails: Battery["details"] = [
  ["Usable capacity", "8.0 kWh (8.32 kWh rated)"],
  ["Maximum power", "8 kW"],
  ["Battery type", LFP],
  ["Expandable", "Up to 12 modules, 6 in one stack"],
  ["Weather rating", "IP66, suits outdoor mounting"],
  ["Dimensions", "800 × 326 × 270 mm"],
  ["Weight", "79 kg"],
];

const cq7Stack: Battery["details"] = [
  ["Battery type", LFP],
  ["Expandable", "2 to 14 modules, up to 98.28 kWh"],
  ["Depth of discharge", "90%"],
  ["Weather rating", "IP65, suits outdoor mounting"],
];

export const batteries: Product[] = (
  [
    // ---- Sungrow ----
    {
      ...sungrow,
      id: "sungrow-sbr-module",
      name: "Sungrow SBR 3.2kWh Battery Module",
      tagline: "Stackable battery module that grows with your home.",
      description:
        "The Sungrow SBR is a high-voltage battery built from 3.2 kWh modules. Stack two to eight of them for 6.4 to 25.6 kWh, and add more later if your needs change. The modules plug into each other without loose wiring, and work with Sungrow hybrid inverters. The photo shows a full stack; this listing is for one module.",
      accent: "blue",
      priceCents: 85000,
      details: [
        ["Usable capacity", "3.2 kWh per module"],
        ["Battery type", LFP],
        ["Expandable", "2 to 8 modules, 6.4 to 25.6 kWh"],
        ["Depth of discharge", "Up to 100%"],
        ["Weather rating", "IP55, indoor or outdoor"],
        ["Weight", "33 kg per module"],
      ],
      images: ["sungrow-sbr"],
      datasheet: "sungrow-sbr",
    },
    {
      brand: "Sungrow",
      id: "sungrow-sbr-accessories",
      name: "Sungrow SBR Accessories Kit",
      tagline: "Base, top cover and switch unit for an SBR stack.",
      description:
        "The parts that turn Sungrow SBR modules into a finished battery: the floor base, the top cover with its charge display, and the switch unit on the side. The battery modules are sold separately.",
      accent: "slate",
      priceCents: 70000,
      details: [
        ["Works with", "Sungrow SBR battery modules"],
        ["Includes", "Base, top cover and switch unit"],
      ],
      images: ["sungrow-sbr-accessories"],
      datasheet: "sungrow-sbr",
    },
    {
      ...sungrow,
      id: "sungrow-sbh050",
      name: "Sungrow SBH 5kWh Battery Module",
      model: "SBH050-HV",
      tagline: "Larger, higher-power module for bigger homes.",
      description:
        "The Sungrow SBH is a high-voltage battery built from 5 kWh modules. Stack two to eight of them for 10 to 40 kWh. It charges and discharges at up to 50 A, so it suits homes with heavier loads and three-phase hybrid inverters. The photo shows a full stack; this listing is for one module.",
      accent: "deep",
      priceCents: 155000,
      details: [
        ["Usable capacity", "5.0 kWh per module"],
        ["Battery type", LFP],
        ["Expandable", "2 to 8 modules, 10 to 40 kWh"],
        ["Depth of discharge", "Up to 100%"],
        ["Weather rating", "IP55, indoor or outdoor"],
        ["Weight", "45 kg per module"],
      ],
      images: ["sungrow-sbh"],
      datasheet: "sungrow-sbh",
    },
    {
      brand: "Sungrow",
      id: "sungrow-sbh-accessories",
      name: "Sungrow SBH Accessories Kit",
      tagline: "Base, top cover and switch unit for an SBH stack.",
      description:
        "The parts that turn Sungrow SBH modules into a finished battery: the floor base, the top cover with its charge display, and the switch unit. The battery modules are sold separately.",
      accent: "slate",
      priceCents: 99900,
      details: [
        ["Works with", "Sungrow SBH battery modules"],
        ["Includes", "Base, top cover and switch unit"],
      ],
      images: ["sungrow-sbh-accessories"],
      datasheet: "sungrow-sbh",
    },

    // ---- GoodWe ----
    {
      ...goodwe,
      id: "goodwe-lx-f3-2",
      name: "GoodWe Lynx F G2 3.2kWh Module",
      model: "LX F3.2-20",
      tagline: "Stackable high-voltage module for GoodWe hybrid inverters.",
      description:
        "The GoodWe Lynx F G2 is built from 3.2 kWh modules that recognise each other when stacked. Use three to nine in a tower for 9.6 to 28.8 kWh, and connect up to eight towers for larger sites. The photo shows a full stack; this listing is for one module.",
      accent: "blue",
      priceCents: 71500,
      details: [
        ["Usable capacity", "3.2 kWh per module"],
        ["Battery type", LFP],
        ["Expandable", "3 to 9 modules, 9.6 to 28.8 kWh"],
        ["Weather rating", "IP55, indoor or outdoor"],
      ],
      images: ["goodwe-lynx-f"],
      datasheet: "goodwe-lynx-f-g2",
    },
    {
      ...goodwe,
      id: "goodwe-lx-f-pcu",
      name: "GoodWe Lynx F G2 Control Unit",
      model: "PCU and parts",
      tagline: "Power control unit that runs a Lynx F G2 tower.",
      description:
        "The power control unit sits on top of a GoodWe Lynx F G2 tower. It connects the battery modules to your inverter and shows the charge level on the front. The battery modules are sold separately.",
      accent: "slate",
      priceCents: 69500,
      details: [["Works with", "GoodWe Lynx F G2 battery modules"]],
      images: ["goodwe-lynx-f-control"],
      datasheet: "goodwe-lynx-f-g2",
    },
    {
      ...goodwe,
      id: "goodwe-gw8-3-bat-g20",
      name: "GoodWe ESA 8kWh Battery, Heated",
      model: "GW8.3-BAT-D-G20",
      tagline: "ESA battery module with built-in heating for cold nights.",
      description:
        "An 8 kWh battery module for GoodWe's ESA all-in-one system. The built-in heater lets it keep charging down to -18 °C, which suits frosty winters, and it has its own fire protection inside. Modules stack under the ESA inverter or mount on a wall. The photo shows the different tower sizes; this listing is for one module.",
      accent: "deep",
      priceCents: 210000,
      details: [
        ...esaDetails,
        ["Charging temperature", "-18 °C to 55 °C"],
      ],
      images: ["goodwe-esa-sizes", "goodwe-esa-tower"],
      datasheet: "goodwe-esa-3-10kw",
    },
    {
      ...goodwe,
      id: "goodwe-gw8-3-bat-g21",
      name: "GoodWe ESA 8kWh Battery",
      model: "GW8.3-BAT-D-G21",
      tagline: "Battery module for the GoodWe ESA all-in-one system.",
      description:
        "An 8 kWh battery module for GoodWe's ESA all-in-one system, with its own fire protection inside. It charges at 2 °C and above, so it suits garages and milder spots. Modules stack under the ESA inverter or mount on a wall. The photo shows a full tower; this listing is for one module.",
      accent: "blue",
      priceCents: 210000,
      details: [...esaDetails, ["Charging temperature", "2 °C to 55 °C"]],
      images: ["goodwe-esa-tower"],
      datasheet: "goodwe-esa-3-10kw",
    },

    // ---- Sigenergy ----
    {
      ...sigenergy,
      id: "sigenstor-bat-5",
      name: "SigenStor BAT 5.0",
      tagline: "The smaller battery module for a SigenStor system.",
      description:
        "A 5.2 kWh battery module that stacks under a Sigenergy controller. Use up to six modules in one stack, and mix them with BAT 8.0 modules to reach the size you need. The controller is sold separately.",
      accent: "blue",
      priceCents: 190500,
      details: [
        ["Usable capacity", "5.2 kWh (5.38 kWh total)"],
        ["Maximum power", "2.5 kW"],
        ["Battery type", LFP],
        ["Expandable", "Up to 6 modules in a stack"],
        ["Weather rating", "IP66, suits outdoor mounting"],
        ["Dimensions", "767 × 270 × 260 mm"],
        ["Weight", "55 kg"],
      ],
      images: ["sigen-bat-5"],
      datasheet: "sigenergy-sigen-battery",
    },
    {
      ...sigenergy,
      id: "sigenstor-bat-8",
      name: "SigenStor BAT 8.0",
      tagline: "The higher-capacity module for a SigenStor system.",
      description:
        "A 7.8 kWh battery module that stacks under a Sigenergy controller. Use up to six modules in one stack for larger homes or longer backup. The photo shows a full stack; this listing is for one module, and the controller is sold separately.",
      accent: "deep",
      priceCents: 249900,
      details: [
        ["Usable capacity", "7.8 kWh (8.06 kWh total)"],
        ["Maximum power", "4 kW"],
        ["Battery type", LFP],
        ["Expandable", "Up to 6 modules in a stack"],
        ["Weather rating", "IP66, suits outdoor mounting"],
        ["Dimensions", "767 × 270 × 260 mm"],
        ["Weight", "70 kg"],
      ],
      images: ["sigen-bat-8", "sigen-bat-8-side"],
      datasheet: "sigenergy-sigen-battery",
    },
    {
      ...sigenergy,
      id: "sigenstor-bat-9",
      name: "SigenStor 9kWh Battery with LED",
      tagline: "High-capacity SigenStor module with LED lighting.",
      description:
        "A 9.04 kWh battery module for the SigenStor system, which brings solar, storage and EV charging together in one tidy stack. Start with the capacity you need and add modules later. The photos show a full stack; this listing is for one module, and the controller is sold separately.",
      accent: "slate",
      priceCents: 259900,
      warranty: TEN_YEARS,
      details: [
        ["Total capacity", "9.04 kWh"],
        ["Battery type", LFP],
      ],
      images: ["sigen-bat-9", "sigen-bat-9-left", "sigen-bat-9-right"],
    },
    {
      ...sigenergy,
      id: "sigen-gateway-sp",
      name: "Sigen Gateway SP",
      model: "Single-phase",
      tagline: "Keeps a single-phase home running when the grid goes down.",
      description:
        "The Sigen Gateway connects your home, the grid and your SigenStor system. When the grid fails, it separates your home and keeps it running from the battery. It is an add-on for a SigenStor system, not a battery.",
      accent: "blue",
      priceCents: 69500,
      details: [
        ["Works with", "Single-phase SigenStor systems"],
        ["Maximum power", "12 kW"],
        ["Weather rating", "IP54"],
      ],
      images: ["sigen-gateway"],
    },

    // ---- FoxESS ----
    {
      ...foxess,
      id: "foxess-eq4800-m",
      name: "FoxESS EQ4800-M Master Module",
      tagline: "The lead module that every EQ4800 stack starts with.",
      description:
        "The EQ4800-M is the lead module of a FoxESS EQ4800 battery. It holds 4.66 kWh and shows the charge level on its front. Every stack needs one, plus one to eight EQ4800-S modules, for 9.32 to 41.93 kWh. The photo shows a full stack; this listing is for one module.",
      accent: "blue",
      priceCents: 101000,
      warranty: TEN_YEARS,
      details: [
        ["Usable capacity", "4.66 kWh"],
        ["Battery type", LFP],
        ["Expandable", "2 to 9 modules, up to 41.93 kWh"],
        ["Depth of discharge", "100%"],
        ["Weather rating", "IP65, suits outdoor mounting"],
      ],
      images: ["foxess-eq4800"],
      datasheet: "foxess-eq4800",
    },
    {
      ...foxess,
      id: "foxess-eq4800-s",
      name: "FoxESS EQ4800-S Add-on Module",
      tagline: "Adds 4.66 kWh to an EQ4800 stack.",
      description:
        "The EQ4800-S adds 4.66 kWh to a FoxESS EQ4800 battery. Stack one to eight of them with an EQ4800-M lead module, and add more later as your needs grow.",
      accent: "slate",
      priceCents: 101000,
      warranty: TEN_YEARS,
      details: [
        ["Usable capacity", "4.66 kWh"],
        ["Battery type", LFP],
        ["Expandable", "2 to 9 modules, up to 41.93 kWh"],
        ["Depth of discharge", "100%"],
        ["Weather rating", "IP65, suits outdoor mounting"],
        ["Weight", "39 kg"],
      ],
      images: ["foxess-eq4800-module", "foxess-eq4800"],
      datasheet: "foxess-eq4800",
    },
    {
      ...foxessCq7,
      id: "foxess-cq7-m",
      name: "FoxESS CQ7-M Battery Module",
      tagline: "7 kWh lead module for large homes and businesses.",
      description:
        "The CQ7-M is the lead module of a FoxESS CQ7 battery and holds 7.02 kWh. Add CQ7-S modules to build a stack from 14.04 kWh up to 98.28 kWh, enough for large homes and businesses. The photo shows a full stack; this listing is for one module.",
      accent: "deep",
      priceCents: 157500,
      details: [["Total capacity", "7.02 kWh"], ...cq7Stack],
      images: ["foxess-cq7"],
      datasheet: "foxess-cq7",
    },
    {
      ...foxessCq7,
      id: "foxess-cq7-s",
      name: "FoxESS CQ7-S Add-on Module",
      model: "CQ7-S(W)",
      tagline: "Adds 7 kWh to a CQ7 stack.",
      description:
        "The CQ7-S adds 7.02 kWh to a FoxESS CQ7 battery. Stack one to thirteen of them with a CQ7-M lead module to reach the size you need. The photo shows a full stack; this listing is for one module.",
      accent: "slate",
      priceCents: 157500,
      details: [
        ["Total capacity", "7.02 kWh"],
        ...cq7Stack,
        ["Weight", "50.5 kg"],
      ],
      images: ["foxess-cq7"],
      datasheet: "foxess-cq7",
    },
    {
      ...foxessCq7,
      id: "foxess-cq7-master",
      name: "FoxESS CQ7 Master Unit",
      model: "V6M",
      tagline: "Master unit for a FoxESS CQ7 battery stack.",
      description:
        "The master unit for a FoxESS CQ7 battery. The battery modules are sold separately. The photo shows a full stack. Ask us which parts your system needs and we will put the full list together for you.",
      accent: "blue",
      priceCents: 61500,
      details: [["Works with", "FoxESS CQ7 battery modules"]],
      images: ["foxess-cq7"],
      datasheet: "foxess-cq7",
    },
  ] satisfies Battery[]
).map(toProduct);
