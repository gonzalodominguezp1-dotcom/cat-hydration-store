import { expect, test } from "@playwright/test";

/**
 * Full purchase in test mode: simulated payment gateway + simulated supplier.
 * Requires the app (`pnpm build && pnpm start`) with seeded data and synced
 * stock, and the worker (`pnpm worker`) running.
 */
test("customer buys the featured product and the order reaches the supplier", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await page.getByRole("link", { name: "Ver el masajeador" }).first().click();
  await page.getByRole("button", { name: "Añadir al carrito" }).click();
  await page.getByRole("link", { name: "Ir al carrito" }).click();

  await expect(page.getByText("Total (IVA incluido)")).toBeVisible();
  await expect(page.getByText("43,85")).toBeVisible();

  await page.getByPlaceholder("Email").fill("e2e@example.com");
  await page.getByPlaceholder("Nombre y apellidos").fill("Cliente E2E");
  await page.getByPlaceholder("Dirección").fill("Calle Prueba 1");
  await page.getByPlaceholder("Código postal").fill("28001");
  await page.getByPlaceholder("Ciudad").fill("Madrid");
  await page.locator('input[name="acceptTerms"]').check();
  await page.getByRole("button", { name: /Pagar/ }).click();

  await expect(page.getByRole("heading", { name: "Esperando confirmación del pago" })).toBeVisible();
  await page.getByRole("button", { name: "Simular pago correcto" }).click();
  await expect(page.getByRole("heading", { name: "Pago confirmado" })).toBeVisible();

  // The worker sends the order to the (simulated) supplier.
  await expect(async () => {
    await page.reload();
    await expect(page.getByRole("heading", { name: "En preparación" })).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 20_000 });
});

test("admin area requires login", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
  await page.getByPlaceholder("Email").fill(process.env.ADMIN_EMAIL ?? "admin@example.com");
  await page.getByPlaceholder("Contraseña").fill(process.env.ADMIN_PASSWORD ?? "dev-password-123456");
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page.getByText("Ventas · últimos 30 días")).toBeVisible();
  await page.goto("/admin/finanzas");
  await expect(page.getByText("ROAS de equilibrio (con IVA)")).toBeVisible();
  await page.goto("/admin/escaparate");
  await expect(page.getByRole("heading", { name: "Escaparate: producto principal" })).toBeVisible();
  await page.goto("/admin/tendencias");
  await expect(page.getByText("Recomendación:")).toBeVisible();
});

/** Same app, another store front: chosen by host name (prauverde.localhost = tienda.prauverde.es). */
test("Prau Verde store shows its own catalogue and completes a purchase", async ({ page, baseURL }) => {
  const url = new URL(baseURL ?? "http://localhost:3000");
  url.hostname = "prauverde.localhost";
  const prau = url.origin;

  await page.goto(`${prau}/`);
  await expect(page.locator("html")).toHaveAttribute("data-store", "prauverde");
  await expect(page.getByRole("link", { name: /Volver a prauverde\.es/ })).toBeVisible();
  await page.goto(`${prau}/productos`);
  await expect(page.getByText("Tijera de podar bypass")).toBeVisible();
  await expect(page.getByText("Masajeador cervical")).toHaveCount(0);
  const other = await page.goto(`${prau}/productos/masajeador-cervical-calor`);
  expect(other?.status()).toBe(404);

  await page.goto(`${prau}/productos/tijera-podar-bypass`);
  await page.getByRole("button", { name: "Añadir al carrito" }).click();
  await page.getByRole("link", { name: "Ir al carrito" }).click();
  await expect(page.getByText("Total (IVA incluido)")).toBeVisible();
  await page.getByPlaceholder("Email").fill("e2e-prau@example.com");
  await page.getByPlaceholder("Nombre y apellidos").fill("Cliente Prau");
  await page.getByPlaceholder("Dirección").fill("Calle del Agua 1");
  await page.getByPlaceholder("Código postal").fill("33300");
  await page.getByPlaceholder("Ciudad").fill("Villaviciosa");
  await page.locator('input[name="acceptTerms"]').check();
  await page.getByRole("button", { name: /Pagar/ }).click();
  await page.getByRole("button", { name: "Simular pago correcto" }).click();
  await expect(page.getByRole("heading", { name: "Pago confirmado" })).toBeVisible();
});

test("AsturTech shop: categories, search, filters and installation offer", async ({ page, baseURL }) => {
  const url = new URL(baseURL ?? "http://localhost:3000");
  url.hostname = "asturtech.localhost";
  const at = url.origin;

  await page.goto(`${at}/`);
  await expect(page.getByRole("heading", { name: "Categorías" })).toBeVisible();
  await expect(page.getByText("Tienda en pruebas")).toBeVisible();

  await page.goto(`${at}/productos?categoria=perifericos`);
  await expect(page.getByRole("heading", { level: 1, name: "Periféricos" })).toBeVisible();
  await expect(page.getByText("Logitech MX Master 3S")).toBeVisible();
  await expect(page.getByText("TP-Link Deco X10")).toHaveCount(0);

  // Search (accents and case don't matter) and brand filter.
  await page.goto(`${at}/productos?q=ROUTER`);
  await expect(page.getByText("TP-Link Archer AX55")).toBeVisible();
  await page.goto(`${at}/productos?categoria=monitores&marca=LG`);
  await expect(page.getByRole("article")).toHaveCount(2);

  // Retired products are gone.
  expect((await page.goto(`${at}/productos/ssd-externo-1tb`))?.status()).toBe(404);

  await page.goto(`${at}/productos/tp-link-deco-x10-2-pack`);
  await expect(page.getByRole("link", { name: "Pedir precio con instalación" })).toHaveAttribute("href", /wa\.me\/34667271021/);
  await page.getByRole("button", { name: "Añadir al carrito", exact: true }).click();
  await page.getByRole("link", { name: "Ir al carrito" }).click();
  await expect(page.getByText("TP-Link Deco X10 (2 unidades) – Unidad")).toBeVisible();

  await page.goto(`${at}/productos/logitech-mx-master-3s`);
  await expect(page.getByRole("link", { name: "Pedir precio con instalación" })).toHaveCount(0);
});
