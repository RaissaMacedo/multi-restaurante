import { notFound } from "next/navigation";
import { RestaurantMenuPage } from "@/components/menu/RestaurantMenuPage";
import { getRestaurantBySlugService } from "@/lib/services/restaurants.service";

type RestaurantPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export default async function RestaurantPage({ params }: RestaurantPageProps) {
  const { slug } = await params;
  const restaurant = await getRestaurantBySlugService(slug);

  if (!restaurant) {
    notFound();
  }

  return <RestaurantMenuPage restaurant={restaurant} />;
}
