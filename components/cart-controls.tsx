"use client";

import { Check, Plus, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { addToCart, useCart } from "@/components/cart-store";

export function CartLink() {
  const { count } = useCart();

  return (
    <Link href="/sacola" className="cart-link" aria-label={`Sacola, ${count} ${count === 1 ? "item" : "itens"}`}>
      <ShoppingBag size={19} aria-hidden />
      <span>Sacola</span>
      <span className="cart-count" aria-hidden>{count}</span>
    </Link>
  );
}

export function AddToCart({ slug, name, stock, compact = false }: {
  slug: string;
  name: string;
  stock: number;
  compact?: boolean;
}) {
  const { items } = useCart();
  const quantity = items.find((item) => item.slug === slug)?.quantity ?? 0;
  let text = compact ? "Adicionar" : "Adicionar à sacola";
  if (stock === 0) text = "Esgotado";
  else if (quantity >= stock) text = "Limite na sacola";

  return (
    <div className={compact ? "add-action compact" : "add-action"}>
      <button
        type="button"
        className={compact ? "button button-small button-outline" : "button button-primary"}
        disabled={quantity >= stock}
        aria-label={quantity >= stock ? text : `Adicionar ${name} à sacola`}
        onClick={() => addToCart(slug)}
      >
        <Plus size={16} aria-hidden />
        {text}
      </button>
      <span className="cart-feedback" aria-live="polite">
        {quantity > 0 && <><Check size={13} aria-hidden /> {quantity} na sacola</>}
      </span>
    </div>
  );
}
