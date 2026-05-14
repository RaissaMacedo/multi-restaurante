import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Database } from "@/types/database";

type RestaurantRow = Database["public"]["Tables"]["restaurants"]["Row"];

export async function listRestaurantsRepository(): Promise<RestaurantRow[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("restaurants")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Failed to list restaurants: ${error.message}`);
  }

  return data;
}

export async function listRestaurantsByIdsRepository(
  restaurantIds: string[],
): Promise<RestaurantRow[]> {
  if (restaurantIds.length === 0) {
    return [];
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("restaurants")
    .select("*")
    .in("id", restaurantIds)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Failed to list restaurants by ids: ${error.message}`);
  }

  return data;
}

export async function findRestaurantBySlugRepository(slug: string): Promise<RestaurantRow | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("restaurants")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch restaurant by slug: ${error.message}`);
  }

  return data;
}

export async function findRestaurantBySlugAndIdsRepository(
  slug: string,
  restaurantIds: string[],
): Promise<RestaurantRow | null> {
  if (restaurantIds.length === 0) {
    return null;
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("restaurants")
    .select("*")
    .eq("slug", slug)
    .in("id", restaurantIds)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch scoped restaurant by slug: ${error.message}`);
  }

  return data;
}
