import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { requireUser } from "@/lib/auth/requireUser";

export default async function AdminPage() {
  await requireUser();

  return (
    <main className="mx-auto w-full max-w-3xl space-y-4 px-4 py-4 sm:px-6">
      <AdminHeader
        title="Painel do Restaurante"
        description="Gerencie cardapio, itens do dia e links publicos"
        showLogout
      />

      <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-lg font-semibold">Comecar</h2>
        <p className="mt-1 text-sm text-slate-600">
          Toque no botao abaixo para ver seus restaurantes e editar o cardapio.
        </p>
        <Link
          href="/admin/restaurants"
          className="mt-4 block rounded-xl bg-slate-900 px-4 py-4 text-center text-sm font-semibold text-white"
        >
          Restaurantes
        </Link>
      </section>
    </main>
  );
}
