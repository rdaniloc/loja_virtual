"use client";

import { useSyncExternalStore } from "react";
import { findProduct, type Product } from "@/lib/catalog";

type CartLine = { slug: string; quantity: number };

export type CartItem = CartLine & { product: Product };

const storageKey = "docaria-da-foz:sacola:v1";
const changeEvent = "docaria-da-foz:sacola-atualizada";
const emptyCart = "[]";

let memorySnapshot = emptyCart;
let useMemory = false;

function readSnapshot() {
  if (!useMemory) {
    try {
      return window.localStorage.getItem(storageKey) ?? emptyCart;
    } catch {
      useMemory = true;
    }
  }

  return memorySnapshot;
}

function subscribe(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) onChange();
  }

  window.addEventListener(changeEvent, onChange);
  window.addEventListener("storage", onStorage);

  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function parseCart(snapshot: string): CartItem[] {
  let parsed: unknown;

  try {
    parsed = JSON.parse(snapshot);
  } catch {
    return [];
  }

  if (!Array.isArray(parsed)) return [];

  const items = new Map<string, CartItem>();

  for (const item of parsed) {
    if (
      !item ||
      typeof item.slug !== "string" ||
      !Number.isSafeInteger(item.quantity) ||
      item.quantity < 1
    ) continue;

    const product = findProduct(item.slug);
    if (!product || product.stock < 1) continue;

    const quantity = Math.min(product.stock, item.quantity + (items.get(item.slug)?.quantity ?? 0));
    items.set(item.slug, { slug: item.slug, quantity, product });
  }

  return [...items.values()];
}

function writeCart(items: CartLine[]) {
  memorySnapshot = JSON.stringify(items.map(({ slug, quantity }) => ({ slug, quantity })));

  if (!useMemory) {
    try {
      window.localStorage.setItem(storageKey, memorySnapshot);
    } catch {
      useMemory = true;
    }
  }

  window.dispatchEvent(new Event(changeEvent));
}

export function setCartQuantity(slug: string, quantity: number) {
  const product = findProduct(slug);
  if (!product || !Number.isSafeInteger(quantity)) return;

  const quantities = new Map(parseCart(readSnapshot()).map((item) => [item.slug, item.quantity]));
  const nextQuantity = Math.max(0, Math.min(quantity, product.stock));
  if (nextQuantity > 0) quantities.set(slug, nextQuantity);
  else quantities.delete(slug);
  writeCart([...quantities].map(([slug, quantity]) => ({ slug, quantity })));
}

export function addToCart(slug: string) {
  const item = parseCart(readSnapshot()).find((line) => line.slug === slug);
  setCartQuantity(slug, (item?.quantity ?? 0) + 1);
}

export function clearCart() {
  writeCart([]);
}

export function useCart() {
  const snapshot = useSyncExternalStore(subscribe, readSnapshot, () => null);
  const items = parseCart(snapshot ?? emptyCart);

  return {
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.quantity * item.product.priceInCents, 0),
    ready: snapshot !== null,
  };
}
