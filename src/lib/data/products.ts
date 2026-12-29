export type ProductBrand = {
  slug: string;
  /** Matches `Product.brand`. */
  name: string;
  intro: string;
  /** Falls back to the name set as a wordmark when there is no logo file. */
  logo?: { src: string; width: number; height: number };
};

export type ProductCategory = {
  slug: string;
  label: string;
  icon: string;
  blurb: string;
  /** Manufacturers shown as a picker above the range. Omit for no picker. */
  brands?: ProductBrand[];
  /** Artwork used by the category cards on /products. */
  image: string;
  /**
   * Three frames shown in the Projects page tab gallery, each with the caption
   * that sits under it. These are placeholder vector scenes — replace the paths
   * with real job photography (any aspect ratio, they are cropped to 4:3) and
   * no component needs to change.
   */
  gallery: { src: string; caption: string }[];
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  /** Manufacturer's model number, shown under the name. */
  model?: string;
  category: string;
  tagline: string;
  /** Short copy; its presence selects the short product page (PanelDetail). */
  description?: string;
  /** Supply-only price in cents, before GST. */
  priceCents?: number;
  specs: { label: string; value: string }[];
  warranty: string;
  /**
   * Extended datasheet rows. `specs` is the four-up summary shown on cards;
   * this is everything else the comparison table needs — dimensions, weight,
   * operating range, origin. Optional, so a category can be added without one.
   */
  datasheet?: { label: string; value: string }[];
  /** One line answering "who is this for" in the hero key-spec list. */
  bestFor?: string;
  /** Indicative supply-and-install range, shown in the hero key-spec list. */
  priceRange?: string;
  badge?: "Best seller" | "New" | "Premium" | "Best value";
  accent: "blue" | "deep" | "red" | "slate";
  icon: string;
  /**
   * Photograph for the card. Solar panels use the real product shot; every
   * other category shows representative kit, because those model names are
   * Eagle's own lines.
   */
  image: string;
  /** Dimension drawing, shown as the second gallery image. */
  drawing?: string;
  /** Manufacturer datasheet PDF behind the download button. */
  datasheetUrl?: string;
  /** Shows the "Out of stock" badge. Remove it when stock arrives. */
  outOfStock?: boolean;
  /** Product cut-out on white, so cards skip the photo-darkening gradient. */
  cutout?: boolean;
};

export const productCategories: ProductCategory[] = [
  {
    slug: "solar-panels",
    label: "Solar Panels",
    icon: "sun",
    blurb: "Tier-1 modules with 25-year performance guarantees.",
    brands: [
      {
        slug: "jinko",
        name: "Jinko",
        intro: "Tiger Neo N-type TOPCon panels with dual glass, in 475W full black and 510W black frame.",
        logo: { src: "/images/brands/jinko.webp", width: 480, height: 160 },
      },
      {
        slug: "trina",
        name: "Trina",
        intro: "Vertex S+ N-type i-TOPCon dual-glass panels, sized for residential rooftops.",
        logo: { src: "/images/brands/trina.webp", width: 722, height: 160 },
      },
      {
        slug: "aiko",
        name: "AIKO",
        intro: "Neostar all-black panels built on N-type ABC back-contact cells, up to 24.5% efficient.",
        logo: { src: "/images/brands/aiko.webp", width: 609, height: 160 },
      },
      {
        slug: "tongwei",
        name: "Tongwei",
        intro: "N-type TNC dual-glass panels with a black frame and 23.8% module efficiency.",
      },
    ],
    image: "/images/products/solar-panels-1.jpg",
    gallery: [
      { src: "/images/products/solar-panels-1.jpg", caption: "Array laid out to the shade model" },
      { src: "/images/products/solar-panels-2.jpg", caption: "Rail-less mounting, flashed and sealed" },
      { src: "/images/products/solar-panels-3.jpg", caption: "Modules clamped down and torqued" },
    ],
  },
  {
    slug: "inverters",
    label: "Inverters",
    icon: "cpu",
    blurb: "String, hybrid and microinverter platforms.",
    image: "/images/products/inverters-1.jpg",
    gallery: [
      { src: "/images/products/inverters-1.jpg", caption: "Inverters mounted where they can breathe" },
      { src: "/images/products/inverters-2.jpg", caption: "Inverter, disconnect and meter in one run" },
      { src: "/images/products/inverters-3.jpg", caption: "Microinverter — one per module" },
    ],
  },
  {
    slug: "ev-chargers",
    label: "EV Chargers",
    icon: "ev",
    blurb: "Level 2 charging for homes and fleets.",
    image: "/images/products/ev-chargers-1.jpg",
    gallery: [
      { src: "/images/products/ev-chargers-1.jpg", caption: "Level 2 charging at home, overnight" },
      { src: "/images/products/ev-chargers-2.jpg", caption: "Conduit run along the framing line" },
      { src: "/images/products/ev-chargers-3.jpg", caption: "Multi-bay charging for fleets" },
    ],
  },
  {
    slug: "battery-storage",
    label: "Battery Storage",
    icon: "battery",
    blurb: "Stackable storage from 10 kWh to 40 kWh.",
    image: "/images/products/battery-storage-1.jpg",
    gallery: [
      { src: "/images/products/battery-storage-1.jpg", caption: "Rack-mounted stack, sized to the load study" },
      { src: "/images/products/battery-storage-2.jpg", caption: "Backup sub-panel and transfer gear" },
      { src: "/images/products/battery-storage-3.jpg", caption: "Commercial-scale storage, same platform" },
    ],
  },
  {
    slug: "heat-pump",
    label: "Heat Pump",
    icon: "thermometer",
    blurb: "Space and hot-water units that run on solar.",
    image: "/images/products/heat-pump-1.jpg",
    gallery: [
      { src: "/images/products/heat-pump-1.jpg", caption: "Outdoor unit on an isolated pad" },
      { src: "/images/products/heat-pump-2.jpg", caption: "Indoor head, quiet at low fan" },
      { src: "/images/products/heat-pump-3.jpg", caption: "Schedule tuned to your solar hours" },
    ],
  },
  {
    slug: "air-conditioning",
    label: "Air Conditioner",
    icon: "aircon",
    blurb: "Wall splits, ducted and cassette cooling, sized by calculation.",
    image: "/images/services/air-conditioning.jpg",
    gallery: [
      { src: "/images/services/air-conditioning.jpg", caption: "Condensers set on an isolated pad" },
      { src: "/images/products/heat-pump-2.jpg", caption: "Indoor head, quiet at low fan" },
      { src: "/images/products/heat-pump-3.jpg", caption: "Commissioned and set to schedule" },
    ],
  },
  // {
  //   slug: "ceiling-vacuum",
  //   label: "Ceiling Vacuum & Insulation Removal",
  //   icon: "waves",
  //   blurb: "HEPA-filtered clear-outs of old ceiling insulation.",
  //   image: "/images/products/ceiling-vacuum-1.jpg",
  //   gallery: [
  //     { src: "/images/products/ceiling-vacuum-1.jpg", caption: "Extraction hose fed into the cavity" },
  //     { src: "/images/products/ceiling-vacuum-2.jpg", caption: "Old batts pulled back off the joists" },
  //     { src: "/images/products/ceiling-vacuum-3.jpg", caption: "Cavity prepped before the new fit" },
  //   ],
  // },
  // {
  //   slug: "ceiling-insulation",
  //   label: "Ceiling Insulation",
  //   icon: "layers",
  //   blurb: "High-R batts and blown-in fill, installed to spec.",
  //   image: "/images/products/ceiling-insulation-1.jpg",
  //   gallery: [
  //     { src: "/images/products/ceiling-insulation-1.jpg", caption: "R6.0 batts friction-fit, no gaps" },
  //     { src: "/images/products/ceiling-insulation-2.jpg", caption: "Vapour layer set before the fill" },
  //     { src: "/images/products/ceiling-insulation-3.jpg", caption: "Batts on site, R-value checked" },
  //   ],
  // },
];

