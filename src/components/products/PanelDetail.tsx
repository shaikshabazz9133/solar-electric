import { Bell, Check, Download } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/ui/PageHero";
import { Container, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ProductGallery } from "@/components/products/ProductGallery";
import { WishlistButton } from "@/components/products/WishlistButton";
import { Icon } from "@/lib/icons";
import {
  getNotifyHref,
  getProductPrice,
  type Product,
} from "@/lib/data/products";

const assurances = [
  { icon: "shield", title: "ACT licensed", body: "Electricians on every job" },
  { icon: "sun", title: "CEC accredited", body: "Solar installers" },
  { icon: "receipt", title: "Fixed-price quotes", body: "No surprise changes" },
  { icon: "award", title: "10-year warranty", body: "On our workmanship" },
];

/**
 * Short product page: photos and essentials, then one description block.
 * Used by products that carry a `description`; the rest keep the long guide.
 */
export function PanelDetail({
  product,
  description,
  crumbs,
}: {
  product: Product;
  description: string;
  crumbs: Crumb[];
}) {
  const price = getProductPrice(product);
  const images = [
    { src: product.image, alt: product.name },
    ...(product.gallery ?? []).map((src, index) => ({
      src,
      alt: `${product.name}, photo ${index + 2}`,
    })),
    ...(product.drawing
      ? [{ src: product.drawing, alt: `${product.name} dimensions` }]
      : []),
  ];

  const rows = [...product.specs, ...(product.datasheet ?? [])];
  const highlights = [
    ["Output", "Maximum power"],
    ["AC output", "Rated output"],
    ["Usable capacity", "Usable capacity"],
    ["Total capacity", "Total capacity"],
    ["Works with", "Works with"],
    ["Includes", "Includes"],
    ["Type", "Type"],
    ["Tank size", "Tank size"],
    ["Hot water flow", "Hot water flow"],
    ["Gas type", "Gas type"],
    ["Energy rating", "Energy rating"],
    ["Maximum power", "Maximum power"],
    ["Water temperature", "Water temperature"],
    ["Booster element", "Booster element"],
    ["Works in", "Works in air temperatures"],
    ["Noise", "Noise"],
    ["Refrigerant", "Refrigerant"],
    ["Battery type", "Battery type"],
    ["Expandable", "Expandable"],
    ["Depth of discharge", "Depth of discharge"],
    ["Charging temperature", "Charging temperature"],
    ["Charging power", "Charging power"],
    ["Efficiency", "Maximum efficiency"],
    ["Phases", "Power supply"],
    ["MPPT trackers", "Solar trackers (MPPT)"],
    ["Max solar input", "Maximum solar input"],
    ["Battery ready", "Battery ready"],
    ["Connector", "Connector"],
    ["Start charging by", "Start charging by"],
    ["Connectivity", "Connectivity"],
    ["Weather rating", "Weather rating"],
    ["Cell type", "Cell type"],
    ["Glass", "Glass"],
    ["Frame", "Frame"],
    ["Dimensions", "Dimensions"],
    ["Weight", "Weight"],
  ].flatMap(([key, label]) => {
    const value = rows.find((row) => row.label === key)?.value;
    return value ? [{ label, value }] : [];
  });

  return (
    <>
      <section className="bg-ink-50/60 pb-12 pt-30 md:pb-16 md:pt-34 lg:pt-46">
        <Container>
          <Breadcrumbs tone="light" items={crumbs} />

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <ProductGallery images={images}>
                {product.outOfStock ? (
                  <span className="absolute left-5 top-5 z-10 rounded-full bg-ink-950 px-3.5 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-white">
                    Out of stock
                  </span>
                ) : null}
                <WishlistButton
                  id={product.id}
                  name={product.name}
                  className="absolute right-4 top-4 z-10"
                />
              </ProductGallery>
            </Reveal>

            <Reveal delay={0.08}>
              <Eyebrow>{product.brand}</Eyebrow>
              <h1 className="mt-4 text-display-md text-ink-950">
                {product.name}
              </h1>
              {product.model ? (
                <p className="mt-1.5 font-semibold text-ink-500">
                  {product.model}
                </p>
              ) : null}

              {price ? (
                <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
                  <span className="font-display text-3xl font-bold text-flag-700">
                    {price.exGst}
                  </span>
                  <span className="text-lg font-semibold text-ink-600">
                    {price.incGst} with GST
                  </span>
                </p>
              ) : null}

              <p className="mt-3 text-base leading-relaxed text-ink-600 sm:text-lg">
                {product.tagline}
              </p>

              {product.outOfStock ? (
                <Button
                  href={getNotifyHref(product)}
                  fullWidth
                  className="mt-6"
                >
                  <Bell aria-hidden className="size-4" />
                  Notify me
                </Button>
              ) : (
                <Button
                  href={`/contact?product=${product.id}`}
                  fullWidth
                  className="mt-6"
                >
                  Get a quote on this
                </Button>
              )}

              <ul className="mt-6 grid gap-px overflow-hidden rounded-3xl border border-ink-100 bg-ink-100 sm:grid-cols-2">
                {assurances.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-center gap-4 bg-white p-4 sm:p-5"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                      <Icon name={item.icon} aria-hidden className="size-5" />
                    </span>
                    <span>
                      <span className="block font-display text-[0.9375rem] font-bold text-ink-950">
                        {item.title}
                      </span>
                      <span className="block text-[0.8125rem] text-ink-600">
                        {item.body}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container>
          <Reveal amount={0.1}>
            <div className="rounded-4xl border border-ink-100 bg-white p-6 shadow-soft sm:p-8">
              <h2 className="text-display-md text-ink-950">Description</h2>
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-ink-600">
                {description}
              </p>

              <ul className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
                {[
                  ...highlights,
                  { label: "Warranty", value: product.warranty },
                ].map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-ink-600"
                  >
                    <Check
                      aria-hidden
                      className="mt-1 size-4 shrink-0 text-brand-600"
                      strokeWidth={3}
                    />
                    <span>
                      <strong className="font-semibold text-ink-900">
                        {item.label}:
                      </strong>{" "}
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>

              {product.datasheetUrl ? (
                <a
                  href={product.datasheetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-brand-900 px-6 text-[0.9375rem] font-semibold text-white transition-colors duration-300 hover:bg-brand-700"
                >
                  <Download aria-hidden className="size-4" />
                  Download datasheet
                </a>
              ) : null}
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
