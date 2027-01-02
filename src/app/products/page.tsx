import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ProductGridSkeleton } from "@/components/ui/Skeleton";
import { ProductRange } from "@/components/products/ProductRange";
import { BrandPicker } from "@/components/products/BrandPicker";
import { CategoryGuide } from "@/components/products/CategoryGuide";
import { CtaBand } from "@/components/sections/CtaBand";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import {
  getProductCatalogue,
  getProductsByCategory,
  isListedUnder,
  productCategories,
} from "@/lib/data/products";
import { getCategoryGuide } from "@/lib/data/productGuides";

export const metadata: Metadata = {
  title: "Equipment We Install",
  description:
    "Tier-1 solar panels, hybrid inverters, EV chargers, home batteries, heat pumps, air conditioning, ceiling vacuum removal and ceiling insulation — supplied and installed by licensed electricians in Central Texas.",
  alternates: { canonical: "/products" },
};

type Props = {
  searchParams: Promise<{ category?: string; brand?: string; page?: string }>;
};

/** Streams behind a Suspense boundary so the skeleton grid is real, not staged. */
async function Range({
  category,
  brand,
  page,
  href,
}: {
  category: string;
  brand?: string;
  page: number;
  href: string;
}) {
  const catalogue = await getProductCatalogue();
  const products = catalogue.filter(
    (product) =>
      (category === "all" || product.category === category) &&
      (!brand || isListedUnder(product, brand)),
  );

  return <ProductRange products={products} page={page} href={href} />;
}

export default async function ProductsPage({ searchParams }: Props) {
  const { category, brand, page } = await searchParams;
  const known = productCategories.find((item) => item.slug === category);
  const activeCategory = known?.slug ?? "all";
  const guide = known ? getCategoryGuide(known.slug) : undefined;
  const activeBrand = known?.brands?.find((item) => item.slug === brand);
  const categoryHref = `/products?category=${known?.slug}`;
  const rangeHref = activeBrand
    ? `${categoryHref}&brand=${activeBrand.slug}`
    : known
      ? categoryHref
      : "/products";

  return (
    <>
      <PageHero
        eyebrow="Equipment"
        title={activeBrand?.name ?? guide?.title ?? known?.label ?? "The hardware we stand behind"}
        description={
          activeBrand?.intro ??
          guide?.intro ??
          "We are brand-agnostic on purpose — but not indifferent. Everything listed here has earned its place through field failure rates, warranty responsiveness and how it behaves in 105°F Texas summers."
        }
        crumbs={
          known
            ? [
                { label: "Products", href: "/products" },
                { label: known.label, href: categoryHref },
                ...(activeBrand ? [{ label: activeBrand.name }] : []),
              ]
            : [{ label: "Products" }]
        }
        image={
          guide?.heroImage ?? {
            src: "/images/hero/solar-crew.jpg",
            position: "center 42%",
          }
        }
        scrim="soft"
      />

      {/* Range */}
      <section id="catalogue" className="section-y bg-ink-50/60">
        <Container>
          <Reveal>
            <SectionHeading
              align="left"
              title={
                activeBrand
                  ? `${activeBrand.name} ${known?.label.toLowerCase()}`
                  : (guide?.rangeTitle ?? "Everything we supply and install")
              }
              description={
                guide?.rangeDescription ??
                "Prices depend on system design, roof access and incentives, so we quote rather than list. Ask about anything here and you will have a number the same day."
              }
            />
          </Reveal>

          {known?.brands ? (
            <Reveal className="mt-8">
              <BrandPicker
                category={known}
                products={getProductsByCategory(known.slug)}
                activeBrand={activeBrand?.slug}
              />
            </Reveal>
          ) : null}

          <div className="mt-8">
            <Suspense fallback={<ProductGridSkeleton count={6} />}>
              <Range
                category={activeCategory}
                brand={activeBrand?.name}
                page={Number.parseInt(page ?? "", 10) || 1}
                href={rangeHref}
              />
            </Suspense>
          </div>
        </Container>
      </section>

      {guide && !activeBrand ? <CategoryGuide guide={guide} /> : null}

      <CtaBand
        title="Want a system spec'd around this kit?"
        body="Send us your address and last power bill. We'll model a system, price the exact equipment and show you the payback."
        primaryLabel="Request equipment pricing"
      />

      <BreadcrumbJsonLd
        items={
          known
            ? [
                { name: "Home", href: "/" },
                { name: "Products", href: "/products" },
                { name: known.label, href: categoryHref },
                ...(activeBrand
                  ? [
                      {
                        name: activeBrand.name,
                        href: `${categoryHref}&brand=${activeBrand.slug}`,
                      },
                    ]
                  : []),
              ]
            : [
                { name: "Home", href: "/" },
                { name: "Products", href: "/products" },
              ]
        }
      />
    </>
  );
}
