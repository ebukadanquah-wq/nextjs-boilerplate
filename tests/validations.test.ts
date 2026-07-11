import { describe, it, expect } from "vitest";
import { registerSchema, contactSchema } from "@/lib/validations";

describe("registerSchema", () => {
  it("accepts valid input", () => {
    const r = registerSchema.safeParse({
      name: "Jane Doe",
      email: "jane@example.com",
      password: "Password1",
    });
    expect(r.success).toBe(true);
  });
  it("rejects short passwords", () => {
    const r = registerSchema.safeParse({
      name: "Jane",
      email: "jane@example.com",
      password: "123",
    });
    expect(r.success).toBe(false);
  });
});

describe("contactSchema", () => {
  it("requires a valid email", () => {
    const r = contactSchema.safeParse({
      name: "Jane",
      email: "not-an-email",
      subject: "Hi",
      message: "This is a long enough message.",
    });
    expect(r.success).toBe(false);
  });
});
