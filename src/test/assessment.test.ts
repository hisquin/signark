import { describe, expect, it } from "vitest";
import { emptyDraft, generateReport, validateStep } from "../lib/assessment";
import { enquiryLinks } from "../lib/contact-config";
const answers = { idea: "A booking tool", stage: "New idea", problem: "Bookings get lost", audience: "Local shop owners", functionality: "Book appointments\nCancel appointments", systems: ["None required"], budget: "Not defined yet", timing: "Still exploring" };
describe("assessment rules", () => {
  it("requires the fields on the current step only", () => {
    expect(Object.keys(validateStep(emptyDraft, 0))).toEqual(["idea", "stage"]);
    expect(validateStep({ ...emptyDraft, idea: "A booking tool", stage: "New idea" }, 0)).toEqual({});
  });
  it("rejects whitespace-only required answers", () => { expect(validateStep({ ...emptyDraft, problem: "  ", audience: "Users" }, 1)).toHaveProperty("problem"); });
  it("requires budget and preferred start", () => { expect(Object.keys(validateStep(emptyDraft, 3))).toEqual(["budget", "timing"]); });
  it("generates the same nine sections from the same answers", () => { expect(generateReport(answers)).toEqual(generateReport(answers)); expect(generateReport(answers).sections).toHaveLength(9); });
  it("uses user-supplied requirements", () => { expect(generateReport(answers).sections.find(s => s.title === "Functional requirements")?.items).toEqual(["Book appointments", "Cancel appointments"]); });
  it("recommends an audit for an existing product", () => { expect(generateReport({ ...answers, stage: "Existing digital product" }).sections[2]?.items[0]).toContain("audit"); });
  it("recommends workflow mapping for a business system", () => { expect(generateReport({ ...answers, stage: "Business system" }).sections[2]?.items[0]).toContain("business workflow"); });
  it.each([['AI capabilities', 'Data & AI evaluation'], ['Automation', 'Workflow engineering'], ['APIs & external systems', 'Integration engineering']])("responds to requested %s without asserting feasibility", (system, discipline) => {
    const report = generateReport({ ...answers, systems: [system] });
    expect(report.sections[3]?.items.some(item => item.includes(discipline))).toBe(true);
    expect(report.sections[6]?.items.join(" ")).toContain("remain unknown");
  });
  it("rejects conflicting dependency selections", () => { expect(() => generateReport({ ...answers, systems: ["None required", "AI capabilities"] })).toThrow(); });
  it("does not generate a report from incomplete input", () => { expect(() => generateReport(emptyDraft)).toThrow(); });
  it("flags an undefined budget and immediate start", () => { expect(generateReport({ ...answers, timing: "As soon as possible" }).sections[6]?.items.join(" ")).toContain("not a confirmed delivery commitment"); });
  it("flags limited budget without inventing an estimate", () => { expect(generateReport({ ...answers, budget: "Under $5,000" }).sections[6]?.items.join(" ")).toContain("does not establish affordability"); });
  it("handles unknown dependencies explicitly", () => { expect(generateReport({ ...answers, systems: ["Not sure yet"] }).sections[5]?.items.join(" ")).toContain("unknown"); });
  it("leaves missing contact channels unavailable", () => { expect(enquiryLinks("", "", "Hello")).toEqual({ email: null, whatsapp: null }); });
  it("validates destinations and encodes enquiry content", () => { const links = enquiryLinks("team@example.com", "+250788123456", "Build & improve?"); expect(links.whatsapp).toBe("https://wa.me/250788123456?text=Build%20%26%20improve%3F"); expect(links.email).toContain("body=Build%20%26%20improve%3F"); expect(enquiryLinks("bad", "javascript:alert(1)", "Hi")).toEqual({ email: null, whatsapp: null }); });
});
