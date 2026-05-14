import { MenuCategory } from "@/types/restaurant";
import { AddItemForm } from "@/components/admin/AddItemForm";
import { MenuItemEditor } from "@/components/admin/MenuItemEditor";

type MenuCategoryEditorProps = {
  category: MenuCategory;
  isSubmitting: boolean;
  onAddItem: (
    categoryId: string,
    payload: { name: string; basePrice: number | null },
  ) => Promise<void>;
  onToggleAvailability: (categoryId: string, itemId: string) => Promise<void>;
  onChangeName: (categoryId: string, itemId: string, name: string) => Promise<void>;
  onChangePrice: (
    categoryId: string,
    itemId: string,
    price: number | null,
  ) => Promise<void>;
};

export function MenuCategoryEditor({
  category,
  isSubmitting,
  onAddItem,
  onToggleAvailability,
  onChangeName,
  onChangePrice,
}: MenuCategoryEditorProps) {
  const activeCount = category.items.filter((item) => item.isAvailable).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-900">{category.name}</h3>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {activeCount}/{category.items.length} ativos
        </span>
      </div>

      <div className="mt-3 space-y-2">
        {category.items.map((item) => (
          <MenuItemEditor
            key={item.id}
            item={item}
            isSubmitting={isSubmitting}
            onToggleAvailability={(itemId) => onToggleAvailability(category.id, itemId)}
            onChangeName={(itemId, name) => onChangeName(category.id, itemId, name)}
            onChangePrice={(itemId, price) => onChangePrice(category.id, itemId, price)}
          />
        ))}
      </div>

      <AddItemForm
        isSubmitting={isSubmitting}
        onAddItem={(payload) => onAddItem(category.id, payload)}
      />
    </section>
  );
}
