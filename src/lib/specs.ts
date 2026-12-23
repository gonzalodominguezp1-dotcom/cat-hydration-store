import { z } from "zod";

export type Spec = { k: string; v: string };

export function parseSpecs(v: unknown): Spec[] {
  const r = z.array(z.object({ k: z.string(), v: z.string() })).safeParse(v);
  return r.success ? r.data : [];
}
