import { OrderSize } from "@/types/restaurant";
import { formatCurrency } from "@/utils/whatsapp";

type SizeSelectorProps = {
  sizes: OrderSize[];
  selectedSizeId: string;
  onSelectSize: (sizeId: string) => void;
};

export function SizeSelector({
  sizes,
  selectedSizeId,
  onSelectSize,
}: SizeSelectorProps) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-lg font-semibold">Escolha o tamanho</h2>
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {sizes.map((size) => {
          const isSelected = size.id === selectedSizeId;
          return (
            <button
              key={size.id}
              type="button"
              onClick={() => onSelectSize(size.id)}
              className={`rounded-xl border px-4 py-3 text-left transition ${
                isSelected
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-800 hover:border-slate-400"
              }`}
            >
              <p className="font-semibold">{size.name}</p>
              {size.label ? <p className="text-sm opacity-90">{size.label}</p> : null}
              <p className="mt-1 text-sm">
                {size.priceModifier === 0
                  ? "Sem adicional"
                  : size.priceModifier > 0
                    ? `+ ${formatCurrency(size.priceModifier)}`
                    : `- ${formatCurrency(Math.abs(size.priceModifier))}`}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
