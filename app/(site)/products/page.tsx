import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { CtaSection } from "@/components/site/cta-section";
import { PageHero } from "@/components/site/page-hero";
import { ProductCatalog, ProductCatalogSkeleton } from "@/components/site/product-catalog";
import { getCategories, getProducts } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse safety signages, LED emergency & exit lights, photoluminescent signs, evacuation plans and safety tapes. Add items to your quote basket for bulk pricing.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <>
      <PageHero
        eyebrow="Our products"
        crumbs={[{ href: "/", label: "Home" }, { label: "Products" }]}
        title={
          <>
            Safety products, <span className="text-accent-600">factory direct</span>
          </>
        }
        description="Every item below is manufactured at our Vasai unit. Pick what you need, add it to your quote basket, and we'll send one consolidated price, including custom sizes and materials."
        aside={
          <div className="relative mx-auto w-full max-w-sm">
            <div aria-hidden className="absolute inset-6 rounded-[2rem] bg-success-600/40 blur-3xl" />
            <div
              className="anim-float relative overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-white/60"
              style={{ ["--rot" as string]: "-3deg", ["--dur" as string]: "8s", ["--dy" as string]: "-10px", ["--spin" as string]: "1deg" }}
            >
              <Image
                src="/pages/products-exit-sign.jpg"
                alt="Illuminated green LED exit sign with running man and left arrow"
                width={1080}
                height={1091}
                priority
                sizes="384px"
                className="h-auto w-full"
              />
            </div>
          </div>
        }
      />
      <section className="container-page pb-20">
        <Suspense fallback={<ProductCatalogSkeleton />}>
          <ProductCatalog products={products} categories={categories} />
        </Suspense>
      </section>
      <CtaSection />
    </>
  );
}
