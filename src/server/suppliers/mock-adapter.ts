import { REFERENCE_CATALOG, referenceSupplierTerms } from "./reference-catalog";
import type {
  SupplierAdapter,
  SupplierOrderRequest,
  SupplierOrderResult,
  SupplierProduct,
  SupplierStock,
  TrackingInfo,
} from "./types";

/**
 * SIMULATION adapter. It does not contact any real supplier and its catalogue,
 * costs and stock are placeholders (ESTIMATES from MARKET_RESEARCH.md), not
 * quotes. It exists so the full order flow can be developed and tested.
 */
export class MockSupplierAdapter implements SupplierAdapter {
  readonly key = "mock";
  readonly simulated = true;

  private orders = new Map<string, { externalId: string; createdAt: number }>();
  private catalog: SupplierProduct[] = [
    { supplierSku: "SIM-FOUNTAIN-25", name: "[SIMULADO] Fuente acero 2,5 l", costCents: 1300, shippingCents: 600, stock: 120 },
    { supplierSku: "SIM-FILTER-6", name: "[SIMULADO] Filtros recambio x6", costCents: 400, shippingCents: 0, stock: 500 },
    { supplierSku: "SIM-BRUSH", name: "[SIMULADO] Cepillo limpieza bomba", costCents: 150, shippingCents: 0, stock: 300 },
    { supplierSku: "SIM-NECK-HEAT", name: "[SIMULADO] Masajeador cervical con calor", costCents: 1500, shippingCents: 450, stock: 200 },
    { supplierSku: "SIM-PUSHUP-BOARD", name: "[SIMULADO] Tabla de flexiones plegable", costCents: 1000, shippingCents: 500, stock: 150 },
    { supplierSku: "SIM-MINI-GUN", name: "[SIMULADO] Mini pistola de masaje", costCents: 1500, shippingCents: 450, stock: 150 },
    // AsturTech store (estimated costs).
    { supplierSku: "SIM-MESH-WIFI-2", name: "[SIMULADO] Kit Wi-Fi mesh 2 nodos", costCents: 4200, shippingCents: 550, stock: 80 },
    { supplierSku: "SIM-SSD-EXT-1TB", name: "[SIMULADO] SSD externo 1 TB USB-C", costCents: 5200, shippingCents: 450, stock: 100 },
    { supplierSku: "SIM-HUB-USBC-7", name: "[SIMULADO] Hub USB-C 7 en 1", costCents: 1200, shippingCents: 350, stock: 200 },
    { supplierSku: "SIM-KEYBOX", name: "[SIMULADO] Caja de llaves con código", costCents: 900, shippingCents: 450, stock: 150 },
    { supplierSku: "SIM-LAPTOP-STAND", name: "[SIMULADO] Soporte elevador portátil", costCents: 900, shippingCents: 400, stock: 150 },
    // Prau Verde store (estimated costs).
    { supplierSku: "SIM-PRUNER-BYPASS", name: "[SIMULADO] Tijera de podar bypass", costCents: 900, shippingCents: 350, stock: 200 },
    { supplierSku: "SIM-LOPPER", name: "[SIMULADO] Tijera de dos manos para ramas", costCents: 1400, shippingCents: 550, stock: 120 },
    { supplierSku: "SIM-FROST-FLEECE", name: "[SIMULADO] Manta antiheladas 2 x 10 m", costCents: 550, shippingCents: 350, stock: 300 },
    { supplierSku: "SIM-GLOVES-2", name: "[SIMULADO] Guantes de jardín impermeables x2", costCents: 550, shippingCents: 300, stock: 300 },
    { supplierSku: "SIM-DRIP-KIT", name: "[SIMULADO] Kit de riego por goteo 30 m", costCents: 1800, shippingCents: 550, stock: 100 },
    // AsturTech IT catalogue (estimated costs).
    { supplierSku: "SIM-AT-KIT-PLC-WIFI", name: "[SIMULADO] Kit PLC con Wi-Fi", costCents: 2400, shippingCents: 450, stock: 100 },
    { supplierSku: "SIM-AT-ADAPTADOR-WIFI-USB-DOBLE-BANDA", name: "[SIMULADO] Adaptador Wi-Fi USB", costCents: 600, shippingCents: 300, stock: 100 },
    { supplierSku: "SIM-AT-TECLADO-RATON-INALAMBRICOS", name: "[SIMULADO] Teclado y ratón inalámbricos", costCents: 1000, shippingCents: 450, stock: 100 },
    { supplierSku: "SIM-AT-RATON-VERTICAL-ERGONOMICO", name: "[SIMULADO] Ratón vertical", costCents: 700, shippingCents: 300, stock: 100 },
    { supplierSku: "SIM-AT-WEBCAM-FULL-HD", name: "[SIMULADO] Webcam Full HD", costCents: 1100, shippingCents: 400, stock: 100 },
    { supplierSku: "SIM-AT-CARGADOR-USB-C-65W", name: "[SIMULADO] Cargador USB-C 65 W", costCents: 1200, shippingCents: 300, stock: 100 },
    { supplierSku: "SIM-AT-CAJA-EXTERNA-M2-NVME", name: "[SIMULADO] Caja externa M.2", costCents: 900, shippingCents: 300, stock: 100 },
    { supplierSku: "SIM-AT-CAJA-EXTERNA-25-SATA", name: "[SIMULADO] Caja externa 2,5\"", costCents: 300, shippingCents: 300, stock: 100 },
    { supplierSku: "SIM-AT-ENCHUFE-INTELIGENTE-WIFI-X2", name: "[SIMULADO] Enchufes inteligentes x2", costCents: 800, shippingCents: 300, stock: 100 },
    { supplierSku: "SIM-AT-KIT-LIMPIEZA-PANTALLA-TECLADO", name: "[SIMULADO] Kit de limpieza", costCents: 250, shippingCents: 250, stock: 100 },
    // "Proveedor simulado B": second source for some products (backup / cheaper).
    { supplierSku: "SIMB-MESH-WIFI-2", name: "[SIMULADO B] Kit Wi-Fi mesh 2 nodos", costCents: 4350, shippingCents: 450, stock: 40 },
    { supplierSku: "SIMB-HUB-USBC-7", name: "[SIMULADO B] Hub USB-C 7 en 1", costCents: 1050, shippingCents: 350, stock: 60 },
    // AsturTech reference catalogue (simulated terms, see reference-catalog.ts).
    ...REFERENCE_CATALOG.map((item) => {
      const t = referenceSupplierTerms(item);
      return { supplierSku: t.supplierSku, name: `[SIMULADO] ${item.name}`, costCents: t.costCents, shippingCents: t.shippingCents, stock: t.stock };
    }),
  ];

