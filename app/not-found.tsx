import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container inner-page empty-state">
      <h1>Página não encontrada</h1>
      <p>Confira os doces disponíveis no catálogo.</p>
      <Link href="/catalogo" className="button button-primary">Ver catálogo</Link>
    </section>
  );
}
