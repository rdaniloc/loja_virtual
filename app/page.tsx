import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CategoryLinks, ProductGrid } from "@/components/catalog";
import { products } from "@/lib/catalog";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="hero container" aria-labelledby="home-title">
        <div className="hero-copy">
          <h1 id="home-title">Doçura que<br /><em>vem do Pará.</em></h1>
          <p>Bombons de cupuaçu, trufas de castanha e doces inspirados nos sabores da Amazônia.</p>
          <Link className="button button-primary" href="#doces">Ver catálogo</Link>
        </div>
        <div className="hero-photo">
          <Image
            src="/images/hero.webp"
            alt="Caixa de bombons artesanais com chocolate e cupuaçu sobre uma mesa de terracota"
            fill
            preload
            sizes="(max-width: 760px) 94vw, (max-width: 1200px) 55vw, 645px"
          />
        </div>
      </section>

      <section className="container catalog-section" id="doces" aria-labelledby="catalog-title">
        <div className="section-heading">
          <h2 id="catalog-title">Os doces da casa</h2>
          <CategoryLinks />
        </div>
        <ProductGrid products={products} />
      </section>

      <section className="about-section" id="sobre" aria-labelledby="about-title">
        <div className="container about-inner">
          <div className="about-photo">
            <Image src="/images/caixa.webp" alt="Caixa de presente com chocolates variados" fill sizes="(max-width: 760px) 90vw, 420px" />
          </div>
          <div>
            <h2 id="about-title">Sabores pra<br /><em>dividir.</em></h2>
            <p>A Doçaria da Foz é uma loja fictícia inspirada nos doces do Pará. O catálogo reúne frutas amazônicas, chocolate e castanhas em caixas para provar ou presentear.</p>
            <Link className="button button-light" href="/categorias/presentes">Ver presentes</Link>
          </div>
        </div>
      </section>
    </>
  );
}
