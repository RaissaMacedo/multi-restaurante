import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-bold">Restaurante nao encontrado</h1>
      <p className="mt-2 text-slate-600">Verifique o link ou escolha um restaurante na lista inicial.</p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
      >
        Voltar para inicio
      </Link>
    </main>
  );
}
