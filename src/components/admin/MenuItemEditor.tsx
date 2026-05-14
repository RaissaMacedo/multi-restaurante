"use client";

import { useEffect, useState } from "react";
import { MenuItem } from "@/types/restaurant";
import { formatCurrency } from "@/utils/whatsapp";

type MenuItemEditorProps = {
  item: MenuItem;
  isSubmitting: boolean;
  onToggleAvailability: (itemId: string) => Promise<void>;
  onChangeName: (itemId: string, name: string) => Promise<void>;
  onChangePrice: (itemId: string, price: number | null) => Promise<void>;
};

export function MenuItemEditor({
  item,
  isSubmitting,
  onToggleAvailability,
  onChangeName,
  onChangePrice,
}: MenuItemEditorProps) {
  const [draftName, setDraftName] = useState(item.name);
  const [draftPrice, setDraftPrice] = useState<string>(item.basePrice?.toString() ?? "");

  useEffect(() => {
    setDraftName(item.name);
    setDraftPrice(item.basePrice?.toString() ?? "");
  }, [item.name, item.basePrice]);

  const itemPrice = item.basePrice ?? 0;

  return (
    <div
      className={`rounded-xl border p-3 shadow-sm transition ${
        item.isAvailable
          ? "border-emerald-200 bg-emerald-50/70"
          : "border-rose-200 bg-rose-50/60"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`rounded-full px-2 py-1 text-xs font-bold ${
            item.isAvailable
              ? "bg-emerald-100 text-emerald-700"
              : "bg-rose-100 text-rose-700"
          }`}
        >
          {item.isAvailable ? "ATIVO" : "INATIVO"}
        </span>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => onToggleAvailability(item.id)}
          className={`rounded-lg px-3 py-2 text-xs font-semibold text-white disabled:opacity-60 ${
            item.isAvailable ? "bg-rose-600" : "bg-emerald-600"
          }`}
        >
          {item.isAvailable ? "Desativar item" : "Ativar item"}
        </button>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-slate-600">Nome do item</span>
          <input
            value={draftName}
            onChange={(event) => setDraftName(event.target.value)}
            onBlur={() => {
              if (draftName.trim() && draftName !== item.name) {
                void onChangeName(item.id, draftName.trim());
              }
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-slate-900"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-medium text-slate-600">Preco (R$)</span>
          <input
            type="number"
            min={0}
            step="0.5"
            value={draftPrice}
            onChange={(event) => setDraftPrice(event.target.value)}
            onBlur={() => {
              const normalized = draftPrice.trim();
              const nextPrice = normalized === "" ? null : Number(normalized);
              if (!Number.isFinite(nextPrice ?? 0) && nextPrice !== null) {
                return;
              }
              if (nextPrice !== item.basePrice) {
                void onChangePrice(item.id, nextPrice);
              }
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-slate-900"
          />
        </label>
      </div>

      <p className="mt-2 text-xs text-slate-600">
        Preco atual: {item.basePrice === null ? "Sob consulta" : formatCurrency(itemPrice)}
      </p>
    </div>
  );
}
