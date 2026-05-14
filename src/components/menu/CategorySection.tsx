import { MenuCategory } from "@/types/restaurant";
import { formatCurrency } from "@/utils/whatsapp";

type CategorySectionProps = {
  category: MenuCategory;
  selectedItemIds: string[];
  onToggleItem: (itemId: string) => void;
};

export function CategorySection({
  category,
  selectedItemIds,
  onToggleItem,
}: CategorySectionProps) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <h3 className="text-lg font-semibold">{category.name}</h3>
      <div className="mt-3 space-y-2">
        {category.items.map((item) => {
          const isSelected = selectedItemIds.includes(item.id);
          const itemPrice = item.basePrice ?? 0;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onToggleItem(item.id)}
              disabled={!item.isAvailable}
              className={`w-full rounded-xl border p-4 text-left transition ${
                isSelected
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-800 hover:border-slate-400"
              } ${!item.isAvailable ? "cursor-not-allowed opacity-50" : ""}`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm font-medium">
                  {item.basePrice === null
                    ? "Preco sob consulta"
                    : itemPrice > 0
                      ? formatCurrency(itemPrice)
                      : "Incluso"}
                </p>
              </div>
              {item.description ? (
                <p className="mt-1 text-sm opacity-90">{item.description}</p>
              ) : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}
