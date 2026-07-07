import { describe, expect, it, vi } from "vitest";
import { getLoginUrl } from "./const";

describe("getLoginUrl", () => {
  it("returns null instead of throwing when OAuth env vars are missing", () => {
    vi.stubGlobal("window", { location: { origin: "http://localhost:5173" } });

    expect(getLoginUrl()).toBeNull();
  });
});
