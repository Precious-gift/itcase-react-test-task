import { describe, expect, it } from "vitest";
import { calculateTotals, formatMoney, parsePrice } from "./money.js";

describe("money", () => {
  it("parses decimal strings and rejects malformed or unsafe values", () => {
    expect(parsePrice("120.01")).toBe(12001);
    expect(parsePrice("0.5")).toBe(50);
    expect(parsePrice("90071992547409.91")).toBe(Number.MAX_SAFE_INTEGER);
    for (const price of ["90071992547409.92", "1.001", "-1.00", "1e2", "", 1]) {
      expect(parsePrice(price)).toBeNull();
    }
    expect(formatMoney(Number.MAX_SAFE_INTEGER)).toBe("90071992547409,91");
  });

  it("rounds once, half up, in minor units", () => {
    expect(calculateTotals(30100, "SALE10")).toEqual({
      subtotal: 30100,
      discount: 3010,
      payable: 27090,
    });
    expect(calculateTotals(5, "SALE10").discount).toBe(1);
    expect(calculateTotals(4, "SALE10").discount).toBe(0);
    expect(calculateTotals(5, null).payable).toBe(5);
    expect(calculateTotals(Number.MAX_SAFE_INTEGER, "SALE10").discount).toBe(
      900719925474099,
    );
  });
});
