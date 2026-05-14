import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Database } from "@/types/database";

type MenuCategoryRow = Database["public"]["Tables"]["menu_categories"]["Row"];
type MenuItemRow = Database["public"]["Tables"]["menu_items"]["Row"];
type OrderSizeRow = Database["public"]["Tables"]["order_sizes"]["Row"];
type PaymentMethodRow = Database["public"]["Tables"]["payment_methods"]["Row"];

export async function listMenuCategoriesRepository(
  restaurantId: string,
): Promise<MenuCategoryRow[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("menu_categories")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(`Failed to list menu categories: ${error.message}`);
  }

  return data;
}

export async function listMenuItemsRepository(restaurantId: string): Promise<MenuItemRow[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(`Failed to list menu items: ${error.message}`);
  }

  return data;
}

export async function listOrderSizesRepository(restaurantId: string): Promise<OrderSizeRow[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("order_sizes")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(`Failed to list order sizes: ${error.message}`);
  }

  return data;
}

export async function listPaymentMethodsRepository(
  restaurantId: string,
): Promise<PaymentMethodRow[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("payment_methods")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(`Failed to list payment methods: ${error.message}`);
  }

  return data;
}

export async function updateMenuItemRepository(
  itemId: string,
  restaurantId: string,
  payload: Database["public"]["Tables"]["menu_items"]["Update"],
): Promise<MenuItemRow> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("menu_items")
    .update(payload)
    .eq("id", itemId)
    .eq("restaurant_id", restaurantId)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to update menu item: ${error.message}`);
  }

  return data;
}

export async function createMenuCategoryRepository(
  payload: Database["public"]["Tables"]["menu_categories"]["Insert"],
): Promise<MenuCategoryRow> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("menu_categories")
    .insert(payload)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to create menu category: ${error.message}`);
  }

  return data;
}

export async function createMenuItemRepository(
  payload: Database["public"]["Tables"]["menu_items"]["Insert"],
): Promise<MenuItemRow> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("menu_items")
    .insert(payload)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to create menu item: ${error.message}`);
  }

  return data;
}
