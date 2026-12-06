"use client";

import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { setCartQuantity, useCart } from "@/components/cart-store";
import { OrderSummary } from "@/components/order-summary";
import { formatPrice } from "@/lib/catalog";

export function CartView() {
  const { ready, items, subtotal, count } = useCart();

  return (
    <section className="container inner-page">
      <div className="inner-heading">
        <h1>Sua sacola</h1>
        {ready && count > 0 && <p>{count} {count === 1 ? "item" : "itens"} na sacola</p>}
      </div>

      {!ready ? (
        <p className="muted" role="status">Carregando sacola…</p>
      ) : items.length === 0 ? (
        <div className="empty-state cart-empty">
          <ShoppingBag size={34} strokeWidth={1.4} aria-hidden />
          <h2>Sua sacola está vazia</h2>
          <p>Escolha um doce para começar o pedido.</p>
          <Link className="button button-primary" href="/catalogo">Ver catálogo</Link>
        </div>
      ) : (
        <div className="order-layout">
          <div className="cart-items">
            {items.map(({ product, slug, quantity }) => (
              <article className="cart-item" key={slug}>
                <Link className="cart-item-photo" href={`/produtos/${slug}`}>
                  <Image src={product.image} alt={product.imageAlt} fill sizes="106px" />
                </Link>
                <div className="cart-item-info">
                  <h2><Link href={`/produtos/${slug}`}>{product.name}</Link></h2>
                  <p className="muted pack">{product.pack}</p>
                  <div className="quantity">
                    <button type="button" aria-label={`Diminuir quantidade de ${product.name}`} disabled={quantity <= 1} onClick={() => setCartQuantity(slug, quantity - 1)}>
                      <Minus size={15} aria-hidden />
                    </button>
                    <span aria-live="polite">{quantity}</span>
                    <button type="button" aria-label={`Aumentar quantidade de ${product.name}`} disabled={quantity >= product.stock} onClick={() => setCartQuantity(slug, quantity + 1)}>
                      <Plus size={15} aria-hidden />
                    </button>
                  </div>
                </div>
                <div className="cart-item-end">
                  <button type="button" className="icon-button" aria-label={`Remover ${product.name}`} onClick={() => setCartQuantity(slug, 0)}>
                    <X size={18} aria-hidden />
                  </button>
                  <span className="product-price">{formatPrice(product.priceInCents * quantity)}</span>
                </div>
              </article>
            ))}
            <Link className="text-link" href="/catalogo">Continuar comprando</Link>
          </div>
          <OrderSummary subtotal={subtotal}>
            <Link className="button button-primary summary-action" href="/finalizar">Ir para pagamento</Link>
          </OrderSummary>
        </div>
      )}
    </section>
  );
}
