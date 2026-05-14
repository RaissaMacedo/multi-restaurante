import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Database } from "@/types/database";

type RestaurantUserRow = Database["public"]["Tables"]["restaurant_users"]["Row"];

export async function listRestaurantUsersByUserRepository(
  userId: string,
): Promise<RestaurantUserRow[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("restaurant_users")
    .select("*")
    .eq("user_id", userId);

  if (error) {
    throw new Error(`Failed to list restaurant_users: ${error.message}`);
  }

  return data;
}

export async function isUserLinkedToRestaurantRepository(
  userId: string,
  restaurantId: string,
): Promise<boolean> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("restaurant_users")
    .select("id")
    .eq("user_id", userId)
    .eq("restaurant_id", restaurantId)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to validate restaurant user link: ${error.message}`);
  }

  return Boolean(data);
}
