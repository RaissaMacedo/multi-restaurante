import Link from "next/link";

type AdminHeaderProps = {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  showLogout?: boolean;
};

export function AdminHeader({
  title,
  description,
  backHref,
  backLabel = "Voltar",
  showLogout = false,
}: AdminHeaderProps) {
  return (
    <header className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 p-5 text-white shadow-lg">
      <div className="mb-3 flex items-center justify-between gap-2">
        {backHref ? (
          <Link
            href={backHref}
            className="inline-flex items-center rounded-full border border-white/25 px-3 py-1 text-xs font-semibold text-slate-100"
          >
            {backLabel}
          </Link>
        ) : (
          <span />
        )}

        {showLogout ? (
          <form action="/auth/logout" method="post">
            <button
              type="submit"
              className="inline-flex items-center rounded-full border border-white/25 px-3 py-1 text-xs font-semibold text-slate-100"
            >
              Sair
            </button>
          </form>
        ) : null}
      </div>

      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      {description ? <p className="mt-1 text-sm text-slate-200">{description}</p> : null}
    </header>
  );
}
