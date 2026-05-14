import { notFound } from "next/navigation";
import { RestaurantMenuAdmin } from "@/components/admin/RestaurantMenuAdmin";
import { requireUser } from "@/lib/auth/requireUser";
import { getOwnedRestaurantBySlugService } from "@/lib/services/restaurants.service";

type AdminRestaurantMenuPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export default async function AdminRestaurantMenuPage({
  params,
}: AdminRestaurantMenuPageProps) {
  const user = await requireUser();
  const { slug } = await params;
  const restaurant = await getOwnedRestaurantBySlugService(user.id, slug);

  if (!restaurant) {
    notFound();
  }

  return <RestaurantMenuAdmin restaurant={restaurant} />;
}
