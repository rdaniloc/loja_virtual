import { formatPrice } from "@/lib/catalog";

export function OrderSummary({ subtotal, delivery, children }: {
  subtotal: number;
  delivery?: number;
  children?: React.ReactNode;
}) {
  return (
    <aside className="order-summary" aria-labelledby="summary-title">
      <h2 id="summary-title">Resumo do pedido</h2>
      <dl>
        <div><dt>Produtos</dt><dd>{formatPrice(subtotal)}</dd></div>
        {delivery !== undefined && (
          <div><dt>Entrega</dt><dd>{delivery === 0 ? "Grátis" : formatPrice(delivery)}</dd></div>
        )}
        <div className="summary-total"><dt>{delivery === undefined ? "Subtotal" : "Total"}</dt><dd>{formatPrice(subtotal + (delivery ?? 0))}</dd></div>
      </dl>
      {children}
    </aside>
  );
}
