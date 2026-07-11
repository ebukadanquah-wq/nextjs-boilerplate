import { describe, it, expect } from "vitest";
import { slugify, initials, formatCurrency } from "@/lib/utils";

describe("slugify", () => {
  it("lowercases and hyphenates", () => {
    expect(slugify("University of Toronto")).toBe("university-of-toronto");
  });
  it("strips special characters", () => {
    expect(slugify("A&B  C!")).toBe("a-b-c");
  });
});

describe("initials", () => {
  it("returns first letters of first two words", () => {
    expect(initials("Amara Okoye")).toBe("AO");
  });
  it("falls back to brand initials when name is null", () => {
    expect(initials(null)).toBe("DQ");
  });
});

describe("formatCurrency", () => {
  it("formats USD without decimals", () => {
    expect(formatCurrency(45000)).toContain("45,000");
  });
});
