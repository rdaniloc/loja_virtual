import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryLinks, ProductGrid } from "@/components/catalog";
import { categories, products } from "@/lib/catalog";

type Props = { params: Promise<{ categoria: string }> };

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ categoria: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria } = await params;
  const category = categories.find(({ slug }) => slug === categoria);
  if (!category) return {};

  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/categorias/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { categoria } = await params;
  const category = categories.find(({ slug }) => slug === categoria);
  if (!category) notFound();

  return (
    <section className="container inner-page catalog-section">
      <nav className="breadcrumbs" aria-label="Localização">
        <Link href="/#doces">Catálogo</Link><span aria-hidden>/</span><span aria-current="page">{category.name}</span>
      </nav>
      <div className="inner-heading">
        <h1>{category.name}</h1>
        <p>{category.description}</p>
      </div>
      <div className="category-filter"><CategoryLinks active={category.slug} /></div>
      <ProductGrid products={products.filter((product) => product.category === category.slug)} />
    </section>
  );
}
