import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="hero container" aria-labelledby="home-title">
        <div className="hero-copy">
          <h1 id="home-title">Doçura que<br /><em>vem do Pará.</em></h1>
          <p>Bombons de cupuaçu, trufas de castanha e doces de fruta para saborear ou presentear.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/catalogo">Ver catálogo</Link>
            <Link className="text-link" href="#sobre">Conhecer a loja</Link>
          </div>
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

      <section className="container shop-story" id="sobre" aria-labelledby="story-title">
        <h2 id="story-title">Uma doçaria inspirada na mesa paraense.</h2>
        <p>Na Doçaria da Foz, o brigadeiro de cacau divide espaço com sabores que fazem parte da nossa mesa. Um deles é o doce cremoso de bacuri, bom para comer de colher ou servir com queijo no café da tarde.</p>
      </section>

      <section className="chocolate-section" aria-labelledby="chocolate-title">
        <div className="container chocolate-inner">
          <div className="story-photo chocolate-photo">
            <Image
              src="/images/cupuacu.webp"
              alt="Bombom de chocolate cortado ao meio com recheio de cupuaçu à mostra"
              fill
              sizes="(max-width: 760px) 92vw, (max-width: 1200px) 46vw, 490px"
            />
          </div>
          <div>
            <h2 id="chocolate-title">Chocolate que valoriza <em>cada recheio.</em></h2>
            <p>O chocolate meio amargo equilibra a acidez do cupuaçu. No bombom de açaí, a casquinha contrasta com a ganache macia. Já nas trufas, a castanha-do-pará picada dá crocância a cada mordida.</p>
          </div>
        </div>
      </section>

      <section className="container gift-section" id="doces" aria-labelledby="gift-title">
        <div className="gift-copy">
          <h2 id="gift-title">Uma caixa para dividir ou presentear.</h2>
          <p>A Caixa Sabores do Pará vem com seis doces e combina bombons de cupuaçu e açaí com trufas de castanha-do-pará.</p>
          <Link className="button button-primary" href="/catalogo">Ver catálogo</Link>
        </div>
        <div className="story-photo gift-photo">
          <Image
            src="/images/caixa.webp"
            alt="Caixa Sabores do Pará aberta com seis bombons e trufas"
            fill
            sizes="(max-width: 760px) 92vw, (max-width: 1200px) 42vw, 430px"
          />
        </div>
      </section>
    </>
  );
}
