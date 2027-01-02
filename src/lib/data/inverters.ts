import type { Product, ProductBrand } from "./products";

export const inverterBrands: ProductBrand[] = [
  {
    slug: "sungrow",
    name: "Sungrow",
    intro:
      "Solar and battery-ready hybrid inverters from 5 kW to 50 kW, for homes and businesses on single or three-phase power.",
    logo: { src: "/images/brands/sungrow.webp", width: 640, height: 74 },
  },
  {
    slug: "goodwe",
    name: "GoodWe",
    intro:
      "Battery-ready hybrid inverters from 5 kW to 29.9 kW, in single-phase and three-phase models.",
    logo: { src: "/images/brands/goodwe.webp", width: 640, height: 95 },
  },
  {
    slug: "sigenergy",
    name: "Sigenergy",
    intro:
      "SigenStor energy controllers from 5 kW to 30 kW, built to sit on top of a stack of Sigenergy batteries.",
    logo: { src: "/images/brands/sigenergy.webp", width: 398, height: 160 },
  },
  {
    slug: "foxess",
    name: "FoxESS",
    intro:
      "Hybrid inverters from 5 kW to 15 kW that run your solar and a high-voltage battery from one box.",
    logo: { src: "/images/brands/foxess.webp", width: 313, height: 160 },
  },
];

/** What every model in a series shares. Figures are from the datasheets. */
type Series = {
  brand: string;
  phase: "single-phase" | "three-phase";
  /** Battery voltage range. Leave out for a solar-only string inverter. */
  battery?: string;
  tagline: string;
  /** Second half of the description, after the sentence naming the model. */
  about: string;
  dimensions: string;
  rating: string;
  datasheet?: string;
  warranty?: string;
  accent: Product["accent"];
};

type Model = {
  id: string;
  model: string;
  /** Size the model is sold as, in kW. */
  kw: string;
  /** Rated output, where the datasheet differs from the size in the name. */
  rated?: string;
  trackers: number;
  efficiency: string;
  maxSolar?: string;
  weight: string;
  priceCents: number;
  /** File names in /images/products/inverter-cutouts. The first is the card photo. */
  images: string[];
  warranty?: string;
};

const IMAGE_DIR = "/images/products/inverter-cutouts";

function range(series: Series, models: Model[]): Product[] {
  const type = series.battery ? "hybrid inverter" : "solar inverter";

  return models.map((item) => {
    const name = `${series.brand} ${item.model}`;
    const [image, ...gallery] = item.images.map(
      (file) => `${IMAGE_DIR}/${file}.webp`,
    );

    return {
      id: item.id,
      name,
      model: `${item.kw} kW ${series.phase} ${type}`,
      brand: series.brand,
      category: "inverters",
      tagline: series.tagline,
      description: `The ${name} is a ${item.kw} kW ${series.phase} ${type}. ${series.about}`,
      priceCents: item.priceCents,
      specs: [
        { label: "AC output", value: `${item.rated ?? item.kw} kW` },
        { label: "Efficiency", value: item.efficiency },
        { label: "MPPT trackers", value: String(item.trackers) },
        {
          label: "Phases",
          value: series.phase === "single-phase" ? "Single-phase" : "Three-phase",
        },
      ],
      warranty:
        item.warranty ??
        series.warranty ??
        "Manufacturer warranty, confirmed with your quote",
      datasheet: [
        ...(item.maxSolar
          ? [{ label: "Max solar input", value: item.maxSolar }]
          : []),
        {
          label: "Battery ready",
          value: series.battery
            ? `Yes, ${series.battery} batteries`
            : "No, solar only",
        },
        { label: "Dimensions", value: series.dimensions },
        { label: "Weight", value: item.weight },
        { label: "Weather rating", value: series.rating },
      ],
      accent: series.accent,
      icon: "cpu",
      image,
      gallery,
      cutout: true,
      outOfStock: true,
      datasheetUrl: series.datasheet && `/datasheets/${series.datasheet}.pdf`,
    };
  });
}