export const products: Product[] = [
  // ---- Solar panels ----
  {
    id: "tongwei-475",
    name: "Tongwei 475W",
    model: "TW-MNH-48HW475W",
    brand: "Tongwei",
    category: "solar-panels",
    tagline: "N-type dual-glass panel with a black frame.",
    description:
      "The Tongwei TW-MNH-48HW475W is a 475W mono-facial panel built on N-type TNC half-cells. Toughened glass front and back protects the cells, and the black anodised frame keeps the array looking tidy on the roof.",
    priceCents: 10450,
    specs: [
      { label: "Output", value: "475 W" },
      { label: "Efficiency", value: "23.8%" },
      { label: "Temp. coefficient", value: "-0.28%/°C" },
      { label: "Cell type", value: "N-type TNC" },
    ],
    warranty: "15-year product · 30-year performance",
    datasheet: [
      { label: "Cell arrangement", value: "96 half-cells" },
      { label: "Open circuit voltage (Voc)", value: "36.70 V" },
      { label: "Max power voltage (Vmp)", value: "31.65 V" },
      { label: "Short circuit current (Isc)", value: "16.01 A" },
      { label: "Max power current (Imp)", value: "15.01 A" },
      { label: "Dimensions", value: "1762 × 1134 × 30 mm" },
      { label: "Weight", value: "21.9 kg" },
      { label: "Glass", value: "Dual glass (1.6 mm front / 1.6 mm back)" },
      { label: "Frame", value: "Black anodised aluminium" },
      { label: "Connector", value: "TW-PVCON-01 or Stäubli MC4-EVO2" },
      { label: "Max static load", value: "5400 Pa front / 2400 Pa rear" },
    ],
    bestFor: "Standard residential roofs on a budget",
    accent: "blue",
    icon: "sun",
    image: "/images/products/panels/tongwei-475w.webp",
    cutout: true,
    outOfStock: true,
    drawing: "/images/products/panels/tongwei-475w-drawing.webp",
    datasheetUrl:
      "/datasheets/tongwei-twmnh-48hw-440-475w.pdf",
  },
  {
    id: "jinko-510",
    name: "JINKO 510W JKM510N-51QL6-DV N-Type TOPCon Black Frame",
    brand: "Jinko",
    category: "solar-panels",
    tagline: "Tiger Neo III dual-glass panel with a black frame.",
    description:
      "The JinkoSolar JKM510N-51QL6-DV is a high-efficiency 510W solar panel from the Tiger Neo III series. This panel features advanced N-type TOPCon technology, optimising low-light response, heat tolerance and long-term performance stability. It features a robust dual-glass build paired with a black anodised aluminium frame.",
    priceCents: 12750,
    specs: [
      { label: "Output", value: "510 W" },
      { label: "Efficiency", value: "23.6%" },
      { label: "Temp. coefficient", value: "-0.26%/°C" },
      { label: "Cell type", value: "N-type TOPCon" },
    ],
    warranty: "25-year product · 30-year performance",
    datasheet: [
      { label: "Cell arrangement", value: "204 half-cells" },
      { label: "Open circuit voltage (Voc)", value: "38.94 V" },
      { label: "Max power voltage (Vmp)", value: "33.21 V" },
      { label: "Short circuit current (Isc)", value: "15.90 A" },
      { label: "Max power current (Imp)", value: "15.36 A" },
      { label: "Dimensions", value: "1906 × 1134 × 30 mm" },
      { label: "Weight", value: "23.0 kg" },
      { label: "Glass", value: "Dual glass (1.6 mm front / 1.6 mm back)" },
      { label: "Frame", value: "Black anodised aluminium" },
      { label: "Connector", value: "Genuine MC4-EVO2" },
    ],
    bestFor: "Roofs with room for a longer, higher-output panel",
    accent: "deep",
    icon: "sun",
    image: "/images/products/panels/jinko-510w.webp",
    cutout: true,
    outOfStock: true,
    drawing: "/images/products/panels/dimensions-1906.webp",
    datasheetUrl:
      "https://solarproof.com.au/datasheets/panel_datasheet_JKM480-515N-51QL6-DV-F2C1-OC.pdf",
  },
  {
    id: "aiko-485",
    name: "AIKO 485W Full Black",
    model: "AIKO-A485-MCE54Mb",
    brand: "AIKO",
    category: "solar-panels",
    tagline: "Full-black panel with N-type ABC back-contact cells.",
    description:
      "The AIKO 485W Full Black uses N-type ABC cells, which move the electrical contacts to the back so nothing shades the front. It is designed for partial-shading optimisation, micro-crack resistance and a clean all-black finish.",
    priceCents: 16005,
    specs: [
      { label: "Output", value: "485 W" },
      { label: "Efficiency", value: "24.3%" },
      { label: "Temp. coefficient", value: "-0.26%/°C" },
      { label: "Cell type", value: "N-type ABC" },
    ],
    warranty: "30-year product · 30-year performance",
    datasheet: [
      { label: "Cell arrangement", value: "108 half-cells" },
      { label: "Open circuit voltage (Voc)", value: "41.00 V" },
      { label: "Max power voltage (Vmp)", value: "34.60 V" },
      { label: "Short circuit current (Isc)", value: "14.84 A" },
      { label: "Max power current (Imp)", value: "14.02 A" },
      { label: "Dimensions", value: "1762 × 1134 × 30 mm" },
      { label: "Weight", value: "21.1 kg" },
      { label: "Glass", value: "3.2 mm tempered glass, black backsheet" },
      { label: "Frame", value: "Black anodised aluminium" },
      { label: "Connector", value: "MC4" },
      { label: "Max static load", value: "5400 Pa front / 2400 Pa rear" },
    ],
    bestFor: "Street-facing roofs where looks matter",
    accent: "slate",
    icon: "sun",
    image: "/images/products/panels/aiko-485w.webp",
    cutout: true,
    outOfStock: true,
    drawing: "/images/products/panels/dimensions-1762.webp",
    datasheetUrl:
      "/datasheets/aiko-mce54mb-480-495w.pdf",
  },
  {
    id: "aiko-490",
    name: "AIKO 490W",
    model: "AIKO-A490-MCE54Mb · IEC 61215-2021",
    brand: "AIKO",
    category: "solar-panels",
    tagline: "The most efficient panel in our range, in all black.",
    description:
      "The AIKO 490W Neostar 3S is an all-black panel for homes that want strong output, clean looks and long-term reliability. Its N-type ABC cells give higher efficiency and better shade performance than standard P-type panels.",
    priceCents: 16170,
    specs: [
      { label: "Output", value: "490 W" },
      { label: "Efficiency", value: "24.5%" },
      { label: "Temp. coefficient", value: "-0.26%/°C" },
      { label: "Cell type", value: "N-type ABC" },
    ],
    warranty: "30-year product · 30-year performance",
    datasheet: [
      { label: "Cell arrangement", value: "108 half-cells" },
      { label: "Open circuit voltage (Voc)", value: "41.10 V" },
      { label: "Max power voltage (Vmp)", value: "34.70 V" },
      { label: "Short circuit current (Isc)", value: "14.88 A" },
      { label: "Max power current (Imp)", value: "14.13 A" },
      { label: "Dimensions", value: "1762 × 1134 × 30 mm" },
      { label: "Weight", value: "21.1 kg" },
      { label: "Glass", value: "3.2 mm tempered glass, black backsheet" },
      { label: "Frame", value: "Black anodised aluminium" },
      { label: "Connector", value: "MC4" },
      { label: "Max static load", value: "5400 Pa front / 2400 Pa rear" },
    ],
    bestFor: "Small or complex roofs where every panel counts",
    accent: "deep",
    icon: "sun",
    image: "/images/products/panels/aiko-490w-black-clean.webp",
    cutout: true,
    outOfStock: true,
    drawing: "/images/products/panels/dimensions-1762.webp",
    datasheetUrl:
      "/datasheets/aiko-mce54mb-480-495w.pdf",
  },
  {
    id: "trina-475",
    name: "TRINA 475W TSM-475NEG9RH.28 (IEC 61215-2021)",
    brand: "Trina",
    category: "solar-panels",
    tagline: "Vertex S+ dual-glass panel, light enough for easy handling.",
    description:
      "The Trina TSM-475NEG9RH.28 is a 475W Vertex S+ panel using N-type i-TOPCon Ultra cells. The light dual-glass build is less prone to micro-cracks, and it is compatible with mainstream inverters and mounting systems. Trina offers product cover of up to 25 years.",
    priceCents: 11400,
    specs: [
      { label: "Output", value: "475 W" },
      { label: "Efficiency", value: "23.8%" },
      { label: "Temp. coefficient", value: "-0.29%/°C" },
      { label: "Cell type", value: "N-type i-TOPCon" },
    ],
    warranty: "15-year product · 30-year performance",
    datasheet: [
      { label: "Cell arrangement", value: "96 half-cells" },
      { label: "Open circuit voltage (Voc)", value: "37.00 V" },
      { label: "Max power voltage (Vmp)", value: "31.65 V" },
      { label: "Short circuit current (Isc)", value: "15.97 A" },
      { label: "Max power current (Imp)", value: "15.01 A" },
      { label: "Dimensions", value: "1762 × 1134 × 30 mm" },
      { label: "Weight", value: "21.0 kg" },
      { label: "Glass", value: "Dual glass (1.6 mm front / 1.6 mm back)" },
      { label: "Frame", value: "Black anodised aluminium" },
      { label: "Connector", value: "MC4-EVO2" },
      { label: "Max static load", value: "5400 Pa front / 4000 Pa rear" },
    ],
    bestFor: "Standard residential and small commercial rooftops",
    accent: "blue",
    icon: "sun",
    image: "/images/products/panels/trina-475w.webp",
    cutout: true,
    outOfStock: true,
    drawing: "/images/products/panels/dimensions-1762.webp",
    datasheetUrl:
      "https://www-cdn.trinasolar.com/wwwstorage/sites/3/NEG9RH.28.pdf",
  },
  {
    id: "jinko-475",
    name: "JINKO 475W Full Black",
    model: "JINKO JKM475N-48QL6-DB",
    brand: "Jinko",
    category: "solar-panels",
    tagline: "All-black Tiger Neo panel with dual glass.",
    description:
      "The Jinko JKM475N-48QL6-DB is an all-black mono-facial panel with dual glass. Its N-type TOPCon cells are tuned for heat tolerance and low-light output, and resist the early degradation that affects older cell types.",
    priceCents: 13063,
    specs: [
      { label: "Output", value: "475 W" },
      { label: "Efficiency", value: "23.8%" },
      { label: "Temp. coefficient", value: "-0.26%/°C" },
      { label: "Cell type", value: "N-type TOPCon" },
    ],
    warranty: "25-year product · 30-year performance",
    datasheet: [
      { label: "Cell arrangement", value: "192 half-cells" },
      { label: "Open circuit voltage (Voc)", value: "36.44 V" },
      { label: "Max power voltage (Vmp)", value: "31.13 V" },
      { label: "Short circuit current (Isc)", value: "15.85 A" },
      { label: "Max power current (Imp)", value: "15.26 A" },
      { label: "Dimensions", value: "1762 × 1134 × 30 mm" },
      { label: "Weight", value: "21.5 kg" },
      { label: "Glass", value: "Dual glass (1.6 mm front / 1.6 mm back)" },
      { label: "Frame", value: "Black anodised aluminium" },
      { label: "Connector", value: "Jinko or Stäubli MC4-EVO2A" },
      { label: "Max static load", value: "5400 Pa front / 2400 Pa rear" },
    ],
    bestFor: "Street-facing roofs that want dual-glass durability",
    accent: "slate",
    icon: "sun",
    image: "/images/products/panels/jinko-475w-full-black.webp",
    cutout: true,
    outOfStock: true,
    drawing: "/images/products/panels/dimensions-1762.webp",
    datasheetUrl:
      "/datasheets/jinko-48ql6-db-460-485w.pdf",
  },

  // ---- Inverters ----
  {
    id: "hx-7-6",
    name: "Helix Hybrid 7.6",
    brand: "Helix",
    category: "inverters",
    tagline: "Storage-ready hybrid inverter with integrated backup gateway.",
    specs: [
      { label: "AC output", value: "7.6 kW" },
      { label: "Efficiency", value: "97.8%" },
      { label: "MPPT trackers", value: "2" },
      { label: "Battery ready", value: "Yes" },
    ],
    warranty: "12-year standard, extendable to 20",
    datasheet: [
      { label: "Max DC input", value: "11,400 W" },
      { label: "Max output current", value: "32 A" },
      { label: "DC voltage range", value: "80 – 550 V" },
      { label: "Phases", value: "Single-phase" },
      { label: "Dimensions", value: "665 × 431 × 205 mm" },
      { label: "Weight", value: "23.5 kg" },
      { label: "Operating temp.", value: "-13°F to 140°F" },
      { label: "Enclosure", value: "NEMA 4X" },
      { label: "Cooling", value: "Natural convection" },
      { label: "Monitoring", value: "Built-in Wi-Fi + app" },
    ],
    bestFor: "Homes adding a battery now or within five years",
    priceRange: "$3,100 – $4,400 supplied and installed",
    badge: "Best value",
    accent: "blue",
    icon: "cpu",
    image: "/images/products/inverters-1.jpg",
  },
  {
    id: "mi-q8",
    name: "Meridian Q8 Microinverter",
    brand: "Meridian",
    category: "inverters",
    tagline: "Per-panel conversion for complex or shaded roofs.",
    specs: [
      { label: "AC output", value: "384 VA" },
      { label: "Efficiency", value: "97.5%" },
      { label: "Panel pairing", value: "Up to 540 W" },
      { label: "Rapid shutdown", value: "Built in" },
    ],
    warranty: "25-year limited",
    datasheet: [
      { label: "Max DC input", value: "540 W per module" },
      { label: "Max output current", value: "1.6 A" },
      { label: "DC voltage range", value: "22 – 60 V" },
      { label: "Phases", value: "Single-phase" },
      { label: "Dimensions", value: "212 × 175 × 30 mm" },
      { label: "Weight", value: "1.9 kg" },
      { label: "Operating temp.", value: "-40°F to 149°F" },
      { label: "Enclosure", value: "NEMA 6" },
      { label: "Cooling", value: "Natural convection" },
      { label: "Monitoring", value: "Per-panel, via gateway" },
    ],
    bestFor: "Shaded, dormered or multi-orientation roofs",
    priceRange: "$180 – $240 per module installed",
    accent: "deep",
    icon: "cpu",
    image: "/images/products/inverters-3.jpg",
  },
  {
    id: "hx-11-4",
    name: "Helix Commercial 11.4",
    brand: "Helix",
    category: "inverters",
    tagline: "Three-phase string inverter for light commercial arrays.",
    specs: [
      { label: "AC output", value: "11.4 kW" },
      { label: "Efficiency", value: "98.2%" },
      { label: "MPPT trackers", value: "3" },
      { label: "Phases", value: "Three-phase" },
    ],
    warranty: "10-year standard",
    datasheet: [
      { label: "Max DC input", value: "17,100 W" },
      { label: "Max output current", value: "16 A per phase" },
      { label: "DC voltage range", value: "200 – 1000 V" },
      { label: "Phases", value: "Three-phase" },
      { label: "Dimensions", value: "700 × 525 × 245 mm" },
      { label: "Weight", value: "31.0 kg" },
      { label: "Operating temp.", value: "-13°F to 140°F" },
      { label: "Enclosure", value: "NEMA 4X" },
      { label: "Cooling", value: "Active, variable-speed fan" },
      { label: "Monitoring", value: "Ethernet + app" },
    ],
    bestFor: "Large homes and light commercial on three-phase service",
    priceRange: "$3,600 – $5,200 supplied and installed",
    accent: "slate",
    icon: "cpu",
    image: "/images/products/inverters-2.jpg",
  },

  // ---- Batteries ----
  {
    id: "vault-13",
    name: "Eagle Vault 13.5",
    brand: "Eagle",
    category: "battery-storage",
    tagline: "Whole-home backup in a single wall-mounted unit.",
    specs: [
      { label: "Usable capacity", value: "13.5 kWh" },
      { label: "Continuous output", value: "7.6 kW" },
      { label: "Transfer time", value: "< 20 ms" },
      { label: "Chemistry", value: "LFP" },
    ],
    warranty: "10-year, 70% capacity retained",
    datasheet: [
      { label: "Peak output", value: "11 kW / 10 s" },
      { label: "Round-trip efficiency", value: "90%" },
      { label: "Coupling", value: "AC or DC" },
      { label: "Cycles", value: "6,000 to 70%" },
      { label: "Dimensions", value: "1150 × 755 × 155 mm" },
      { label: "Weight", value: "114 kg" },
      { label: "Operating temp.", value: "-4°F to 122°F" },
      { label: "Enclosure", value: "NEMA 3R, indoor or outdoor" },
      { label: "Stackable", value: "Up to 3 units" },
    ],
    bestFor: "Whole-home backup in a single wall-mounted unit",
    priceRange: "$13,200 – $16,800 supplied and installed",
    badge: "Best seller",
    accent: "blue",
    icon: "battery",
    image: "/images/products/battery-storage-1.jpg",
  },
  {
    id: "vault-stack",
    name: "Eagle Vault Stack 40",
    brand: "Eagle",
    category: "battery-storage",
    tagline: "Modular stack that grows from 10 kWh to 40 kWh.",
    specs: [
      { label: "Usable capacity", value: "10–40 kWh" },
      { label: "Continuous output", value: "12 kW" },
      { label: "Modules", value: "2–8" },
      { label: "Chemistry", value: "LFP" },
    ],
    warranty: "12-year, 70% capacity retained",
    datasheet: [
      { label: "Peak output", value: "18 kW / 10 s" },
      { label: "Round-trip efficiency", value: "91%" },
      { label: "Coupling", value: "DC-coupled" },
      { label: "Cycles", value: "8,000 to 70%" },
      { label: "Dimensions", value: "Rack, 600 × 700 × 1800 mm max" },
      { label: "Weight", value: "68 kg per module" },
      { label: "Operating temp.", value: "-4°F to 122°F" },
      { label: "Enclosure", value: "NEMA 3R floor-standing rack" },
      { label: "Stackable", value: "2 – 8 modules" },
    ],
    bestFor: "Homes that want to start small and add capacity later",
    priceRange: "$11,400 – $34,000 depending on module count",
    badge: "New",
    accent: "deep",
    icon: "battery",
    image: "/images/products/battery-storage-2.jpg",
  },
  {
    id: "aegis-16",
    name: "Aegis Reserve 16",
    brand: "Aegis",
    category: "battery-storage",
    tagline: "High-output storage for homes with large HVAC loads.",
    specs: [
      { label: "Usable capacity", value: "16 kWh" },
      { label: "Continuous output", value: "11.5 kW" },
      { label: "Surge", value: "22 kW / 10 s" },
      { label: "Chemistry", value: "LFP" },
    ],
    warranty: "10-year limited",
    datasheet: [
      { label: "Peak output", value: "22 kW / 10 s" },
      { label: "Round-trip efficiency", value: "89%" },
      { label: "Coupling", value: "AC-coupled" },
      { label: "Cycles", value: "6,000 to 70%" },
      { label: "Dimensions", value: "1240 × 810 × 200 mm" },
      { label: "Weight", value: "142 kg" },
      { label: "Operating temp.", value: "-4°F to 131°F" },
      { label: "Enclosure", value: "NEMA 4, outdoor rated" },
      { label: "Stackable", value: "Up to 4 units" },
    ],
    bestFor: "Homes running two AC compressors through an outage",
    priceRange: "$16,500 – $20,900 supplied and installed",
    accent: "slate",
    icon: "battery",
    image: "/images/products/battery-storage-3.jpg",
  },

  // ---- EV chargers ----
  {
    id: "amp-48",
    name: "AmpLine 48A Hardwired",
    brand: "AmpLine",
    category: "ev-chargers",
    tagline: "Fastest Level 2 charging for any modern EV.",
    specs: [
      { label: "Output", value: "11.5 kW / 48 A" },
      { label: "Range added", value: "~44 mi per hour" },
      { label: "Cable", value: "25 ft, cold-weather" },
      { label: "Rating", value: "NEMA 4 outdoor" },
    ],
    warranty: "5-year manufacturer",
    datasheet: [
      { label: "Circuit required", value: "60 A dedicated" },
      { label: "Connector", value: "J1772 + Tesla adapter" },
      { label: "Dimensions", value: "437 × 260 × 130 mm" },
      { label: "Weight", value: "7.4 kg" },
      { label: "Operating temp.", value: "-22°F to 122°F" },
      { label: "Enclosure", value: "NEMA 4 / IP66" },
      { label: "Connectivity", value: "Wi-Fi + Ethernet" },
      { label: "Load management", value: "Dynamic, whole-home" },
      { label: "Certification", value: "UL 2594, Energy Star" },
    ],
    bestFor: "Households charging a long-range EV overnight",
    priceRange: "$1,450 – $2,100 supplied and installed",
    badge: "Best seller",
    accent: "blue",
    icon: "ev",
    image: "/images/products/ev-chargers-1.jpg",
  },
  {
    id: "amp-flex",
    name: "AmpLine Flex 40A",
    brand: "AmpLine",
    category: "ev-chargers",
    tagline: "Plug-in charger you can take with you when you move.",
    specs: [
      { label: "Output", value: "9.6 kW / 40 A" },
      { label: "Range added", value: "~36 mi per hour" },
      { label: "Connection", value: "NEMA 14-50" },
      { label: "Load sharing", value: "Up to 4 units" },
    ],
    warranty: "3-year manufacturer",
    datasheet: [
      { label: "Circuit required", value: "50 A dedicated" },
      { label: "Connector", value: "J1772 + Tesla adapter" },
      { label: "Dimensions", value: "390 × 220 × 120 mm" },
      { label: "Weight", value: "5.8 kg" },
      { label: "Operating temp.", value: "-22°F to 122°F" },
      { label: "Enclosure", value: "NEMA 3R / IP54" },
      { label: "Connectivity", value: "Wi-Fi" },
      { label: "Load management", value: "Circuit sharing only" },
      { label: "Certification", value: "UL 2594, Energy Star" },
    ],
    bestFor: "Renters, and anyone who may move house",
    priceRange: "$950 – $1,500 supplied and installed",
    badge: "Best value",
    accent: "slate",
    icon: "ev",
    image: "/images/products/ev-chargers-2.jpg",
  },
  {
    id: "amp-fleet",
    name: "AmpLine Fleet Duo",
    brand: "AmpLine",
    category: "ev-chargers",
    tagline: "Dual-port commercial pedestal with usage metering.",
    specs: [
      { label: "Output", value: "2 × 48 A" },
      { label: "Access control", value: "RFID + app" },
      { label: "Metering", value: "Revenue grade" },
      { label: "Mounting", value: "Pedestal or wall" },
    ],
    warranty: "5-year commercial",
    datasheet: [
      { label: "Circuit required", value: "2 × 60 A, or shared 80 A" },
      { label: "Connector", value: "2 × J1772" },
      { label: "Dimensions", value: "1520 × 330 × 220 mm" },
      { label: "Weight", value: "38 kg" },
      { label: "Operating temp.", value: "-31°F to 122°F" },
      { label: "Enclosure", value: "NEMA 4 / IP66" },
      { label: "Connectivity", value: "Cellular + Ethernet" },
      { label: "Load management", value: "Site-wide, up to 16 ports" },
      { label: "Certification", value: "UL 2594, OCPP 1.6J" },
    ],
    bestFor: "Workplaces, strata and fleet depots that need billing",
    priceRange: "$6,800 – $11,500 per pedestal installed",
    accent: "deep",
    icon: "ev",
    image: "/images/products/ev-chargers-3.jpg",
  },

  // ---- Heat pumps ----
  {
    id: "aur-20",
    name: "Aurora 20 SEER2 Ducted",
    brand: "Aurora",
    category: "heat-pump",
    tagline: "Variable-speed ducted system that runs beautifully on solar.",
    specs: [
      { label: "Efficiency", value: "20 SEER2" },
      { label: "Capacity", value: "2–5 tons" },
      { label: "Compressor", value: "Inverter-driven" },
      { label: "Sound", value: "55 dB" },
    ],
    warranty: "10-year parts, 12-year compressor",
    datasheet: [
      { label: "HSPF2", value: "9.5" },
      { label: "Heating to", value: "5°F" },
      { label: "Refrigerant", value: "R-454B, low GWP" },
      { label: "Stages", value: "Fully variable" },
      { label: "Outdoor unit", value: "889 × 889 × 1016 mm" },
      { label: "Air handler", value: "Ducted, matched coil" },
      { label: "Filtration", value: "MERV 13 capable" },
      { label: "Control", value: "Smart thermostat + app" },
      { label: "Certification", value: "AHRI matched, Energy Star" },
    ],
    bestFor: "Whole-home heating and cooling on existing ductwork",
    priceRange: "$12,400 – $19,800 supplied and installed",
    accent: "blue",
    icon: "thermometer",
    image: "/images/products/heat-pump-1.jpg",
  },
  {
    id: "aur-mini",
    name: "Aurora Multi-Zone Mini Split",
    brand: "Aurora",
    category: "heat-pump",
    tagline: "Room-by-room comfort for additions, garages and offices.",
    specs: [
      { label: "Efficiency", value: "23 SEER2" },
      { label: "Zones", value: "Up to 5" },
      { label: "Heating to", value: "-4°F" },
      { label: "Sound", value: "19 dB indoor" },
    ],
    warranty: "10-year parts",
    datasheet: [
      { label: "HSPF2", value: "10.2" },
      { label: "Heating to", value: "-4°F" },
      { label: "Refrigerant", value: "R-454B, low GWP" },
      { label: "Stages", value: "Fully variable" },
      { label: "Outdoor unit", value: "952 × 415 × 1333 mm" },
      { label: "Air handler", value: "Wall, floor or cassette heads" },
      { label: "Filtration", value: "Washable, per head" },
      { label: "Control", value: "Per-zone remote + app" },
      { label: "Certification", value: "AHRI matched, Energy Star" },
    ],
    bestFor: "Additions, garages, offices and rooms ductwork never reached",
    priceRange: "$4,600 – $14,500 depending on zone count",
    badge: "New",
    accent: "slate",
    icon: "snowflake",
    image: "/images/products/heat-pump-2.jpg",
  },
  {
    id: "aur-hpwh",
    name: "Aurora Heat Pump Water Heater",
    brand: "Aurora",
    category: "heat-pump",
    tagline: "Cuts water-heating energy by up to 70% versus resistance.",
    specs: [
      { label: "Capacity", value: "65 gal" },
      { label: "UEF", value: "4.05" },
      { label: "Modes", value: "5 incl. vacation" },
      { label: "Control", value: "App + schedule" },
    ],
    warranty: "10-year tank",
    datasheet: [
      { label: "First-hour rating", value: "89 gal" },
      { label: "Recovery", value: "26 gal/hr, hybrid mode" },
      { label: "Refrigerant", value: "R-134a" },
      { label: "Backup element", value: "4.5 kW resistance" },
      { label: "Dimensions", value: "1880 × 600 mm diameter" },
      { label: "Weight", value: "150 kg dry" },
      { label: "Ambient range", value: "37°F to 145°F" },
      { label: "Sound", value: "49 dB" },
      { label: "Certification", value: "Energy Star, UEF 4.05" },
    ],
    bestFor: "Replacing an electric resistance water heater",
    priceRange: "$3,400 – $5,200 supplied and installed",
    accent: "deep",
    icon: "flame",
    image: "/images/products/heat-pump-3.jpg",
  },

  // ---- Air conditioning ----
  {
    id: "ac-split-9",
    name: "Aurora 9k Wall Split",
    brand: "Aurora",
    category: "air-conditioning",
    tagline: "Single-room cooling that is genuinely silent at low fan.",
    specs: [
      { label: "Capacity", value: "9,000 BTU" },
      { label: "Efficiency", value: "22 SEER2" },
      { label: "Sound", value: "19 dB indoor" },
      { label: "Compressor", value: "Inverter-driven" },
    ],
    warranty: "10-year parts, 12-year compressor",
    datasheet: [
      { label: "Coverage", value: "150 – 350 sq ft" },
      { label: "Reverse cycle", value: "Yes, heating to -4°F" },
      { label: "Refrigerant", value: "R-454B, low GWP" },
      { label: "Indoor unit", value: "800 × 293 × 189 mm" },
      { label: "Outdoor unit", value: "780 × 290 × 597 mm" },
      { label: "Filtration", value: "Washable, plus optional carbon" },
      { label: "Control", value: "Remote, app and schedule" },
      { label: "Circuit", value: "20 A dedicated" },
      { label: "Certification", value: "AHRI matched, Energy Star" },
    ],
    bestFor: "Bedrooms, offices and rooms the ducts never reached",
    priceRange: "$2,900 – $4,200 supplied and installed",
    badge: "Best value",
    accent: "blue",
    icon: "aircon",
    image: "/images/products/heat-pump-2.jpg",
  },
  {
    id: "ac-ducted-4",
    name: "Aurora Ducted Refrigerated 4-Ton",
    brand: "Aurora",
    category: "air-conditioning",
    tagline: "Whole-home cooling on existing ductwork, zoned room by room.",
    specs: [
      { label: "Capacity", value: "4 tons" },
      { label: "Efficiency", value: "19 SEER2" },
      { label: "Zones", value: "Up to 8" },
      { label: "Compressor", value: "Fully variable" },
    ],
    warranty: "10-year parts, 12-year compressor",
    datasheet: [
      { label: "Coverage", value: "1,800 – 2,600 sq ft" },
      { label: "Reverse cycle", value: "Yes, heating to 5°F" },
      { label: "Refrigerant", value: "R-454B, low GWP" },
      { label: "Indoor unit", value: "Ducted air handler, matched coil" },
      { label: "Outdoor unit", value: "889 × 889 × 1016 mm" },
      { label: "Filtration", value: "MERV 13 capable" },
      { label: "Control", value: "Zoned smart thermostat" },
      { label: "Circuit", value: "40 A dedicated" },
      { label: "Certification", value: "AHRI matched, Energy Star" },
    ],
    bestFor: "Whole-home cooling where ductwork is in good condition",
    priceRange: "$13,800 – $18,600 supplied and installed",
    badge: "Best seller",
    accent: "deep",
    icon: "snowflake",
    image: "/images/services/air-conditioning.jpg",
  },
  {
    id: "ac-cassette",
    name: "Aurora 4-Way Ceiling Cassette",
    brand: "Aurora",
    category: "air-conditioning",
    tagline: "Even four-way throw for open-plan rooms and small offices.",
    specs: [
      { label: "Capacity", value: "18,000 BTU" },
      { label: "Efficiency", value: "20 SEER2" },
      { label: "Throw", value: "4-way, 360°" },
      { label: "Mounting", value: "Recessed ceiling" },
    ],
    warranty: "10-year parts, 5-year commercial",
    datasheet: [
      { label: "Coverage", value: "500 – 800 sq ft" },
      { label: "Reverse cycle", value: "Yes, heating to -4°F" },
      { label: "Refrigerant", value: "R-454B, low GWP" },
      { label: "Indoor unit", value: "840 × 840 × 245 mm recessed" },
      { label: "Outdoor unit", value: "900 × 340 × 700 mm" },
      { label: "Filtration", value: "Washable, long-life" },
      { label: "Control", value: "Wall controller plus app" },
      { label: "Circuit", value: "30 A dedicated" },
      { label: "Certification", value: "AHRI matched, Energy Star" },
    ],
    bestFor: "Open-plan living, shops and small offices with a ceiling void",
    priceRange: "$5,400 – $7,900 supplied and installed",
    accent: "slate",
    icon: "fan",
    image: "/images/products/heat-pump-3.jpg",
  },

  // ---- Ceiling vacuum & insulation removal ----
  {
    id: "cv-full",
    name: "CavityVac Full Clear-Out",
    brand: "CavityVac",
    category: "ceiling-vacuum",
    tagline: "Whole roof space stripped back to bare joists and sanitised.",
    specs: [
      { label: "Coverage", value: "Whole ceiling" },
      { label: "Filtration", value: "HEPA H13" },
      { label: "Hose reach", value: "Up to 130 ft" },
      { label: "Typical time", value: "4–6 hours" },
    ],
    warranty: "Debris-free guarantee, re-inspected",
    datasheet: [
      { label: "Extraction rate", value: "Up to 1,500 cfm" },
      { label: "Containment", value: "Negative pressure, sealed hatch" },
      { label: "Waste handling", value: "Bagged and removed same day" },
      { label: "Crew", value: "2 technicians" },
      { label: "Access needed", value: "Manhole plus a parking bay" },
      { label: "Disruption", value: "One room at a time, no unroofing" },
      { label: "Post-clean", value: "Photographed and re-inspected" },
      { label: "Suits", value: "Ceilings up to 3,000 sq ft" },
    ],
    bestFor: "Whole-house strip-outs before new insulation goes in",
    priceRange: "$1,850 – $3,400 for a typical home",
    badge: "Best seller",
    accent: "slate",
    icon: "waves",
    image: "/images/products/ceiling-vacuum-1.jpg",
  },
  {
    id: "cv-targeted",
    name: "CavityVac Targeted Removal",
    brand: "CavityVac",
    category: "ceiling-vacuum",
    tagline: "Single-room extraction for water, rodent or smoke damage.",
    specs: [
      { label: "Coverage", value: "Per room / zone" },
      { label: "Filtration", value: "HEPA H13" },
      { label: "Containment", value: "Negative pressure" },
      { label: "Typical time", value: "1–2 hours" },
    ],
    warranty: "Fixed price, no per-bag charges",
    datasheet: [
      { label: "Extraction rate", value: "Up to 1,500 cfm" },
      { label: "Containment", value: "Negative pressure, zone sealed" },
      { label: "Waste handling", value: "Bagged and removed same day" },
      { label: "Crew", value: "2 technicians" },
      { label: "Access needed", value: "Manhole near the affected zone" },
      { label: "Disruption", value: "Single room isolated" },
      { label: "Post-clean", value: "Photographed and re-inspected" },
      { label: "Suits", value: "Water, rodent or smoke damage" },
    ],
    bestFor: "One damaged room rather than the whole ceiling",
    priceRange: "$650 – $1,200 per zone",
    accent: "deep",
    icon: "fan",
    image: "/images/products/ceiling-vacuum-2.jpg",
  },
  {
    id: "cv-sanitise",
    name: "CavityVac Sanitise & Seal",
    brand: "CavityVac",
    category: "ceiling-vacuum",
    tagline: "Post-removal treatment before new insulation goes back in.",
    specs: [
      { label: "Treatment", value: "Antimicrobial fog" },
      { label: "Rodent proofing", value: "Entry points sealed" },
      { label: "Dust", value: "Fully extracted" },
      { label: "Typical time", value: "1–2 hours" },
    ],
    warranty: "12-month rodent re-entry cover",
    datasheet: [
      { label: "Extraction rate", value: "n/a — follows removal" },
      { label: "Containment", value: "Sealed while fogging" },
      { label: "Waste handling", value: "Nesting debris removed first" },
      { label: "Crew", value: "1 technician" },
      { label: "Access needed", value: "Manhole plus exterior eaves" },
      { label: "Disruption", value: "Vacate the roof space 2 hours" },
      { label: "Post-clean", value: "Entry points photographed" },
      { label: "Suits", value: "After any rodent or mould removal" },
    ],
    bestFor: "Treating and sealing a cavity before it is refilled",
    priceRange: "$480 – $950 as an add-on",
    accent: "blue",
    icon: "sparkles",
    image: "/images/products/ceiling-vacuum-3.jpg",
  },

  // ---- Ceiling insulation ----
  {
    id: "tl-r6",
    name: "ThermaLoft R6.0 Glasswool Batts",
    brand: "ThermaLoft",
    category: "ceiling-insulation",
    tagline: "The workhorse ceiling batt — friction-fit, no gaps, no sag.",
    specs: [
      { label: "R-value", value: "R6.0" },
      { label: "Material", value: "Glasswool" },
      { label: "Fire rating", value: "Non-combustible" },
      { label: "Coverage", value: "Cut to joist spacing" },
    ],
    warranty: "50-year material warranty",
    datasheet: [
      { label: "Thickness", value: "195 mm" },
      { label: "Density", value: "11.5 kg/m³" },
      { label: "Fire rating", value: "Non-combustible, ASTM E84 Class A" },
      { label: "Moisture", value: "Non-absorbent, does not support mould" },
      { label: "Settling", value: "None — friction-fit" },
      { label: "Handling", value: "Gloves and mask required" },
      { label: "Recycled content", value: "Up to 65%" },
      { label: "Install method", value: "Cut and friction-fit between joists" },
    ],
    bestFor: "Standard joist spacing with room to work",
    priceRange: "$2.40 – $3.60 per sq ft installed",
    badge: "Best value",
    accent: "blue",
    icon: "layers",
    image: "/images/products/ceiling-insulation-1.jpg",
  },
  {
    id: "tl-blown",
    name: "ThermaLoft Blown-In Cellulose",
    brand: "ThermaLoft",
    category: "ceiling-insulation",
    tagline: "Flows into awkward cavities that batts simply cannot reach.",
    specs: [
      { label: "R-value", value: "R5.0–R7.0" },
      { label: "Material", value: "Treated cellulose" },
      { label: "Best for", value: "Low-clearance roofs" },
      { label: "Settling", value: "Density-compensated" },
    ],
    warranty: "25-year settled-depth guarantee",
    datasheet: [
      { label: "Thickness", value: "230 – 320 mm settled" },
      { label: "Density", value: "26 kg/m³ blown" },
      { label: "Fire rating", value: "Borate treated, ASTM E84 Class A" },
      { label: "Moisture", value: "Absorbs and releases — needs venting" },
      { label: "Settling", value: "Density-compensated at install" },
      { label: "Handling", value: "Machine blown, no manual handling" },
      { label: "Recycled content", value: "Up to 85%" },
      { label: "Install method", value: "Blown through a hose from outside" },
    ],
    bestFor: "Low-clearance roofs and irregular cavities",
    priceRange: "$2.10 – $3.40 per sq ft installed",
    badge: "New",
    accent: "deep",
    icon: "brickwall",
    image: "/images/products/ceiling-insulation-2.jpg",
  },
  {
    id: "tl-poly",
    name: "ThermaLoft R7.0 Polyester",
    brand: "ThermaLoft",
    category: "ceiling-insulation",
    tagline: "Itch-free polyester for homes with allergy or asthma concerns.",
    specs: [
      { label: "R-value", value: "R7.0" },
      { label: "Material", value: "Recycled polyester" },
      { label: "Handling", value: "No itch, no fibres" },
      { label: "Acoustic", value: "Improved sound damping" },
    ],
    warranty: "Lifetime material warranty",
    datasheet: [
      { label: "Thickness", value: "215 mm" },
      { label: "Density", value: "13 kg/m³" },
      { label: "Fire rating", value: "ASTM E84 Class A" },
      { label: "Moisture", value: "Non-absorbent, does not support mould" },
      { label: "Settling", value: "None — friction-fit" },
      { label: "Handling", value: "No gloves or mask needed" },
      { label: "Recycled content", value: "Up to 80% post-consumer PET" },
      { label: "Install method", value: "Cut and friction-fit between joists" },
    ],
    bestFor: "Households with allergy, asthma or handling concerns",
    priceRange: "$3.20 – $4.80 per sq ft installed",
    badge: "Premium",
    accent: "slate",
    icon: "layers",
    image: "/images/products/ceiling-insulation-3.jpg",
  },
];

