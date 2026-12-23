import { describe, expect, it } from "vitest";
import { storeKeyForHost } from "./stores";

describe("storeKeyForHost", () => {
  it("maps the store sub-domains", () => {
    expect(storeKeyForHost("tienda.asturtechinformatica.es")).toBe("asturtech");
    expect(storeKeyForHost("TIENDA.PRAUVERDE.ES:443")).toBe("prauverde");
  });
  it("supports preview hosts named after the store", () => {
    expect(storeKeyForHost("asturtech.localhost:3000")).toBe("asturtech");
    expect(storeKeyForHost("prauverde.preview.example.app")).toBe("prauverde");
  });
  it("returns null for unknown hosts (falls back to the default store)", () => {
    expect(storeKeyForHost("localhost:3000")).toBeNull();
    expect(storeKeyForHost("asturtechinformatica.es")).toBeNull();
    expect(storeKeyForHost(undefined)).toBeNull();
  });
});