  /** Test hooks to simulate supplier behaviour. */
  failNextSubmit: "reject" | "retry" | null = null;

  async fetchCatalog(): Promise<SupplierProduct[]> {
    return this.catalog.map((p) => ({ ...p }));
  }

  async fetchStock(skus: string[]): Promise<SupplierStock[]> {
    return this.catalog
      .filter((p) => skus.includes(p.supplierSku))
      .map(({ supplierSku, stock, costCents, shippingCents }) => ({ supplierSku, stock, costCents, shippingCents }));
  }

  setStock(sku: string, stock: number, costCents?: number) {
    const p = this.catalog.find((c) => c.supplierSku === sku);
    if (!p) throw new Error(`Unknown SKU ${sku}`);
    p.stock = stock;
    if (costCents !== undefined) p.costCents = costCents;
  }

  async submitOrder(req: SupplierOrderRequest): Promise<SupplierOrderResult> {
    const existing = this.orders.get(req.reference);
    if (existing) return { status: "accepted", externalId: existing.externalId };

    if (this.failNextSubmit) {
      const kind = this.failNextSubmit;
      this.failNextSubmit = null;
      return kind === "reject"
        ? { status: "rejected", reason: "Simulated rejection" }
        : { status: "retry", reason: "Simulated timeout" };
    }

    for (const line of req.lines) {
      const p = this.catalog.find((c) => c.supplierSku === line.supplierSku);
      if (!p) return { status: "rejected", reason: `Unknown SKU ${line.supplierSku}` };
      if (p.stock < line.quantity) return { status: "rejected", reason: `Out of stock: ${line.supplierSku}` };
    }
    for (const line of req.lines) {
      const p = this.catalog.find((c) => c.supplierSku === line.supplierSku)!;
      p.stock -= line.quantity;
    }
    const externalId = `SIM-${req.reference}`;
    this.orders.set(req.reference, { externalId, createdAt: Date.now() });
    return { status: "accepted", externalId };
  }

  async findOrderByReference(reference: string) {
    const o = this.orders.get(reference);
    return o ? { externalId: o.externalId } : null;
  }

  async getTracking(externalId: string): Promise<TrackingInfo> {
    // The simulation never invents a delivery: it only reports "pending".
    return { externalId, status: "pending", events: [] };
  }

  async requestReturn() {
    return { accepted: false, note: "Simulated supplier: returns are handled manually." };
  }
}
