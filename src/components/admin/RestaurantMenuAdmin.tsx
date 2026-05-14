"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AddCategoryForm } from "@/components/admin/AddCategoryForm";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { MenuCategoryEditor } from "@/components/admin/MenuCategoryEditor";
import { Restaurant } from "@/types/restaurant";

type RestaurantMenuAdminProps = {
  restaurant: Restaurant;
};

async function requestJson<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const response = await fetch(input, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  const payload = (await response.json()) as { data?: T; error?: string };

  if (!response.ok || !payload.data) {
    throw new Error(payload.error ?? "Nao foi possivel concluir a operacao.");
  }

  return payload.data;
}

export function RestaurantMenuAdmin({ restaurant }: RestaurantMenuAdminProps) {
  const [categories, setCategories] = useState(restaurant.categories);
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalItems = useMemo(
    () => categories.reduce((sum, category) => sum + category.items.length, 0),
    [categories],
  );

  const activeItems = useMemo(
    () =>
      categories.reduce(
        (sum, category) => sum + category.items.filter((item) => item.isAvailable).length,
        0,
      ),
    [categories],
  );

  const withMutation = async (callback: () => Promise<void>) => {
    try {
      setIsSubmitting(true);
      setErrorMessage("");
      await callback();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Erro inesperado.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddCategory = async (name: string) => {
    await withMutation(async () => {
      const created = await requestJson<{ id: string; name: string }>(
        `/api/admin/restaurants/${restaurant.slug}/categories`,
        {
          method: "POST",
          body: JSON.stringify({ name }),
        },
      );

      setCategories((prev) => [...prev, { id: created.id, name: created.name, items: [] }]);
      setFeedbackMessage("Categoria criada com sucesso.");
    });
  };

  const handleAddItem = async (
    categoryId: string,
    payload: { name: string; basePrice: number | null },
  ) => {
    await withMutation(async () => {
      const created = await requestJson<{
        id: string;
        name: string;
        basePrice: number | null;
        description?: string;
        isAvailable: boolean;
      }>(`/api/admin/restaurants/${restaurant.slug}/items`, {
        method: "POST",
        body: JSON.stringify({
          categoryId,
          name: payload.name,
          basePrice: payload.basePrice,
        }),
      });

      setCategories((prev) =>
        prev.map((category) =>
          category.id === categoryId
            ? {
                ...category,
                items: [
                  ...category.items,
                  {
                    id: created.id,
                    name: created.name,
                    basePrice: created.basePrice,
                    description: created.description,
                    isAvailable: created.isAvailable,
                  },
                ],
              }
            : category,
        ),
      );

      setFeedbackMessage("Item criado com sucesso.");
    });
  };

  const handleToggleAvailability = async (categoryId: string, itemId: string) => {
    const currentItem = categories
      .find((category) => category.id === categoryId)
      ?.items.find((item) => item.id === itemId);

    if (!currentItem) {
      return;
    }

    await withMutation(async () => {
      const updated = await requestJson<{ isAvailable: boolean }>(
        `/api/admin/restaurants/${restaurant.slug}/items/${itemId}`,
        {
          method: "PATCH",
          body: JSON.stringify({ isAvailable: !currentItem.isAvailable }),
        },
      );

      setCategories((prev) =>
        prev.map((category) =>
          category.id === categoryId
            ? {
                ...category,
                items: category.items.map((item) =>
                  item.id === itemId ? { ...item, isAvailable: updated.isAvailable } : item,
                ),
              }
            : category,
        ),
      );
    });
  };

  const handleChangeName = async (categoryId: string, itemId: string, name: string) => {
    await withMutation(async () => {
      const updated = await requestJson<{ name: string }>(
        `/api/admin/restaurants/${restaurant.slug}/items/${itemId}`,
        {
          method: "PATCH",
          body: JSON.stringify({ name }),
        },
      );

      setCategories((prev) =>
        prev.map((category) =>
          category.id === categoryId
            ? {
                ...category,
                items: category.items.map((item) =>
                  item.id === itemId ? { ...item, name: updated.name } : item,
                ),
              }
            : category,
        ),
      );
    });
  };

  const handleChangePrice = async (
    categoryId: string,
    itemId: string,
    price: number | null,
  ) => {
    await withMutation(async () => {
      const updated = await requestJson<{ basePrice: number | null }>(
        `/api/admin/restaurants/${restaurant.slug}/items/${itemId}`,
        {
          method: "PATCH",
          body: JSON.stringify({ basePrice: price }),
        },
      );

      setCategories((prev) =>
        prev.map((category) =>
          category.id === categoryId
            ? {
                ...category,
                items: category.items.map((item) =>
                  item.id === itemId ? { ...item, basePrice: updated.basePrice } : item,
                ),
              }
            : category,
        ),
      );
    });
  };

  const handlePublish = () => {
    setFeedbackMessage("Cardapio publicado com sucesso.");
    window.setTimeout(() => setFeedbackMessage(""), 2500);
  };

  return (
    <main className="mx-auto w-full max-w-4xl space-y-4 px-4 py-4 pb-28 sm:px-6 sm:pb-8">
      <AdminHeader
        title="Gerenciar cardapio"
        description="Ative, edite e organize os itens do dia rapidamente"
        backHref="/admin/restaurants"
        backLabel="Voltar para restaurantes"
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-sm text-slate-600">Restaurante</p>
        <h2 className="text-xl font-bold text-slate-900">{restaurant.name}</h2>
        <p className="text-sm text-slate-600">/{restaurant.slug}</p>
        <p className="text-sm text-slate-600">WhatsApp: {restaurant.whatsappPhone}</p>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-slate-100 p-3">
            <p className="text-xs font-medium text-slate-500">Categorias</p>
            <p className="text-lg font-bold text-slate-900">{categories.length}</p>
          </div>
          <div className="rounded-xl bg-slate-100 p-3">
            <p className="text-xs font-medium text-slate-500">Itens ativos</p>
            <p className="text-lg font-bold text-slate-900">
              {activeItems}/{totalItems}
            </p>
          </div>
        </div>
      </section>

      <AddCategoryForm onAddCategory={handleAddCategory} isSubmitting={isSubmitting} />

      {categories.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-slate-600">
          Nenhuma categoria cadastrada. Crie a primeira categoria para iniciar seu cardapio.
        </section>
      ) : (
        <div className="space-y-3">
          {categories.map((category) => (
            <MenuCategoryEditor
              key={category.id}
              category={category}
              isSubmitting={isSubmitting}
              onAddItem={handleAddItem}
              onToggleAvailability={handleToggleAvailability}
              onChangeName={handleChangeName}
              onChangePrice={handleChangePrice}
            />
          ))}
        </div>
      )}

      {feedbackMessage ? (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          {feedbackMessage}
        </p>
      ) : null}

      {errorMessage ? (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {errorMessage}
        </p>
      ) : null}

      <section className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur sm:static sm:border-0 sm:bg-transparent sm:p-0">
        <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={handlePublish}
            className="rounded-xl bg-emerald-600 px-4 py-4 text-sm font-semibold text-white shadow-sm"
          >
            Publicar cardapio
          </button>
          <Link
            href={`/${restaurant.slug}`}
            className="rounded-xl border border-slate-300 bg-white px-4 py-4 text-center text-sm font-semibold text-slate-800"
          >
            Ver pagina publica
          </Link>
        </div>
      </section>
    </main>
  );
}
