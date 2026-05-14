import { OrderState, Restaurant } from "@/types/restaurant";
import { calculateOrderTotal, formatCurrency } from "@/utils/whatsapp";

type OrderSummaryProps = {
  restaurant: Restaurant;
  orderState: OrderState;
};

export function OrderSummary({ restaurant, orderState }: OrderSummaryProps) {
  const selectedSize = restaurant.sizes.find(
    (size) => size.id === orderState.selectedSizeId,
  );

  const selectedItems = restaurant.categories
    .flatMap((category) => category.items)
    .filter((item) => orderState.selectedItemIds.includes(item.id));

  const selectedPayment = restaurant.paymentMethods.find(
    (method) => method.id === orderState.paymentMethodId,
  );

  const total = calculateOrderTotal(restaurant, orderState);

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <h3 className="text-lg font-semibold">Resumo do pedido</h3>
      <div className="mt-3 space-y-2 text-sm">
        <p>
          <span className="font-medium">Tamanho:</span> {selectedSize?.name ?? "Nao selecionado"}
        </p>
        <div>
          <p className="font-medium">Itens selecionados:</p>
          {selectedItems.length > 0 ? (
            <ul className="mt-1 space-y-1 text-slate-700">
              {selectedItems.map((item) => (
                <li key={item.id}>- {item.name}</li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500">Nenhum item selecionado.</p>
          )}
        </div>
        <p>
          <span className="font-medium">Pagamento:</span> {selectedPayment?.name ?? "Nao selecionado"}
        </p>
        <p>
          <span className="font-medium">Endereco:</span> {orderState.address || "Nao informado"}
        </p>
        <p>
          <span className="font-medium">Observacao:</span> {orderState.notes || "Sem observacoes"}
        </p>
      </div>
      <div className="mt-4 rounded-xl bg-slate-100 p-3">
        <p className="text-sm text-slate-600">Total estimado</p>
        <p className="text-2xl font-bold">{formatCurrency(total)}</p>
      </div>
    </section>
  );
}
