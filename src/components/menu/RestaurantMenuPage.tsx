"use client";

import { useMemo, useState } from "react";
import { Restaurant, OrderState } from "@/types/restaurant";
import { CategorySection } from "@/components/menu/CategorySection";
import { CheckoutBar } from "@/components/menu/CheckoutBar";
import { MenuHeader } from "@/components/menu/MenuHeader";
import { OrderSummary } from "@/components/menu/OrderSummary";
import { SizeSelector } from "@/components/menu/SizeSelector";
import {
  buildWhatsappLink,
  buildWhatsappMessage,
  calculateOrderTotal,
} from "@/utils/whatsapp";

type RestaurantMenuPageProps = {
  restaurant: Restaurant;
};

export function RestaurantMenuPage({ restaurant }: RestaurantMenuPageProps) {
  const [orderState, setOrderState] = useState<OrderState>({
    selectedSizeId: restaurant.sizes[0]?.id ?? "",
    selectedItemIds: [],
    notes: "",
    address: "",
    paymentMethodId: restaurant.paymentMethods[0]?.id ?? "",
  });

  const total = useMemo(
    () => calculateOrderTotal(restaurant, orderState),
    [restaurant, orderState],
  );

  const hasMenuData = restaurant.categories.length > 0;

  const handleToggleItem = (itemId: string) => {
    setOrderState((prev) => {
      const exists = prev.selectedItemIds.includes(itemId);
      return {
        ...prev,
        selectedItemIds: exists
          ? prev.selectedItemIds.filter((id) => id !== itemId)
          : [...prev.selectedItemIds, itemId],
      };
    });
  };

  const handleCheckout = () => {
    const message = buildWhatsappMessage(restaurant, orderState);
    const whatsappLink = buildWhatsappLink(restaurant.whatsappPhone, message);
    window.open(whatsappLink, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-32 pt-4 sm:px-6">
      <div className="space-y-4">
        <MenuHeader restaurant={restaurant} />

        {restaurant.sizes.length > 0 ? (
          <SizeSelector
            sizes={restaurant.sizes}
            selectedSizeId={orderState.selectedSizeId}
            onSelectSize={(sizeId) =>
              setOrderState((prev) => ({ ...prev, selectedSizeId: sizeId }))
            }
          />
        ) : null}

        {!hasMenuData ? (
          <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-slate-600">
            Cardapio ainda nao foi configurado para hoje.
          </section>
        ) : (
          restaurant.categories.map((category) => (
            <CategorySection
              key={category.id}
              category={category}
              selectedItemIds={orderState.selectedItemIds}
              onToggleItem={handleToggleItem}
            />
          ))
        )}

        <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-lg font-semibold">Detalhes da entrega</h3>
          <div className="mt-3 space-y-3">
            <div>
              <label htmlFor="address" className="mb-1 block text-sm font-medium text-slate-700">
                Endereco
              </label>
              <input
                id="address"
                value={orderState.address}
                onChange={(event) =>
                  setOrderState((prev) => ({ ...prev, address: event.target.value }))
                }
                placeholder="Rua, numero, bairro"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none ring-0 transition focus:border-slate-900"
              />
            </div>

            <div>
              <label htmlFor="notes" className="mb-1 block text-sm font-medium text-slate-700">
                Observacao
              </label>
              <textarea
                id="notes"
                value={orderState.notes}
                onChange={(event) =>
                  setOrderState((prev) => ({ ...prev, notes: event.target.value }))
                }
                placeholder="Ex.: sem cebola, pouco sal..."
                rows={3}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
              />
            </div>

            <div>
              <label htmlFor="payment" className="mb-1 block text-sm font-medium text-slate-700">
                Forma de pagamento
              </label>
              <select
                id="payment"
                value={orderState.paymentMethodId}
                onChange={(event) =>
                  setOrderState((prev) => ({ ...prev, paymentMethodId: event.target.value }))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-slate-900"
              >
                {restaurant.paymentMethods.length === 0 ? (
                  <option value="">Sem formas cadastradas</option>
                ) : (
                  restaurant.paymentMethods.map((method) => (
                    <option key={method.id} value={method.id}>
                      {method.name}
                    </option>
                  ))
                )}
              </select>
            </div>
          </div>
        </section>

        <OrderSummary restaurant={restaurant} orderState={orderState} />
      </div>

      <CheckoutBar total={total} onCheckout={handleCheckout} />
    </main>
  );
}