const sungrowRt: Series = {
  brand: "Sungrow",
  phase: "three-phase",
  tagline: "Compact string inverter for three-phase homes and small businesses.",
  about:
    "It turns the power from your panels into power your home can use, and two separate trackers let panels on two sides of the roof work independently. The compact case is sealed for outdoor mounting.",
  dimensions: "370 × 480 × 195 mm",
  rating: "IP65, suits outdoor mounting",
  accent: "blue",
};

const sungrowRs: Series = {
  brand: "Sungrow",
  phase: "single-phase",
  tagline: "Light, compact string inverter for single-phase homes.",
  about:
    "It starts early and keeps working in low light thanks to a low start-up voltage and a wide tracker range. Separate trackers let panels on different sides of the roof work independently, and the case is sealed for outdoor mounting.",
  dimensions: "490 × 340 × 170 mm",
  rating: "IP65, suits outdoor mounting",
  accent: "blue",
};

const sungrowCx: Series = {
  brand: "Sungrow",
  phase: "three-phase",
  tagline: "Commercial string inverter for larger three-phase roofs.",
  about:
    "It is made for sheds, warehouses and other commercial roofs. Each tracker takes two strings of panels, fans keep it cool under load, and the case is sealed against dust and heavy water jets with C5 corrosion protection.",
  dimensions: "645 × 575 × 245 mm",
  rating: "IP66, suits outdoor mounting",
  accent: "slate",
};

const sungrowShRs: Series = {
  brand: "Sungrow",
  phase: "single-phase",
  battery: "80–460 V",
  tagline: "Battery-ready hybrid with backup for single-phase homes.",
  about:
    "It runs your solar and a home battery from one box, so you can add storage now or later. With a battery fitted it can switch to backup mode and keep your home powered in an outage.",
  dimensions: "605 × 435 × 181 mm",
  rating: "IP65, suits outdoor mounting",
  datasheet: "sungrow-sh8-10rs",
  accent: "deep",
};

const sungrowShT: Series = {
  brand: "Sungrow",
  phase: "three-phase",
  battery: "100–700 V",
  tagline: "Battery-ready hybrid with backup for three-phase properties.",
  about:
    "It runs your solar and a battery from one box, so you can add storage now or later. With a battery fitted it switches to backup in under 10 milliseconds when the grid goes down.",
  dimensions: "620 × 480 × 245 mm",
  rating: "IP65, suits outdoor mounting",
  datasheet: "sungrow-sh15-25t",
  accent: "deep",
};

const goodweEhb: Series = {
  brand: "GoodWe",
  phase: "single-phase",
  battery: "80–495 V",
  tagline: "Plug-and-play hybrid for single-phase homes with solar and storage.",
  about:
    "It runs your solar and a home battery from one slim wall-mounted unit, and the plug-and-play design keeps installation quick. Separate trackers let panels on different sides of the roof work independently.",
  dimensions: "415 × 791 × 180 mm",
  rating: "IP65, suits outdoor mounting",
  datasheet: "goodwe-ehb-5-10kw",
  accent: "blue",
};

const goodweEtG2: Series = {
  brand: "GoodWe",
  phase: "three-phase",
  battery: "150–720 V",
  tagline: "Second-generation ET hybrid, compact enough for most home walls.",
  about:
    "It runs your solar and a battery from one compact unit. Three trackers suit roofs that face several ways, and with a battery fitted it switches to backup in under 10 milliseconds.",
  dimensions: "496 × 460 × 221 mm",
  rating: "IP66, suits outdoor mounting",
  datasheet: "goodwe-et-g2-6-15kw",
  accent: "blue",
};

