import { ArrowDown, ArrowRight, ArrowUpRight, Check, Crosshair } from "lucide-react";

export function SignalDrawing() {
  return <div className="signal-drawing" aria-hidden="true">
    <div className="drawing-top mono"><span>FIG. 01 / FROM INTENT TO STRUCTURE</span><Crosshair size={14}/></div>
    <svg viewBox="0 0 500 400" className="drawing-svg" fill="none">
      <defs><pattern id="dot-grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="currentColor" opacity=".28"/></pattern></defs>
      <rect width="500" height="400" fill="url(#dot-grid)"/>
      <g className="construction-lines" stroke="currentColor" strokeWidth=".6" opacity=".25"><path d="M45 272 263 145 463 260M45 305 263 179 463 293M45 338 263 212 463 326M80 90V350M263 40V365M427 100V355M32 200H468"/><path d="M57 140 420 350M57 174 420 384M98 75 462 286"/></g>
      <g stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"><path d="m99 249 151-87 151 87-151 87-151-87Z"/><path d="M99 249v-49l151-87 151 87v49M99 200l151 87 151-87M250 287v49"/>
      <path d="m136 198 114-66 114 66-114 66-114-66Z"/><path d="M136 198v-48l114-66 114 66v48M136 150l114 66 114-66M250 216v48"/></g>
      <g className="ember-line" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="m184 141 66-38 66 38-66 38-66-38Z"/><path d="M184 141V92l66-38 66 38v49M184 92l66 38 66-38M250 130v49"/></g>
      <g stroke="currentColor" opacity=".55" strokeWidth=".7"><path d="M99 275v42m302-42v42M99 306h302M90 306h18m284 0h18M327 75h82v33M106 111h55"/><path d="m105 302-6 4 6 4m290-8 6 4-6 4"/></g>
      <g fill="currentColor" className="svg-meta"><text x="218" y="359">ENGINEERING DIRECTION</text><text x="339" y="68">03 / DEFINE</text><text x="55" y="105">01 / INTENT</text><text x="341" y="185">02 / CLARIFY</text></g>
      <circle cx="250" cy="54" r="3" className="ember-fill"/><circle cx="99" cy="249" r="3" fill="currentColor"/><circle cx="401" cy="249" r="3" fill="currentColor"/>
    </svg>
    <div className="drawing-bottom mono"><span>INPUT → CLARITY → DIRECTION</span><span>ARK / S—01</span></div>
  </div>;
}
export function Landing({ onStart }: { onStart: () => void }) {
  return <>
    <section className="landing-hero page-width">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot"/> PRODUCT CLARITY & ENGINEERING ASSESSMENT</div>
        <h1>Your next product<br/>deserves <em>better<br className="desktop-break"/> thinking.</em></h1>
        <p className="hero-description">Turn your idea or technical challenge into a clear engineering direction.</p>
        <button className="button button-primary hero-button" onClick={onStart}>Assess your project <ArrowUpRight size={19}/></button>
        <div className="hero-footnote mono"><span>No sign-up.</span><span>No guesswork.</span><span>Just a clearer start.</span></div>
      </div>
      <div className="hero-art"><SignalDrawing/><span className="art-caption mono">GOOD PRODUCTS BEGIN WITH GOOD QUESTIONS.</span></div>
    </section>
    <div className="trust-strip page-width"><p>Built by <strong>ArkonMade</strong> — Forward Design Engineering.</p><span className="mono">KIGALI, RWANDA <span className="small-cross">+</span> BUILT FOR WHAT’S NEXT</span></div>
    <section id="how-it-works" className="how-section page-width">
      <div className="section-heading"><div><span className="eyebrow">01 / THE PROCESS</span><h2>From a rough idea.<br/>To a considered direction.</h2></div><p>You don’t need all the answers.<br/>You just need a place to start.</p></div>
      <div className="process-grid">
        {[{ n:"01", title:"Share the intent.", text:"Tell us what you want to build, who it’s for, and what stands in the way.", tag:"YOUR CONTEXT" }, { n:"02", title:"Find the structure.", text:"Work through the right questions about functionality, systems, budget, and timing.", tag:"THE RIGHT QUESTIONS" }, { n:"03", title:"See the direction.", text:"Get a structured engineering brief with recommendations, unknowns, and practical next steps.", tag:"A CLEARER BRIEF" }].map(item => <div className="process-card" key={item.n}><div className="process-top mono"><span>{item.n}</span><ArrowUpRight size={20}/></div><h3>{item.title}</h3><p>{item.text}</p><span className="process-tag mono">{item.tag}</span></div>)}
      </div>
    </section>
    <section id="your-report" className="report-preview page-width">
      <div className="report-intro"><span className="eyebrow">02 / THE OUTPUT</span><h2>Not another score.<br/>A useful starting point.</h2><p>A practical brief shaped by your answers. Something you can review, share, and build a conversation around.</p><a className="text-link" href="#report-contents">What’s in your report <ArrowDown size={15}/></a></div>
      <div className="report-contents" id="report-contents"><div className="mono report-list-heading"><span>YOUR ENGINEERING BRIEF</span><span>09 SECTIONS</span></div>{["Project overview & problem definition", "Product direction & engineering disciplines", "Requirements & technical dependencies", "Risks, phases & recommended next steps"].map(item => <div className="report-list-row" key={item}><Check size={16}/><span>{item}</span></div>)}<div className="report-disclaimer mono">RULE-BASED. TRANSPARENT. NOT AI-GENERATED.</div></div>
    </section>
    <section className="start-panel page-width"><span className="eyebrow">CLARITY BEFORE CODE.</span><div className="start-panel-row"><h2>Better thinking.<br/>Better things built.</h2><div><p>Give your next product a considered start.</p><button className="button button-light" onClick={onStart}>Assess your project <ArrowRight size={18}/></button></div></div><span className="panel-corner top-left"/><span className="panel-corner bottom-right"/></section>
  </>;
}
