import { Restaurant } from "@/types/restaurant";

type MenuHeaderProps = {
  restaurant: Restaurant;
};

export function MenuHeader({ restaurant }: MenuHeaderProps) {
  return (
    <header
      className="rounded-2xl p-5 text-white shadow-md"
      style={{ backgroundColor: restaurant.primaryColor }}
    >
      <p className="text-sm font-medium opacity-90">Cardapio Diario</p>
      <h1 className="mt-1 text-2xl font-bold">{restaurant.name}</h1>
      <p className="mt-1 text-sm opacity-90">{restaurant.menuDateLabel}</p>
    </header>
  );
}
