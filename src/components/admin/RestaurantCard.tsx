"use client";

import Link from "next/link";
import { Restaurant } from "@/types/restaurant";

type RestaurantCardProps = {
  restaurant: Restaurant;
};

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const publicUrl = `/${restaurant.slug}`;

  const handleCopy = async () => {
    const origin = window.location.origin;
    await navigator.clipboard.writeText(`${origin}${publicUrl}`);
    alert("Link copiado com sucesso!");
  };

  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-lg font-semibold">{restaurant.name}</h2>
      <p className="mt-1 text-sm text-slate-600">Slug: /{restaurant.slug}</p>
      <p className="text-sm text-slate-600">WhatsApp: {restaurant.whatsappPhone}</p>

      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Link
          href={`/admin/restaurants/${restaurant.slug}/menu`}
          className="rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-semibold text-white"
        >
          Gerenciar cardapio
        </Link>
        <Link
          href={publicUrl}
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-800"
        >
          Ver cardapio publico
        </Link>
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800"
        >
          Copiar link
        </button>
      </div>
    </article>
  );
}
