import { describe, it, expect } from "vitest";
import { scriptedAnswer } from "@/lib/faq";

describe("scriptedAnswer (chat FAQ fallback)", () => {
  it("returns a non-empty answer for any question", () => {
    expect(scriptedAnswer("hello").length).toBeGreaterThan(0);
  });
  it("answers visa questions", () => {
    const a = scriptedAnswer("What is your visa success rate?").toLowerCase();
    expect(a).toContain("visa");
  });
  it("answers scholarship questions", () => {
    const a = scriptedAnswer("Do you offer scholarships?").toLowerCase();
    expect(a).toContain("scholarship");
  });
});
