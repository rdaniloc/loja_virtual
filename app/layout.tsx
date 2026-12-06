import type { Metadata } from "next";
import Link from "next/link";
import { CartLink } from "@/components/cart-controls";
import { STORE_DESCRIPTION, STORE_NAME, siteUrl } from "@/lib/site";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Doçaria da Foz | Doces do Pará",
    template: "%s | Doçaria da Foz",
  },
  description: STORE_DESCRIPTION,
  openGraph: {
    title: STORE_NAME,
    description: STORE_DESCRIPTION,
    siteName: STORE_NAME,
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/images/hero.webp", alt: "Bombons artesanais de cupuaçu" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
        <div className="demo-banner">Loja de demonstração · pedidos simulados</div>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="wordmark" aria-label={`${STORE_NAME}, início`}>{STORE_NAME}<span>.</span></Link>
            <nav className="main-nav" aria-label="Navegação principal">
              <Link href="/#sobre">Sobre a loja</Link>
              <Link href="/catalogo">Catálogo</Link>
            </nav>
            <CartLink />
          </div>
        </header>
        <main id="conteudo">{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <div>
              <Link href="/" className="wordmark">{STORE_NAME}<span>.</span></Link>
              <p>Loja fictícia criada como projeto de portfólio.</p>
            </div>
            <nav aria-label="Links do rodapé">
              <Link href="/#sobre">Sobre a loja</Link>
              <Link href="/catalogo">Catálogo</Link>
              <Link href="/sacola">Sacola</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
