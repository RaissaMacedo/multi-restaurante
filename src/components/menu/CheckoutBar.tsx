import { formatCurrency } from "@/utils/whatsapp";

type CheckoutBarProps = {
  total: number;
  onCheckout: () => void;
};

export function CheckoutBar({ total, onCheckout }: CheckoutBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Total estimado</p>
          <p className="text-lg font-bold text-slate-900">{formatCurrency(total)}</p>
        </div>
        <button
          type="button"
          onClick={onCheckout}
          className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Enviar pedido no WhatsApp
        </button>
      </div>
    </div>
  );
}
