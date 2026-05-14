export type OrderSize = {
  id: string;
  name: string;
  label?: string;
  priceModifier: number;
};

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  basePrice: number | null;
  isAvailable: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

export type PaymentMethod = {
  id: string;
  name: string;
};

export type Restaurant = {
  id: string;
  name: string;
  slug: string;
  whatsappPhone: string;
  primaryColor: string;
  menuDateLabel: string;
  sizes: OrderSize[];
  categories: MenuCategory[];
  paymentMethods: PaymentMethod[];
};

export type OrderState = {
  selectedSizeId: string;
  selectedItemIds: string[];
  notes: string;
  address: string;
  paymentMethodId: string;
};
