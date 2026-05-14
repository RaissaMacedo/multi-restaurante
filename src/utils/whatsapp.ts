import { OrderState, Restaurant } from "@/types/restaurant";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const getItemPrice = (price: number | null): number => price ?? 0;

export const calculateOrderTotal = (
  restaurant: Restaurant,
  orderState: OrderState,
): number => {
  const selectedSize = restaurant.sizes.find(
    (size) => size.id === orderState.selectedSizeId,
  );

  const selectedItems = restaurant.categories
    .flatMap((category) => category.items)
    .filter((item) => orderState.selectedItemIds.includes(item.id));

  const itemsTotal = selectedItems.reduce(
    (sum, item) => sum + getItemPrice(item.basePrice),
    0,
  );

  return itemsTotal + (selectedSize?.priceModifier ?? 0);
};

export const buildWhatsappMessage = (
  restaurant: Restaurant,
  orderState: OrderState,
): string => {
  const selectedSize = restaurant.sizes.find(
    (size) => size.id === orderState.selectedSizeId,
  );

  const selectedItems = restaurant.categories
    .flatMap((category) => category.items)
    .filter((item) => orderState.selectedItemIds.includes(item.id));

  const paymentMethod = restaurant.paymentMethods.find(
    (method) => method.id === orderState.paymentMethodId,
  );

  const total = calculateOrderTotal(restaurant, orderState);

  const lines = [
    `Ola, ${restaurant.name}! Quero fazer um pedido:`,
    "",
    `Tamanho: ${selectedSize?.name ?? "Nao selecionado"}`,
    "Itens:",
    ...selectedItems.map((item) => {
      const itemPrice = getItemPrice(item.basePrice);
      return `- ${item.name}${itemPrice > 0 ? ` (${currencyFormatter.format(itemPrice)})` : ""}`;
    }),
    "",
    `Observacoes: ${orderState.notes || "Sem observacoes"}`,
    `Endereco: ${orderState.address || "Nao informado"}`,
    `Pagamento: ${paymentMethod?.name ?? "Nao selecionado"}`,
    `Total estimado: ${currencyFormatter.format(total)}`,
  ];

  return lines.join("\n");
};

export const buildWhatsappLink = (phone: string, message: string): string => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
};

export const formatCurrency = (value: number): string =>
  currencyFormatter.format(value);
