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
  const { items, ready } = useCart();
  const quantity = items.find((item) => item.slug === slug)?.quantity ?? 0;
  const atStockLimit = quantity >= stock;
  const disabled = !ready || atStockLimit;
  let text = compact ? "Adicionar" : "Adicionar à sacola";
  if (stock === 0) text = "Esgotado";
  else if (!ready) text = "Carregando…";
  else if (atStockLimit) text = "Limite na sacola";

  return (
    <div className={compact ? "add-action compact" : "add-action"}>
      <button
        type="button"
        className={compact ? "button button-small button-outline" : "button button-primary"}
        disabled={disabled}
        aria-label={disabled ? text : `Adicionar ${name} à sacola`}
        onClick={() => addToCart(slug)}
      >
        {!disabled && <Plus size={16} aria-hidden />}
        {text}
      </button>
      <span className="cart-feedback" aria-live="polite">
        {quantity > 0 && (
          <>
            <Check size={13} aria-hidden />
            <Link href="/sacola" className="text-link">{quantity} na sacola</Link>
          </>
        )}
      </span>
    </div>
  );
}
