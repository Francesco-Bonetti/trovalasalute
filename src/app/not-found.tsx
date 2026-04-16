import Link from "next/link";
import { t } from "@/lib/i18n";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold text-[var(--primary)]">404</h1>
      <p className="text-xl text-[var(--muted-foreground)]">
        {t("common.notFound")}
      </p>
      <Link
        href="/"
        className="mt-4 rounded-lg bg-[var(--primary)] px-6 py-3 text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
      >
        {t("common.backHome")}
      </Link>
    </div>
  );
}
