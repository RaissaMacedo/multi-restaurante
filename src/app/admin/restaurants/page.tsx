import { AdminHeader } from "@/components/admin/AdminHeader";
import { RestaurantCard } from "@/components/admin/RestaurantCard";
import { requireUser } from "@/lib/auth/requireUser";
import { listRestaurantsForUserService } from "@/lib/services/restaurants.service";

export const dynamic = "force-dynamic";

export default async function AdminRestaurantsPage() {
  const user = await requireUser();
  const restaurants = await listRestaurantsForUserService(user.id);

  return (
    <main className="mx-auto w-full max-w-4xl space-y-4 px-4 py-4 sm:px-6">
      <AdminHeader
        title="Restaurantes"
        description="Escolha um restaurante para gerenciar o cardapio"
        backHref="/admin"
        backLabel="Voltar ao painel"
        showLogout
      />

      {restaurants.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-600">
          Sua conta ainda nao esta vinculada a nenhum restaurante.
        </section>
      ) : (
        <div className="space-y-3">
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      )}
    </main>
  );
}