export function getProductsByCategory(category?: string | null) {
  if (!category || category === "all") return products;
  return products.filter((product) => product.category === category);
}

/**
 * Async accessor so the catalogue can be swapped for a CMS or PIM call without
 * touching any consumer. The products route streams this behind a Suspense
 * boundary, which is what makes the skeleton grid meaningful.
 */
export async function getProductCatalogue(): Promise<Product[]> {
  return products;
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

/** Siblings in the same category, for the "related" rail on a detail page. */
export function getRelatedProducts(product: Product, limit = 3) {
  return products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, limit);
}

/** Panel prices are kept in the data but hidden. Set to `true` to show them. */
const SHOW_PRODUCT_PRICES: boolean = false;

/** Supply-only price before and after 10% GST, or null while prices are hidden. */
export function getProductPrice(product: Product) {
  if (!SHOW_PRODUCT_PRICES || product.priceCents === undefined) return null;
  const format = (cents: number) => `$${(cents / 100).toFixed(2)}`;
  return {
    exGst: format(product.priceCents),
    incGst: format(Math.round((product.priceCents * 11) / 10)),
  };
}

/** Contact form, pre-filled with a back-in-stock request for this product. */
export function getNotifyHref(product: Product) {
  return `/contact?product=${product.id}&topic=notify#quote`;
}
