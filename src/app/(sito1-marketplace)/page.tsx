import { Search } from "lucide-react";
import { t } from "@/lib/i18n";

export default function MarketplacePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
          {t("marketplace.title")}
        </h1>
        <p className="mb-8 text-lg text-[var(--muted-foreground)]">
          {t("marketplace.subtitle")}
        </p>

        {/* Search bar placeholder */}
        <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--muted)] p-2">
          <div className="flex flex-1 items-center gap-2 rounded-lg bg-[var(--background)] px-4 py-3">
            <Search className="h-5 w-5 text-[var(--muted-foreground)]" />
            <span className="text-[var(--muted-foreground)]">
              {t("marketplace.searchPlaceholder")}
            </span>
          </div>
          <button className="rounded-lg bg-[var(--primary)] px-6 py-3 font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90">
            {t("marketplace.searchButton")}
          </button>
        </div>

        <p className="mt-12 text-sm text-[var(--muted-foreground)]">
          {t("marketplace.heroTagline")}
        </p>
      </div>
    </main>
  );
}
