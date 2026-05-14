"use client";

import { useState } from "react";

type AddItemFormProps = {
  isSubmitting: boolean;
  onAddItem: (payload: { name: string; basePrice: number | null }) => Promise<void>;
};

export function AddItemForm({ onAddItem, isSubmitting }: AddItemFormProps) {
  const [name, setName] = useState("");
  const [basePrice, setBasePrice] = useState<string>("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) {
      return;
    }

    const parsed = basePrice.trim() === "" ? null : Number(basePrice);

    await onAddItem({
      name: name.trim(),
      basePrice: parsed !== null && Number.isFinite(parsed) ? parsed : null,
    });

    setName("");
    setBasePrice("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3">
      <p className="text-sm font-semibold text-slate-700">Adicionar item nesta categoria</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Nome do item"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-slate-900"
        />
        <input
          type="number"
          min={0}
          step="0.5"
          value={basePrice}
          onChange={(event) => setBasePrice(event.target.value)}
          placeholder="Preco (opcional)"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-slate-900"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 w-full rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {isSubmitting ? "Adicionando item..." : "Adicionar item"}
      </button>
    </form>
  );
}
