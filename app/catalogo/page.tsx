import type { Metadata } from "next";
import { CategoryLinks, ProductGrid } from "@/components/catalog";
import { products } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Catálogo de doces",
  description: "Explore os bombons, trufas, doces de fruta e caixas para presente da Doçaria da Foz.",
  alternates: { canonical: "/catalogo" },
};

export default function CatalogPage() {
  return (
    <section className="container inner-page" aria-labelledby="catalog-title">
      <div className="inner-heading">
        <h1 id="catalog-title">Catálogo de doces</h1>
      </div>
      <CategoryLinks />
      <ProductGrid products={products} />
    </section>
  );
}