const goodweEt: Series = {
  brand: "GoodWe",
  phase: "three-phase",
  battery: "200–800 V",
  tagline: "High-output hybrid for large homes and small businesses.",
  about:
    "It is sized for large solar roofs and stores the spare power in a high-voltage battery. Each tracker takes two strings of panels at up to 30 A, so it pairs well with modern high-current panels.",
  dimensions: "520 × 660 × 220 mm",
  rating: "IP66, suits outdoor mounting",
  datasheet: "goodwe-et-15-30kw",
  accent: "slate",
};

const goodweEha: Series = {
  brand: "GoodWe",
  phase: "single-phase",
  battery: "350–550 V",
  tagline: "ESA all-in-one power module for single-phase homes.",
  about:
    "It is the power module of GoodWe's ESA all-in-one system: it sits on top of matching battery modules to form one tidy tower. Four trackers let panels on several sides of the roof work independently. Batteries are sold separately.",
  dimensions: "800 × 300 × 270 mm",
  rating: "IP66, suits outdoor mounting",
  datasheet: "goodwe-esa-3-10kw",
  accent: "deep",
};

const goodweEta: Series = {
  ...goodweEha,
  phase: "three-phase",
  battery: "700–950 V",
  tagline: "ESA all-in-one power module for three-phase properties.",
  about:
    "It is the power module of GoodWe's ESA all-in-one system: it sits on top of matching battery modules to form one tidy tower. Four trackers let panels on several sides of the roof work independently, and backup switches over in under 4 milliseconds. Batteries are sold separately.",
  dimensions: "800 × 340 × 270 mm",
  datasheet: "goodwe-esa-5-30kw",
};

const sigenSp: Series = {
  brand: "Sigenergy",
  phase: "single-phase",
  battery: "300–600 V",
  tagline: "SigenStor energy controller for single-phase homes.",
  about:
    "It is the controller at the top of a SigenStor system and works with one to six Sigenergy battery modules stacked below it. It accepts up to twice its rated output in solar panels. Batteries are sold separately.",
  dimensions: "700 × 300 × 260 mm",
  rating: "IP66, suits outdoor mounting",
  datasheet: "sigenergy-sigenstor-ec",
  accent: "blue",
};

const sigenTp: Series = {
  ...sigenSp,
  phase: "three-phase",
  battery: "600–900 V",
  tagline: "SigenStor energy controller for three-phase properties.",
  about:
    "It is the controller at the top of a SigenStor system and works with one to six Sigenergy battery modules stacked below it. It can share its output unevenly across the three phases to match what each one is using. Batteries are sold separately.",
  accent: "slate",
};

const foxKh: Series = {
  brand: "FoxESS",
  phase: "single-phase",
  battery: "85–480 V",
  tagline: "High-output hybrid for larger single-phase homes.",
  about:
    "It runs your solar and a high-voltage battery from one box. Separate trackers let panels on different sides of the roof work independently, and the case is sealed for outdoor mounting.",
  dimensions: "450 × 527 × 208 mm",
  rating: "IP65, suits outdoor mounting",
  datasheet: "foxess-kh-ka",
  accent: "blue",
};

const foxH3: Series = {
  brand: "FoxESS",
  phase: "three-phase",
  battery: "high-voltage",
  tagline: "Smart hybrid for three-phase homes with solar and storage.",
  about:
    "It runs your solar and a high-voltage battery from one box. Three trackers, each rated to 20 A, suit modern high-current panels and roofs that face several ways.",
  dimensions: "600 × 450 × 226 mm",
  rating: "IP65, suits outdoor mounting",
  datasheet: "foxess-h3-smart",
  warranty: "10-year standard",
  accent: "slate",
};

const foxH1: Series = {
  ...foxKh,
  battery: "80–480 V",
  tagline: "Compact hybrid for everyday single-phase homes.",
  about:
    "It runs your solar and a high-voltage battery from one compact box. Two trackers let panels on two sides of the roof work independently, and the case is sealed for outdoor mounting.",
  dimensions: "434 × 418 × 185 mm",
  datasheet: "foxess-h1-g2",
};

