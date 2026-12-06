"use client";

import { Check, CreditCard, Package, QrCode, Truck } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { clearCart, useCart } from "@/components/cart-store";
import { OrderSummary } from "@/components/order-summary";
import { formatPrice } from "@/lib/catalog";

const deliveryMethods = [
  { id: "retirada", label: "Retirada", description: "Retirada na loja (simulada)", cost: 0, icon: Package },
  { id: "entrega", label: "Entrega local", description: "Belém e Ananindeua (simulada)", cost: 1200, icon: Truck },
] as const;

const paymentMethods = [
  { id: "pix", label: "Pix", icon: QrCode },
  { id: "cartao", label: "Cartão de crédito", icon: CreditCard },
] as const;

type DeliveryMethod = (typeof deliveryMethods)[number];
type PaymentMethod = (typeof paymentMethods)[number];
type Receipt = {
  number: string;
  total: number;
  delivery: string;
  payment: string;
};

export function CheckoutView() {
  const { ready, items, subtotal } = useCart();
  const [delivery, setDelivery] = useState<DeliveryMethod>(deliveryMethods[0]);
  const [payment, setPayment] = useState<PaymentMethod>(paymentMethods[0]);
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  function finishOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0 || receipt) return;

    const orderCode = crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, "0").toUpperCase();

    setReceipt({
      number: `FOZ-${orderCode}`,
      total: subtotal + delivery.cost,
      delivery: delivery.label,
      payment: payment.label,
    });
    clearCart();
  }

  if (receipt) {
    return (
      <section className="container inner-page receipt" aria-labelledby="receipt-title">
        <span className="receipt-icon"><Check size={30} aria-hidden /></span>
        <h1 id="receipt-title">Pedido confirmado</h1>
        <p role="status">Seu pedido de demonstração foi concluído.</p>
        <dl className="receipt-details">
          <div><dt>Pedido</dt><dd>{receipt.number}</dd></div>
          <div><dt>Status</dt><dd>Pagamento aprovado (simulado)</dd></div>
          <div><dt>Pagamento</dt><dd>{receipt.payment}</dd></div>
          <div><dt>Recebimento</dt><dd>{receipt.delivery}</dd></div>
          <div><dt>Total</dt><dd>{formatPrice(receipt.total)}</dd></div>
        </dl>
        <Link className="button button-primary" href="/catalogo">Voltar ao catálogo</Link>
      </section>
    );
  }

  return (
    <section className="container inner-page">
      <div className="inner-heading">
        <h1>Finalizar pedido</h1>
        <p>Escolha a entrega e a forma de pagamento para simular a compra.</p>
      </div>
      {!ready ? (
        <p className="muted" role="status">Carregando pedido…</p>
      ) : items.length === 0 ? (
        <div className="empty-state cart-empty">
          <h2>Sua sacola está vazia</h2>
          <p>Adicione um doce ao pedido para continuar.</p>
          <Link className="button button-primary" href="/catalogo">Ver catálogo</Link>
        </div>
      ) : (
        <form className="order-layout" onSubmit={finishOrder}>
          <div className="checkout-fields">
            <fieldset className="checkout-fieldset">
              <legend>Como quer receber?</legend>
              {deliveryMethods.map((method) => (
                <label className="checkout-option" key={method.id}>
                  <input type="radio" name="entrega" value={method.id} checked={delivery.id === method.id} onChange={() => setDelivery(method)} />
                  <method.icon size={20} aria-hidden />
                  <span><strong>{method.label}</strong><small>{method.description}</small></span>
                  <span className="option-price">{method.cost === 0 ? "Grátis" : formatPrice(method.cost)}</span>
                </label>
              ))}
            </fieldset>
            <fieldset className="checkout-fieldset">
              <legend>Como quer pagar?</legend>
              {paymentMethods.map((method) => (
                <label className="checkout-option" key={method.id}>
                  <input type="radio" name="pagamento" value={method.id} checked={payment.id === method.id} onChange={() => setPayment(method)} />
                  <method.icon size={20} aria-hidden />
                  <span><strong>{method.label}</strong></span>
                </label>
              ))}
            </fieldset>
            <Link href="/sacola" className="text-link">Voltar para a sacola</Link>
          </div>
          <OrderSummary subtotal={subtotal} delivery={delivery.cost}>
            <button className="button button-primary summary-action" type="submit">Confirmar pedido de teste</button>
          </OrderSummary>
        </form>
      )}
    </section>
  );
}
