"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-2xl font-bold">Algo deu errado</h1>
      <p className="mt-2 text-sm text-slate-600">{error.message || "Erro inesperado."}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
      >
        Tentar novamente
      </button>
    </main>
  );
}
