import { createFileRoute, useHydrated } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Landing } from "../components/signal/landing";
import { AssessmentForm } from "../components/signal/assessment-form";
import { EngineeringReport } from "../components/signal/engineering-report";
import { assessmentSchema, emptyDraft, type Answers, type Draft } from "../lib/assessment";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "ARKON SIGNAL — Clarity before code | ARKONMADE" },
    { name: "description", content: "Turn your idea or technical challenge into a structured engineering brief. A product clarity assessment by ARKONMADE, Rwanda." },
    { property: "og:title", content: "ARKON SIGNAL — Your next product deserves better thinking." },
    { property: "og:description", content: "A clearer engineering direction starts with the right questions. Assess your project with ARKONMADE." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Index,
});
function Index() {
  const hydrated = useHydrated();
  const [view, setView] = useState<"landing" | "assessment" | "report">("landing");
  const [draft, setDraft] = useState<Draft>({ ...emptyDraft });
  const [answers, setAnswers] = useState<Answers | null>(null);
  const [initialStep, setInitialStep] = useState(0);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [view]);
  function start() { setInitialStep(0); setView("assessment"); }
  return <div className="signal-app"><a className="skip-link" href="#main-content">Skip to content</a><header className="site-header page-width no-print"><button className="brand-lockup" aria-label="ARKONMADE — Home" onClick={() => setView("landing")}><span className="brand-name">arkonmade<span className="brand-period">.</span></span><span className="brand-tagline mono">FORWARD DESIGN ENGINEERING</span></button><div className="header-product"><span className="product-symbol"><Plus size={19}/></span><span>ARKON <strong>SIGNAL</strong></span><span className="version mono">V1.0</span></div><nav aria-label="Main navigation">{view === "landing" ? <><a href="#how-it-works">How it works</a><button className="header-cta" disabled={!hydrated} onClick={start}>Start assessment <ArrowUpRight size={16}/></button></> : <span className="mono header-view">{view === "assessment" ? "PROJECT ASSESSMENT" : "ENGINEERING BRIEF"}</span>}</nav></header><div id="main-content">{view === "landing" ? <Landing onStart={start}/> : view === "assessment" ? <AssessmentForm draft={draft} setDraft={setDraft} initialStep={initialStep} onExit={() => setView("landing")} onComplete={() => { const result = assessmentSchema.safeParse(draft); if (result.success) { setAnswers(result.data); setView("report"); } }}/>: answers && <EngineeringReport answers={answers} onEdit={() => { setInitialStep(3); setView("assessment"); }} onReset={() => { setDraft({ ...emptyDraft }); setAnswers(null); setInitialStep(0); setView("assessment"); }}/>}</div><footer className="site-footer page-width no-print"><span className="footer-product mono"><Plus size={15}/> ARKON SIGNAL <span>/</span> AN ARKONMADE TOOL</span><p>Thoughtfully defined. Properly engineered.</p><span className="mono">KIGALI, RWANDA <span className="status-dot"/></span></footer></div>;
}
