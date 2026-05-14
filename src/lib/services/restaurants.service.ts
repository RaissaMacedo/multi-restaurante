import {
  createMenuCategoryRepository,
  createMenuItemRepository,
  listMenuCategoriesRepository,
  listMenuItemsRepository,
  listOrderSizesRepository,
  listPaymentMethodsRepository,
  updateMenuItemRepository,
} from "@/lib/repositories/menu.repository";
import {
  findRestaurantBySlugAndIdsRepository,
  findRestaurantBySlugRepository,
  listRestaurantsByIdsRepository,
  listRestaurantsRepository,
} from "@/lib/repositories/restaurants.repository";
import { listRestaurantUsersByUserRepository } from "@/lib/repositories/restaurantUsersRepository";
import {
  MenuCategory,
  MenuItem,
  OrderSize,
  PaymentMethod,
  Restaurant,
} from "@/types/restaurant";

const mapMenuItem = (item: {
  id: string;
  name: string;
  description: string | null;
  base_price: number | null;
  is_available: boolean;
}): MenuItem => ({
  id: item.id,
  name: item.name,
  description: item.description ?? undefined,
  basePrice: item.base_price,
  isAvailable: item.is_available,
});

const mapOrderSize = (size: {
  id: string;
  name: string;
  label: string | null;
  price_modifier: number;
}): OrderSize => ({
  id: size.id,
  name: size.name,
  label: size.label ?? undefined,
  priceModifier: size.price_modifier,
});

const mapPaymentMethod = (method: { id: string; name: string }): PaymentMethod => ({
  id: method.id,
  name: method.name,
});

const mapRestaurantBase = (restaurant: {
  id: string;
  name: string;
  slug: string;
  whatsapp_phone: string;
  primary_color: string;
  menu_date_label: string;
}): Omit<Restaurant, "categories" | "sizes" | "paymentMethods"> => ({
  id: restaurant.id,
  name: restaurant.name,
  slug: restaurant.slug,
  whatsappPhone: restaurant.whatsapp_phone,
  primaryColor: restaurant.primary_color,
  menuDateLabel: restaurant.menu_date_label,
});

async function hydrateRestaurant(restaurant: {
  id: string;
  name: string;
  slug: string;
  whatsapp_phone: string;
  primary_color: string;
  menu_date_label: string;
}): Promise<Restaurant> {
  const [categoriesRows, itemsRows, sizesRows, paymentRows] = await Promise.all([
    listMenuCategoriesRepository(restaurant.id),
    listMenuItemsRepository(restaurant.id),
    listOrderSizesRepository(restaurant.id),
    listPaymentMethodsRepository(restaurant.id),
  ]);

  const categories: MenuCategory[] = categoriesRows.map((category) => ({
    id: category.id,
    name: category.name,
    items: itemsRows
      .filter((item) => item.category_id === category.id)
      .map((item) => mapMenuItem(item)),
  }));

  const sizes: OrderSize[] = sizesRows.map((size) => mapOrderSize(size));
  const paymentMethods: PaymentMethod[] = paymentRows.map((method) =>
    mapPaymentMethod(method),
  );

  return {
    ...mapRestaurantBase(restaurant),
    categories,
    sizes,
    paymentMethods,
  };
}

export async function listRestaurantsService(): Promise<Restaurant[]> {
  const restaurants = await listRestaurantsRepository();

  return restaurants.map((restaurant) => ({
    ...mapRestaurantBase(restaurant),
    categories: [],
    sizes: [],
    paymentMethods: [],
  }));
}

export async function listRestaurantsForUserService(userId: string): Promise<Restaurant[]> {
  const links = await listRestaurantUsersByUserRepository(userId);
  const restaurantIds = links.map((link) => link.restaurant_id);

  const restaurants = await listRestaurantsByIdsRepository(restaurantIds);

  return restaurants.map((restaurant) => ({
    ...mapRestaurantBase(restaurant),
    categories: [],
    sizes: [],
    paymentMethods: [],
  }));
}

export async function getRestaurantBySlugService(slug: string): Promise<Restaurant | null> {
  const restaurant = await findRestaurantBySlugRepository(slug);
  if (!restaurant) {
    return null;
  }

  return hydrateRestaurant(restaurant);
}

export async function getOwnedRestaurantBySlugService(
  userId: string,
  slug: string,
): Promise<Restaurant | null> {
  const links = await listRestaurantUsersByUserRepository(userId);
  const restaurantIds = links.map((link) => link.restaurant_id);

  const restaurant = await findRestaurantBySlugAndIdsRepository(slug, restaurantIds);
  if (!restaurant) {
    return null;
  }

  return hydrateRestaurant(restaurant);
}

export async function listCategoriesService(restaurantId: string): Promise<MenuCategory[]> {
  const [categoriesRows, itemsRows] = await Promise.all([
    listMenuCategoriesRepository(restaurantId),
    listMenuItemsRepository(restaurantId),
  ]);

  return categoriesRows.map((category) => ({
    id: category.id,
    name: category.name,
    items: itemsRows
      .filter((item) => item.category_id === category.id)
      .map((item) => mapMenuItem(item)),
  }));
}

export async function listItemsService(restaurantId: string): Promise<MenuItem[]> {
  const items = await listMenuItemsRepository(restaurantId);
  return items.map((item) => mapMenuItem(item));
}

export async function updateItemService(
  restaurantId: string,
  itemId: string,
  payload: { name?: string; basePrice?: number | null; isAvailable?: boolean },
): Promise<MenuItem> {
  const updated = await updateMenuItemRepository(itemId, restaurantId, {
    name: payload.name,
    base_price: payload.basePrice,
    is_available: payload.isAvailable,
  });

  return mapMenuItem(updated);
}

export async function createCategoryService(
  restaurantId: string,
  payload: { name: string; sortOrder?: number },
): Promise<MenuCategory> {
  const created = await createMenuCategoryRepository({
    restaurant_id: restaurantId,
    name: payload.name,
    sort_order: payload.sortOrder ?? 0,
  });

  return {
    id: created.id,
    name: created.name,
    items: [],
  };
}

export async function createItemService(
  restaurantId: string,
  payload: {
    categoryId: string;
    name: string;
    basePrice?: number | null;
    isAvailable?: boolean;
    sortOrder?: number;
  },
): Promise<MenuItem> {
  const created = await createMenuItemRepository({
    restaurant_id: restaurantId,
    category_id: payload.categoryId,
    name: payload.name,
    base_price: payload.basePrice ?? null,
    is_available: payload.isAvailable ?? true,
    sort_order: payload.sortOrder ?? 0,
  });

  return mapMenuItem(created);
}