export const inverters: Product[] = [
  // ---- Sungrow: solar-only ----
  ...range({ ...sungrowRs, dimensions: "410 × 270 × 150 mm", datasheet: "sungrow-sg5-6rs" }, [
    { id: "sungrow-sg5-0rs", model: "SG5.0RS", kw: "5", trackers: 2, efficiency: "97.9%", maxSolar: "7.5 kW", weight: "10 kg", priceCents: 88000, images: ["sungrow-sg5rs"] },
  ]),
  ...range({ ...sungrowRs, datasheet: "sungrow-sg5-10rs-ada" }, [
    { id: "sungrow-sg8-0rs-ada", model: "SG8.0RS (G3) ADA", kw: "8", trackers: 3, efficiency: "97.8%", maxSolar: "12 kW", weight: "19 kg", priceCents: 165000, images: ["sungrow-sg8rs"] },
    { id: "sungrow-sg10rs-ada", model: "SG10RS (G3) ADA", kw: "10", rated: "9.999", trackers: 3, efficiency: "97.8%", maxSolar: "15 kW", weight: "19 kg", priceCents: 175000, images: ["sungrow-sg10rs"] },
  ]),
  ...range({ ...sungrowRt, datasheet: "sungrow-sg5-10rt" }, [
    { id: "sungrow-sg5-0rt", model: "SG5.0RT", kw: "5", trackers: 2, efficiency: "98.4%", maxSolar: "7.5 kW", weight: "18 kg", priceCents: 130000, images: ["sungrow-sg5-8rt"] },
    { id: "sungrow-sg8-0rt", model: "SG8.0RT", kw: "8", trackers: 2, efficiency: "98.5%", maxSolar: "12 kW", weight: "18 kg", priceCents: 140000, images: ["sungrow-sg5-8rt"] },
    { id: "sungrow-sg10rt", model: "SG10RT", kw: "10", rated: "9.999", trackers: 2, efficiency: "98.5%", maxSolar: "15 kW", weight: "18 kg", priceCents: 165000, images: ["sungrow-rt-string"] },
  ]),
  ...range({ ...sungrowRt, datasheet: "sungrow-sg15-20rt" }, [
    { id: "sungrow-sg15rt", model: "SG15RT", kw: "15", trackers: 2, efficiency: "98.5%", maxSolar: "22.5 kW", weight: "21 kg", priceCents: 195000, warranty: "10-year parts and labour", images: ["sungrow-sg15rt", "sungrow-sg15rt-ports", "sungrow-sg15rt-base"] },
    { id: "sungrow-sg20rt", model: "SG20RT", kw: "20", trackers: 2, efficiency: "98.5%", maxSolar: "30 kW", weight: "21 kg", priceCents: 215000, images: ["sungrow-rt-string"] },
  ]),
  ...range({ ...sungrowCx, datasheet: "sungrow-sg25-33cx-p2" }, [
    { id: "sungrow-sg30cx", model: "SG30CX Premium", kw: "30", trackers: 3, efficiency: "98.5%", maxSolar: "42 kW", weight: "38 kg", priceCents: 340000, images: ["sungrow-sg30cx"] },
  ]),
  ...range({ ...sungrowCx, datasheet: "sungrow-sg36-50cx-p2" }, [
    { id: "sungrow-sg50cx", model: "SG50CX", kw: "50", trackers: 4, efficiency: "98.5%", maxSolar: "70 kW", weight: "41 kg", priceCents: 405000, images: ["sungrow-sg50cx"] },
  ]),

  // ---- Sungrow: hybrid ----
  ...range({ ...sungrowShRs, dimensions: "490 × 340 × 170 mm", datasheet: "sungrow-sh5-6rs" }, [
    { id: "sungrow-sh5-0rs-ada", model: "SH5.0RS (ADA)", kw: "5", rated: "4.999", trackers: 2, efficiency: "97.7%", maxSolar: "12 kW", weight: "18.5 kg", priceCents: 175000, images: ["sungrow-sh5rs", "sungrow-sh5rs-front", "sungrow-sh5rs-side", "sungrow-sh5rs-base", "sungrow-sh5rs-ports"] },
  ]),
  ...range(sungrowShRs, [
    { id: "sungrow-sh8-0rs", model: "SH8.0RS", kw: "8", trackers: 4, efficiency: "97.4%", maxSolar: "16 kW", weight: "29 kg", priceCents: 240000, images: ["sungrow-sh8rs"] },
    { id: "sungrow-sh10rs", model: "SH10RS", kw: "10", rated: "9.999", trackers: 4, efficiency: "97.5%", maxSolar: "20 kW", weight: "29 kg", priceCents: 275000, images: ["sungrow-sh10rs"] },
  ]),
  ...range(
    {
      ...sungrowShT,
      battery: "150–600 V",
      about:
        "It runs your solar and a battery from one box, so you can add storage now or later. With a battery fitted it can switch to backup mode and keep your property powered in an outage.",
      dimensions: "460 × 540 × 170 mm",
      datasheet: "sungrow-sh5-10rt",
    },
    [
      { id: "sungrow-sh5-0rt", model: "SH5.0RT", kw: "5", trackers: 2, efficiency: "98.0%", maxSolar: "7.5 kW", weight: "27 kg", priceCents: 280000, images: ["sungrow-sh5rt", "sungrow-sh5rt-front", "sungrow-sh5rt-side", "sungrow-sh5rt-ports"] },
    ],
  ),
  // Figures from the SH5–25T user manual; there is no short datasheet to link.
  ...range({ ...sungrowShT, dimensions: "620 × 480 × 195 mm", datasheet: undefined }, [
    { id: "sungrow-sh10t", model: "SH10T", kw: "10", rated: "9.999", trackers: 2, efficiency: "98.0%", weight: "32 kg", priceCents: 340000, images: ["sungrow-sh10t"] },
  ]),
  ...range(sungrowShT, [
    { id: "sungrow-sh15t", model: "SH15T", kw: "15", trackers: 3, efficiency: "98.1%", maxSolar: "30 kW", weight: "38 kg", priceCents: 399500, images: ["sungrow-sh15-20t"] },
    { id: "sungrow-sh20t", model: "SH20T", kw: "20", trackers: 3, efficiency: "98.1%", maxSolar: "40 kW", weight: "38 kg", priceCents: 502500, images: ["sungrow-sh15-20t"] },
    { id: "sungrow-sh25t", model: "SH25T", kw: "25", trackers: 3, efficiency: "98.2%", maxSolar: "50 kW", weight: "40 kg", priceCents: 605000, images: ["sungrow-sh25t"] },
  ]),

  // ---- GoodWe ----
  ...range(goodweEhb, [
    { id: "goodwe-gw5k-ehb", model: "GW5K-EHB-AU-G11", kw: "5", trackers: 3, efficiency: "97.6%", maxSolar: "10 kW", weight: "29.5 kg", priceCents: 195000, images: ["goodwe-ehb-5k"] },
    { id: "goodwe-gw9-99k-ehb", model: "GW9.99K-EHB-AU-G11", kw: "9.99", trackers: 4, efficiency: "97.6%", maxSolar: "20 kW", weight: "33 kg", priceCents: 215000, images: ["goodwe-ehb-10k"] },
  ]),
  ...range(goodweEha, [
    { id: "goodwe-gw9-999k-eha", model: "GW9.999K-EHA-G20", kw: "9.999", trackers: 4, efficiency: "97.5%", maxSolar: "20 kW", weight: "26 kg", priceCents: 188000, images: ["goodwe-eha"] },
  ]),
  ...range(goodweEtG2, [
    { id: "goodwe-gw9900-et-20", model: "GW9900-ET-20", kw: "9.99", trackers: 3, efficiency: "98.2%", maxSolar: "16 kW", weight: "25 kg", priceCents: 247000, images: ["goodwe-et20-10k"] },
    { id: "goodwe-gw15k-et-20", model: "GW15K-ET-20", kw: "15", trackers: 3, efficiency: "98.2%", maxSolar: "24 kW", weight: "25 kg", priceCents: 265000, images: ["goodwe-et20-15k"] },
  ]),
  ...range(goodweEt, [
    { id: "goodwe-gw20k-et", model: "GW20K-ET", kw: "20", trackers: 2, efficiency: "98.0%", maxSolar: "30 kW", weight: "48 kg", priceCents: 469000, images: ["goodwe-et-20k"] },
    { id: "goodwe-gw25k-et", model: "GW25K-ET", kw: "25", trackers: 3, efficiency: "98.0%", maxSolar: "37.5 kW", weight: "54 kg", priceCents: 499000, images: ["goodwe-et-25k"] },
    { id: "goodwe-gw29-9k-et", model: "GW29.9K-ET", kw: "29.9", trackers: 3, efficiency: "98.0%", maxSolar: "45 kW", weight: "54 kg", priceCents: 521900, images: ["goodwe-et-30k"] },
  ]),
  ...range(goodweEta, [
    { id: "goodwe-gw10k-eta", model: "GW10K-ETA-G20", kw: "10", rated: "9.999", trackers: 4, efficiency: "98.1%", maxSolar: "20 kW", weight: "34 kg", priceCents: 189500, images: ["goodwe-eta"] },
    { id: "goodwe-gw15k-eta", model: "GW15K-ETA-G20", kw: "15", trackers: 4, efficiency: "98.1%", maxSolar: "30 kW", weight: "34 kg", priceCents: 202900, images: ["goodwe-eta"] },
    { id: "goodwe-gw20k-eta", model: "GW20K-ETA-G20", kw: "20", trackers: 4, efficiency: "98.1%", maxSolar: "40 kW", weight: "34 kg", priceCents: 208400, images: ["goodwe-eta"] },
    { id: "goodwe-gw25k-eta", model: "GW25K-ETA-G20", kw: "25", trackers: 4, efficiency: "98.2%", maxSolar: "50 kW", weight: "38 kg", priceCents: 214900, images: ["goodwe-eta-25k"] },
    { id: "goodwe-gw29-9k-eta", model: "GW29.9K-ETA-G20", kw: "29.9", rated: "29.999", trackers: 4, efficiency: "98.2%", maxSolar: "60 kW", weight: "38 kg", priceCents: 231900, images: ["goodwe-eta-30k"] },
  ]),

  // ---- Sigenergy ----
  ...range({ ...sigenSp, dimensions: "700 × 300 × 245 mm" }, [
    { id: "sigenergy-ec-5-sp", model: "EC 5.0 SP AU", kw: "5", trackers: 2, efficiency: "98.0%", maxSolar: "10 kW", weight: "18 kg", priceCents: 134300, images: ["sigenergy-sp-5"] },
    { id: "sigenergy-ec-6-sp", model: "EC 6.0 SP AU", kw: "6", trackers: 2, efficiency: "98.0%", maxSolar: "12 kW", weight: "18 kg", priceCents: 145200, images: ["sigenergy-front"] },
  ]),
  ...range(sigenSp, [
    { id: "sigenergy-ec-8-sp", model: "EC 8.0 SP AU", kw: "8", trackers: 3, efficiency: "97.6%", maxSolar: "16 kW", weight: "36 kg", priceCents: 248200, images: ["sigenergy-angle", "sigenergy-front"] },
    { id: "sigenergy-ec-10-sp", model: "EC 10.0 SP AU", kw: "10", trackers: 4, efficiency: "97.6%", maxSolar: "20 kW", weight: "36 kg", priceCents: 269900, images: ["sigenergy-angle", "sigenergy-front"] },
    { id: "sigenergy-ec-12-sp", model: "EC 12.0 SP AU", kw: "12", trackers: 4, efficiency: "97.6%", maxSolar: "24 kW", weight: "36 kg", priceCents: 287000, images: ["sigenergy-open"] },
  ]),
  ...range(sigenTp, [
    { id: "sigenergy-ec-5-tp", model: "SigenStor EC 5.0 TP", kw: "5", trackers: 2, efficiency: "98.1%", maxSolar: "8 kW", weight: "36 kg", priceCents: 240000, images: ["sigenergy-tower", "sigenergy-cover"] },
    { id: "sigenergy-ec-10-tp", model: "SigenStor EC 10.0 TP", kw: "10", trackers: 3, efficiency: "98.3%", maxSolar: "16 kW", weight: "36 kg", priceCents: 275000, images: ["sigenergy-angle", "sigenergy-front"] },
    { id: "sigenergy-ec-15-tp", model: "EC 15.0 TP AU", kw: "15", trackers: 3, efficiency: "98.3%", maxSolar: "24 kW", weight: "36 kg", priceCents: 351100, images: ["sigenergy-angle", "sigenergy-front"] },
    { id: "sigenergy-ec-20-tp", model: "EC 20.0 TP", kw: "20", trackers: 4, efficiency: "98.3%", maxSolar: "32 kW", weight: "36 kg", priceCents: 400700, images: ["sigenergy-open", "sigenergy-front"] },
    { id: "sigenergy-ec-25-tp", model: "SigenStor EC 25.0 TP", kw: "25", trackers: 4, efficiency: "98.3%", maxSolar: "40 kW", weight: "36 kg", priceCents: 460000, images: ["sigenergy-open", "sigenergy-front"] },
    { id: "sigenergy-ec-30-tp", model: "SigenStor EC 30.0 TP", kw: "30", trackers: 4, efficiency: "98.4%", maxSolar: "48 kW", weight: "36 kg", priceCents: 506000, images: ["sigenergy-open", "sigenergy-front"] },
  ]),

  // ---- FoxESS ----
  ...range(foxH1, [
    { id: "foxess-h1-5-0-e-g2", model: "H1-5.0-E-G2", kw: "5", trackers: 2, efficiency: "97.1%", weight: "22 kg", priceCents: 106900, images: ["foxess-h1"] },
  ]),
  ...range(foxKh, [
    { id: "foxess-kh8", model: "KH8", kw: "8", trackers: 3, efficiency: "97.8%", maxSolar: "12 kW", weight: "29 kg", priceCents: 166900, images: ["foxess-kh"] },
    { id: "foxess-kh9-9", model: "KH9.9", kw: "9.9", trackers: 4, efficiency: "97.8%", weight: "29 kg", priceCents: 182500, images: ["foxess-kh9"] },
    { id: "foxess-kh10", model: "KH10", kw: "10", trackers: 4, efficiency: "97.8%", maxSolar: "15 kW", weight: "29 kg", priceCents: 176900, images: ["foxess-kh"] },
  ]),
  ...range(foxH3, [
    { id: "foxess-h3-5-0-smart", model: "H3-5.0-Smart", kw: "5", trackers: 3, efficiency: "97.3%", weight: "34 kg", priceCents: 161900, images: ["foxess-h3-5"] },
    { id: "foxess-h3-10-0-smart", model: "H3-10.0-Smart", kw: "10", trackers: 3, efficiency: "97.9%", weight: "34 kg", priceCents: 179000, images: ["foxess-h3"] },
    { id: "foxess-h3-15-0-smart", model: "H3-15.0-Smart", kw: "15", trackers: 3, efficiency: "97.9%", weight: "34 kg", priceCents: 184000, images: ["foxess-h3"] },
  ]),
];
