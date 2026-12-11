import { z } from "zod";

export const stages = ["New idea", "Existing digital product", "Business system"] as const;
export const systems = ["APIs & external systems", "Automation", "AI capabilities", "Not sure yet", "None required"] as const;
export const budgets = ["Under $5,000", "$5,000–$15,000", "$15,000–$50,000", "$50,000+", "Not defined yet"] as const;
export const timings = ["As soon as possible", "Within 1–3 months", "Within 3–6 months", "Still exploring"] as const;
const text = (label: string) => z.string().trim().min(1, `Please tell us ${label}.`).max(2000, "Please keep this answer under 2,000 characters.");
export const assessmentSchema = z.object({
  idea: text("what you want to build or improve"),
  stage: z.enum(stages, { error: "Please select your project stage." }),
  problem: text("the problem you are solving"),
  audience: text("who will use the product"),
  functionality: text("the functionality you need"),
  systems: z.array(z.enum(systems)).min(1, "Select a dependency, or choose ‘Not sure yet’ or ‘None required’.").max(3).refine((items) => new Set(items).size === items.length && (!(items.includes("None required") || items.includes("Not sure yet")) || items.length === 1), "Choose specific dependencies or one uncertainty option, not both."),
  budget: z.enum(budgets, { error: "Please select a budget range, or ‘Not defined yet’." }),
  timing: z.enum(timings, { error: "Please select when you want to start." }),
});
export type Answers = z.infer<typeof assessmentSchema>;
export type Draft = Omit<Answers, "stage" | "budget" | "timing"> & { stage: string; budget: string; timing: string };
export const emptyDraft: Draft = { idea: "", stage: "", problem: "", audience: "", functionality: "", systems: [], budget: "", timing: "" };
export const stepFields = [["idea", "stage"], ["problem", "audience"], ["functionality", "systems"], ["budget", "timing"]] as const;
export function validateStep(draft: Draft, step: number): Record<string, string> {
  const fields = stepFields[step];
  if (!fields) return { form: "This assessment step does not exist." };
  const result = assessmentSchema.safeParse(draft);
  if (result.success) return {};
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0]);
    if (fields.some((field) => field === key)) errors[key] ??= issue.message;
  }
  return errors;
}
export type ReportSection = { title: string; intro?: string; items: string[] };
export function generateReport(input: unknown): { answers: Answers; sections: ReportSection[] } {
  const a = assessmentSchema.parse(input);
  const api = a.systems.includes("APIs & external systems");
  const ai = a.systems.includes("AI capabilities");
  const automation = a.systems.includes("Automation");
  const existing = a.stage !== "New idea";
  const requirements = a.functionality.split(/\n|;/).map((s) => s.trim().replace(/^[-•]\s*/, "")).filter(Boolean);
  const disciplines = ["Product strategy — clarify outcomes, scope and success criteria.", "Experience design — map user journeys and validate a focused prototype.", "Software engineering — assess an implementation approach after discovery."];
  if (existing) disciplines.push("Systems assessment — review the current architecture, constraints and migration needs.");
  if (api) disciplines.push("Integration engineering — review API contracts, access and failure handling.");
  if (automation) disciplines.push("Workflow engineering — map triggers, exceptions and human oversight.");
  if (ai) disciplines.push("Data & AI evaluation — assess data quality, feasibility and measurable value before committing to AI.");
  const dependencies = ["Confirm hosting, deployment, ownership, security and privacy needs during discovery."];
  if (existing) dependencies.push("Access to current code, documentation and system owners may be needed for a technical review.");
  if (api) dependencies.push("Requested external systems: confirm providers, API documentation, credentials, limits and availability.");
  if (automation) dependencies.push("Requested automation: identify source systems, permissions, triggers and exception paths.");
  if (ai) dependencies.push("Requested AI: establish available data, model options, evaluation criteria and ongoing costs. Feasibility is not yet confirmed.");
  if (a.systems.includes("Not sure yet")) dependencies.push("External dependencies are unknown. Map the user workflow and systems before choosing an architecture.");
  if (a.systems.includes("None required")) dependencies.push("No external dependencies were requested; confirm this assumption during discovery.");
  const risks = ["Requirements are self-reported and have not been independently validated.", "Technical feasibility, delivery effort and total cost remain unknown until discovery.", "Validate the problem and proposed workflow with representative users."];
  if (existing) risks.push("Existing system quality and migration impact have not been reviewed.");
  if (api) risks.push("External providers may introduce access restrictions, operating costs or reliability constraints.");
  if (ai) risks.push("AI accuracy, data permissions and operating costs need evaluation; include a non-AI fallback.");
  if (automation) risks.push("Automation needs exception handling and clear accountability when workflows fail.");
  if (a.budget === "Under $5,000") risks.push("A constrained budget calls for a tightly scoped first release. This report does not establish affordability.");
  if (a.budget === "Not defined yet") risks.push("Set a working investment range before prioritising the first release.");
  if (a.timing === "As soon as possible") risks.push("An immediate start is a preference, not a confirmed delivery commitment; allow time for discovery.");
  return { answers: a, sections: [
    { title: "Project overview", items: [a.idea, `Project stage: ${a.stage}.`, `Planning budget (USD): ${a.budget}. Preferred start: ${a.timing}.`] },
    { title: "Problem definition", items: [a.problem, `Intended users: ${a.audience}`] },
    { title: "Proposed product direction", intro: "A preliminary recommendation, not a validated technical specification.", items: [a.stage === "New idea" ? "Begin with product discovery and a testable prototype. Prioritise the smallest useful product that addresses the stated problem." : a.stage === "Existing digital product" ? "Begin with a product and technical audit. Identify the highest-impact improvement before changing or replacing the existing product." : "Begin by mapping the current business workflow. Identify bottlenecks and assess whether to improve existing systems or create a focused new tool.", `Use the needs of ${a.audience} as the basis for user research and acceptance criteria.`] },
    { title: "Recommended engineering disciplines", items: disciplines },
    { title: "Functional requirements", intro: "Requested by you. These require prioritisation and acceptance criteria during discovery.", items: requirements.length ? requirements : [a.functionality] },
    { title: "Potential technical dependencies", items: dependencies },
    { title: "Risks and unknowns", items: risks },
    { title: "Suggested development phases", items: ["01 / Discover — validate the problem, review constraints and define success.", "02 / Define & design — prioritise requirements, map journeys and test a prototype.", "03 / Engineer — agree the architecture, then implement and test a focused release.", "04 / Launch & learn — deploy, monitor outcomes and plan improvements."] },
    { title: "Recommended next steps", items: ["Review this brief and correct any assumptions or missing context.", existing ? "Gather current system documentation and identify the people who own it." : "Gather examples of the problem and invite representative users to validate it.", "Separate essential launch requirements from later improvements.", "Discuss this brief with ARKONMADE to agree discovery scope, budget and a realistic delivery plan."] },
  ] };
}
