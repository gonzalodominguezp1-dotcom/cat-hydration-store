import Link from "next/link";
import { STORES, isStoreKey, type StoreKey } from "@/lib/stores";

/** Admin store picker (?store=...). Defaults to the first store with content. */
export function pickAdminStore(raw: string | string[] | undefined, fallback: StoreKey): StoreKey {
  const v = Array.isArray(raw) ? raw[0] : raw;
  return isStoreKey(v) ? v : fallback;
}

export function StoreTabs({ path, current, counts }: { path: string; current: StoreKey; counts?: Partial<Record<StoreKey, number>> }) {
  return (
    <div className="flex flex-wrap gap-2 text-sm">
      {Object.values(STORES).map((s) => (
        <Link
          key={s.key}
          href={`${path}?store=${s.key}`}
          className={`rounded-full border px-3 py-1 ${s.key === current ? "border-accent bg-accent text-white" : "border-border bg-white"}`}
        >
          {s.name}
          {counts?.[s.key] !== undefined && <span className="ml-1 opacity-70">({counts[s.key]})</span>}
        </Link>
      ))}
    </div>
  );
}

export function storeName(key: string) {
  return isStoreKey(key) ? STORES[key].name : key;
}
