import { Stethoscope, ArrowRight } from "lucide-react";
import { t } from "@/lib/i18n";

export default function NetworkPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[var(--muted)] px-4 py-2 text-sm">
          <Stethoscope className="h-4 w-4 text-[var(--primary)]" />
          <span>{t("network.heroTagline")}</span>
        </div>

        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
          {t("network.title")}
        </h1>
        <p className="mb-8 text-lg text-[var(--muted-foreground)]">
          {t("network.subtitle")}
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90">
            {t("network.ctaSignup")}
            <ArrowRight className="h-4 w-4" />
          </button>
          <button className="rounded-lg border border-[var(--border)] px-6 py-3 font-medium transition-colors hover:bg-[var(--muted)]">
            {t("network.ctaLogin")}
          </button>
        </div>
      </div>
    </main>
  );
}
