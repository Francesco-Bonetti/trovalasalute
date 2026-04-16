import en from "./en";

// Simple i18n wrapper — returns English strings for now.
// When the project is stable, add locale detection and other language files.

type NestedKeyOf<T> = T extends string
  ? ""
  : {
      [K in keyof T & string]: T[K] extends string
        ? K
        : `${K}.${NestedKeyOf<T[K]>}`;
    }[keyof T & string];

type TranslationPath = NestedKeyOf<typeof en>;

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const keys = path.split(".");
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === "object" && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path; // fallback: return the key itself
    }
  }
  return typeof current === "string" ? current : path;
}

export function t(path: TranslationPath): string {
  return getNestedValue(en as unknown as Record<string, unknown>, path);
}

export default t;
