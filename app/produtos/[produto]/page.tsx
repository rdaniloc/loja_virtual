import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/cart-controls";
import { ProductGrid } from "@/components/catalog";
import { categories, findProduct, formatPrice, products } from "@/lib/catalog";
import { STORE_NAME, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ produto: string }> };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ produto: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { produto } = await params;
  const product = findProduct(produto);
  if (!product) return {};

  const title = product.seoTitle ?? product.name;
  const description = product.seoDescription ?? product.description;
  const pathname = `/produtos/${product.slug}`;

  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      title,
      description,
      url: pathname,
      siteName: STORE_NAME,
      locale: "pt_BR",
      type: "website",
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { produto } = await params;
  const product = findProduct(produto);
  if (!product) notFound();

  const category = categories.find(({ slug }) => slug === product.category);
  const related = products.filter((item) => item.slug !== product.slug).slice(0, 3);
  const pageUrl = new URL(`/produtos/${product.slug}`, siteUrl).href;
  const productData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [new URL(product.image, siteUrl).href],
    brand: { "@type": "Brand", name: STORE_NAME },
    offers: {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "BRL",
      price: (product.priceInCents / 100).toFixed(2),
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="container inner-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productData).replace(/</g, "\\u003c") }} />
      <nav className="breadcrumbs" aria-label="Localização">
        <Link href="/catalogo">Catálogo</Link>
        {category && <><span aria-hidden>/</span><Link href={`/categorias/${category.slug}`}>{category.name}</Link></>}
        <span aria-hidden>/</span><span aria-current="page">{product.name}</span>
      </nav>
      <section className="product-detail" aria-labelledby="product-title">
        <div className="detail-photo">
          <Image src={product.image} alt={product.imageAlt} fill preload sizes="(max-width: 760px) 92vw, 50vw" />
        </div>
        <div className="detail-copy">
          <p className="pack muted">{product.pack}</p>
          <h1 id="product-title">{product.name}</h1>
          <p className="detail-price">{formatPrice(product.priceInCents)}</p>
          <p>{product.description}</p>
          <AddToCart slug={product.slug} name={product.name} stock={product.stock} />
        </div>
      </section>
      <section className="related-products" aria-labelledby="related-title">
        <h2 id="related-title">Experimente também</h2>
        <ProductGrid products={related} heading="h3" />
      </section>
    </div>
  );
}
