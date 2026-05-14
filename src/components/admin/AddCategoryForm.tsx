"use client";

import { useState } from "react";

type AddCategoryFormProps = {
  isSubmitting: boolean;
  onAddCategory: (name: string) => Promise<void>;
};

export function AddCategoryForm({ onAddCategory, isSubmitting }: AddCategoryFormProps) {
  const [name, setName] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) {
      return;
    }

    await onAddCategory(name.trim());
    setName("");
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-base font-semibold text-slate-900">Nova categoria</h3>
      <p className="mt-1 text-sm text-slate-600">Organize seu cardapio por grupos.</p>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Ex.: Bebidas"
        className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-900"
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-3 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {isSubmitting ? "Criando categoria..." : "Criar categoria"}
      </button>
    </form>
  );
}
