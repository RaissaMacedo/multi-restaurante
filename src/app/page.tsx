import Link from "next/link";
import { listRestaurantsService } from "@/lib/services/restaurants.service";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const restaurants = await listRestaurantsService();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col p-6">
      <h1 className="text-2xl font-bold">Multi-Restaurante MVP</h1>
      <p className="mt-2 text-slate-600">Escolha um restaurante para abrir o cardapio publico.</p>

      {restaurants.length === 0 ? (
        <section className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-600">
          Nenhum restaurante cadastrado no banco ainda.
        </section>
      ) : (
        <ul className="mt-6 space-y-3">
          {restaurants.map((restaurant) => (
            <li key={restaurant.id}>
              <Link
                href={`/${restaurant.slug}`}
                className="block rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:ring-slate-300"
              >
                <p className="font-semibold">{restaurant.name}</p>
                <p className="text-sm text-slate-500">/{restaurant.slug}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
