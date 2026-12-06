import Image from "next/image";
import Link from "next/link";
import { AddToCart } from "@/components/cart-controls";
import { categories, formatPrice, type Product } from "@/lib/catalog";

export function CategoryLinks({ active }: { active?: string }) {
  return (
    <nav className="category-links" aria-label="Categorias de doces">
      <Link href="/catalogo" aria-current={active ? undefined : "page"}>Todos os doces</Link>
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/categorias/${category.slug}`}
          aria-current={active === category.slug ? "page" : undefined}
        >
          {category.name}
        </Link>
      ))}
    </nav>
  );
}

export function ProductGrid({ products, heading: Heading = "h2" }: { products: Product[]; heading?: "h2" | "h3" }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <article className="product-card" key={product.slug}>
          <Link href={`/produtos/${product.slug}`} className="product-card-photo" aria-label={`Ver ${product.name}`}>
            <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 680px) 48vw, (max-width: 1100px) 32vw, 365px" />
          </Link>
          <div className="product-card-info">
            <Heading className="product-card-title"><Link href={`/produtos/${product.slug}`}>{product.name}</Link></Heading>
            <p className="muted pack">{product.pack}</p>
            <p className="product-price">{formatPrice(product.priceInCents)}</p>
            <AddToCart slug={product.slug} name={product.name} stock={product.stock} compact />
          </div>
        </article>
      ))}
    </div>
  );
}
