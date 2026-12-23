import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { quoteCart } from "@/server/checkout/quote";
import { getCurrentStore } from "@/server/storefront/current-store";

export async function POST(req: Request) {
  try {
    return NextResponse.json(await quoteCart(await req.json(), (await getCurrentStore()).key));
  } catch (e) {
    if (e instanceof ZodError || e instanceof SyntaxError) return NextResponse.json({ error: "Solicitud no válida" }, { status: 400 });
    throw e;
  }
}
