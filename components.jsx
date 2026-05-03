/* global React */
const { useState, useEffect, useRef } = React;

/* ============== Icons ============== */
const Icon = {
  arrow: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  check: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="20 6 9 17 4 12"/></svg>,
  plus: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  sun: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>,
  moon: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  // Service icons
  ai: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>,
  cloud: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.78A6 6 0 0 0 4.4 12.5"/><path d="M4 19h13.5"/></svg>,
  code: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  shield: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  data: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>,
  device: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20M9 16v4M15 16v4"/></svg>,
  // Industry icons
  health: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
  finance: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  retail: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
  manufacturing: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M2 20h20M5 20V8l5 3V8l5 3V8l4 2v10"/></svg>,
  logistics: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  edu: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
  mail: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  phone: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  pin: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
};

/* ============== Brand mark ============== */
const BrandMark = ({ size = 28 }) => (
  <span className="brand-mark" style={{ width: size, height: size }} aria-hidden="true" />
);

/* ============== Theme + Tweaks ============== */
function useTheme() {
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return [theme, setTheme];
}

/* ============== Nav with services dropdown ============== */
const Caret = (p) => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="6 9 12 15 18 9"/></svg>;

function Nav({ route, navigate, theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const SERVICES_LIST = [
    { id:"ai", icon:"ai", h:"AI & Machine Learning", d:"Models, MLOps, LLM platforms." },
    { id:"cloud", icon:"cloud", h:"Cloud & Platform", d:"Migrations, landing zones, SRE." },
    { id:"software", icon:"code", h:"Custom Software", d:"Web, mobile, back-office systems." },
    { id:"security", icon:"shield", h:"Cybersecurity", d:"Audits, zero-trust, 24/7 SOC." },
    { id:"data", icon:"data", h:"Data Engineering", d:"Lakehouses, pipelines, governance." },
    { id:"iot", icon:"device", h:"IoT & Edge", d:"Connected devices, edge inference." },
  ];

  const goServices = (e) => { e.preventDefault(); setDdOpen(false); navigate("services"); };

  return (
    <header className={"nav" + (scrolled ? " scrolled" : "")}>
      <div className="container nav-inner">
        <a className="brand" href="#" onClick={(e)=>{e.preventDefault(); navigate("home");}}>
          <BrandMark />
          <span>Northwave</span>
        </a>
        <nav className="nav-links">
          <a className={"nav-link" + (route==="home"?" active":"")} href="#" onClick={(e)=>{e.preventDefault(); navigate("home");}}>Home</a>

          <div className={"nav-link-wrap" + (ddOpen?" open":"")}
               onMouseEnter={()=>setDdOpen(true)}
               onMouseLeave={()=>setDdOpen(false)}>
            <a className={"nav-link has-caret" + (route==="services"?" active":"")} href="#" onClick={goServices}>
              Services <Caret/>
            </a>
            <div className="dropdown" role="menu">
              {SERVICES_LIST.map(s => {
                const Ic = Icon[s.icon];
                return (
                  <a key={s.id} className="dd-item" href="#" onClick={goServices}>
                    <span className="dd-icon"><Ic/></span>
                    <div>
                      <div className="dd-item-h">{s.h}</div>
                      <div className="dd-item-d">{s.d}</div>
                    </div>
                  </a>
                );
              })}
              <div className="dd-foot">
                <span>Six accountable practices, one team.</span>
                <a href="#" className="btn-link" onClick={goServices}>View all services <Icon.arrow/></a>
              </div>
            </div>
          </div>

          <a className={"nav-link" + (route==="about"?" active":"")} href="#" onClick={(e)=>{e.preventDefault(); navigate("about");}}>About</a>
          <a className={"nav-link" + (route==="case"?" active":"")} href="#" onClick={(e)=>{e.preventDefault(); navigate("case");}}>Case study</a>
          <a className={"nav-link" + (route==="contact"?" active":"")} href="#" onClick={(e)=>{e.preventDefault(); navigate("contact");}}>Contact</a>
        </nav>
        <div className="nav-cta">
          <button className="theme-toggle" aria-label="Toggle theme" onClick={toggleTheme}>
            {theme === "light" ? <Icon.moon/> : <Icon.sun/>}
          </button>
          <a href="#" className="btn btn-primary" onClick={(e)=>{e.preventDefault(); navigate("contact");}}>
            Talk to us <Icon.arrow/>
          </a>
        </div>
      </div>
    </header>
  );
}

/* Reveal-on-scroll wrapper */
function Reveal({ children, delay = 0, as: Tag = "div", className = "", style }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const cls = "reveal " + (seen ? "in " : "") + (delay ? `delay-${delay} ` : "") + className;
  return <Tag ref={ref} className={cls.trim()} style={style}>{children}</Tag>;
}

/* Animated counter */
function Counter({ to, prefix = "", suffix = "", duration = 1400 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setVal(to * eased);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);
  const display = Number.isInteger(to) ? Math.round(val).toLocaleString() : val.toFixed(2);
  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

/* ============== Hero ============== */
function AnimatedHeadline() {
  const parts = [
    { kind: "text", t: "Engineering the" },
    { kind: "em",   t: "quiet infrastructure" },
    { kind: "text", t: "behind" },
    { kind: "serif",t: "modern enterprise" },
    { kind: "text", t: "." },
  ];
  let idx = 0;
  return (
    <h1>
      {parts.map((p, i) => {
        const tokens = p.t.split(" ");
        return (
          <React.Fragment key={i}>
            {tokens.map((w, j) => {
              const delay = (idx++) * 0.07;
              const cls = p.kind === "serif" ? "word serif" : "word";
              const style = { animationDelay: `${delay}s` };
              if (p.kind === "em") {
                return <em key={j} className="word" style={style}>{w}{j < tokens.length-1 ? "\u00A0" : ""}</em>;
              }
              return <span key={j} className={cls} style={style}>{w}{j < tokens.length-1 ? "\u00A0" : ""}</span>;
            })}
            {i < parts.length-1 ? "\u00A0" : ""}
          </React.Fragment>
        );
      })}
    </h1>
  );
}

function Hero({ navigate }) {
  return (
    <section className="hero">
      <div className="hero-grid-bg"></div>
      <div className="hero-mesh"></div>
      <div className="hero-glow"></div>
      <div className="container hero-inner">
        <Reveal>
          <div className="hero-badge">
            <span className="pill">New</span>
            <span>Northwave AI Foundry — production-grade ML in 90 days</span>
            <Icon.arrow/>
          </div>
        </Reveal>
        <AnimatedHeadline/>
        <Reveal delay={3}>
          <p className="hero-sub">
            We build software, AI systems, and cloud platforms for regulated, high-stakes industries.
            ISO&nbsp;27001 certified. SOC&nbsp;2 audited. Shipped in production by 80+ enterprise teams.
          </p>
        </Reveal>
        <Reveal delay={4}>
          <div className="hero-cta">
            <a href="#" className="btn btn-primary" onClick={(e)=>{e.preventDefault(); navigate("services");}}>
              Explore services <Icon.arrow/>
            </a>
            <a href="#" className="btn btn-ghost" onClick={(e)=>{e.preventDefault(); navigate("case");}}>
              See a case study
            </a>
            <span className="hero-meta"><span className="hero-meta-dot"></span> 14 active engagements this quarter</span>
          </div>
        </Reveal>
        <Reveal delay={4}>
          <HeroShowcase/>
        </Reveal>
      </div>
    </section>
  );
}

function HeroShowcase() {
  return (
    <div className="hero-showcase">
      <div className="hsc-bar">
        <div className="hsc-dots"><span/><span/><span/></div>
        <div className="hsc-url">app.northwave.io / clients / atlas-bank / observability</div>
        <div style={{width:32}}></div>
      </div>
      <div className="hsc-body">
        <aside className="hsc-side">
          <div className="hsc-side-title">Workspace</div>
          <div className="hsc-item active"><span className="hsc-item-dot"/> Observability</div>
          <div className="hsc-item"><span className="hsc-item-dot"/> Pipelines</div>
          <div className="hsc-item"><span className="hsc-item-dot"/> Model registry</div>
          <div className="hsc-item"><span className="hsc-item-dot"/> Incidents</div>
          <div className="hsc-side-title">Environments</div>
          <div className="hsc-item"><span className="hsc-item-dot"/> Production</div>
          <div className="hsc-item"><span className="hsc-item-dot"/> Staging</div>
          <div className="hsc-item"><span className="hsc-item-dot"/> Sandbox</div>
        </aside>
        <div className="hsc-main">
          <div className="hsc-h">
            <div>
              <div style={{fontSize:11, color:"var(--text-subtle)", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:4}}>Service health · Last 30 days</div>
              <h4>Atlas Bank · Fraud detection model</h4>
            </div>
            <div style={{display:"flex", alignItems:"center", gap:8, fontSize:12.5, color:"var(--text-muted)"}}>
              <span style={{width:8, height:8, borderRadius:"50%", background:"var(--success)"}}/> Healthy
            </div>
          </div>
          <div className="hsc-stats">
            <div className="hsc-stat">
              <div className="hsc-stat-l">Precision</div>
              <div className="hsc-stat-v">98.4%</div>
              <div className="hsc-stat-d">↑ 1.2 pts</div>
            </div>
            <div className="hsc-stat">
              <div className="hsc-stat-l">P95 latency</div>
              <div className="hsc-stat-v">42 ms</div>
              <div className="hsc-stat-d">↓ 8 ms</div>
            </div>
            <div className="hsc-stat">
              <div className="hsc-stat-l">Inferences</div>
              <div className="hsc-stat-v">12.4M</div>
              <div className="hsc-stat-d">↑ 9.1%</div>
            </div>
          </div>
          <div className="hsc-chart">
            <svg viewBox="0 0 600 160" preserveAspectRatio="none">
              <defs>
                <linearGradient id="gradA" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="var(--accent)" stopOpacity="0.35"/>
                  <stop offset="1" stopColor="var(--accent)" stopOpacity="0"/>
                </linearGradient>
              </defs>
              {[0,1,2,3].map(i => (
                <line key={i} x1="0" x2="600" y1={32+i*32} y2={32+i*32} stroke="var(--border)" strokeDasharray="2 4"/>
              ))}
              <path d="M0,110 C40,100 80,90 120,86 C160,82 200,98 240,80 C280,62 320,72 360,52 C400,32 440,46 480,38 C520,30 560,42 600,28 L600,160 L0,160 Z" fill="url(#gradA)"/>
              <path d="M0,110 C40,100 80,90 120,86 C160,82 200,98 240,80 C280,62 320,72 360,52 C400,32 440,46 480,38 C520,30 560,42 600,28" fill="none" stroke="var(--accent)" strokeWidth="2"/>
              <path d="M0,130 C50,128 100,124 150,122 C200,120 250,116 300,114 C350,112 400,108 450,104 C500,100 550,96 600,92" fill="none" stroke="var(--text-subtle)" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.55"/>
            </svg>
            <div className="hsc-legend">
              <span><i style={{background:"var(--accent)"}}/> Live model</span>
              <span><i style={{background:"var(--text-subtle)"}}/> Baseline (v3.1)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============== Trust bar ============== */
function TrustBar() {
  const logos = [
    { name: "ATLAS BANK", serif: false },
    { name: "Meridian", serif: true },
    { name: "ORBITA", serif: false },
    { name: "Helix Health", serif: false },
    { name: "Lumen", serif: true },
    { name: "Pacific Rail", serif: false },
    { name: "NOVA", serif: false },
    { name: "Tessera", serif: true },
    { name: "VANGUARD", serif: false },
    { name: "Polaris", serif: true },
  ];
  return (
    <section className="trust" style={{padding:"36px 0"}}>
      <div className="container" style={{marginBottom:20}}>
        <div className="trust-label">// Trusted by teams at</div>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {[...logos, ...logos].map((l, i) => (
            <div key={i} className={"trust-logo" + (l.serif?" serif":"")}>{l.name}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== Services grid ============== */
const SERVICES = [
  { id: "ai", icon: "ai", title: "AI & Machine Learning", desc: "From discovery to production. Fraud, forecasting, vision, NLP — built on your data, governed end-to-end.", tags: ["LLMs","Vision","MLOps"] },
  { id: "cloud", icon: "cloud", title: "Cloud & Platform", desc: "Migrations, multi-cloud landing zones, Kubernetes platforms. Designed for SOC 2 from day one.", tags: ["AWS","GCP","Azure"] },
  { id: "software", icon: "code", title: "Custom Software", desc: "Web, mobile, and back-office systems engineered for regulated workflows and 10-year horizons.", tags: ["React","Go","TypeScript"] },
  { id: "security", icon: "shield", title: "Cybersecurity", desc: "ISO 27001-aligned audits, threat modeling, zero-trust architecture, and 24/7 SOC services.", tags: ["ISO 27001","SOC 2","ZTA"] },
  { id: "data", icon: "data", title: "Data Engineering", desc: "Lakehouses, real-time pipelines, governance. We make your data trustworthy, fast, and compliant.", tags: ["Snowflake","dbt","Kafka"] },
  { id: "iot", icon: "device", title: "IoT & Edge", desc: "Connected device platforms with secure firmware updates, telemetry, and edge ML inference.", tags: ["MQTT","Edge","OTA"] },
];

function SvcCard({ s, navigate, idx }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const I = Icon[s.icon];
  return (
    <Reveal delay={Math.min(4, idx % 3 + 1)}>
      <article ref={ref} onMouseMove={onMove} className="card svc-card">
        <div className="svc-icon"><I/></div>
        <div>
          <h3>{s.title}</h3>
          <p style={{marginTop:8}}>{s.desc}</p>
        </div>
        <div className="svc-tags">
          {s.tags.map(t => <span key={t} className="svc-tag">{t}</span>)}
        </div>
        <a href="#" className="btn-link" onClick={(e)=>{e.preventDefault(); navigate("services");}}>
          Explore practice <Icon.arrow/>
        </a>
      </article>
    </Reveal>
  );
}

function ServicesGrid({ navigate }) {
  return (
    <section id="services-anchor">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2>Six practices, one accountable team.</h2>
            <p>We staff senior engineers from kickoff to production. No layered consultancies, no sub-contracted code, no surprises in month four.</p>
          </div>
        </Reveal>
        <div className="svc-grid">
          {SERVICES.map((s, i) => <SvcCard key={s.id} s={s} idx={i} navigate={navigate}/>)}
        </div>
      </div>
    </section>
  );
}

/* ============== Stats ============== */
function Stats() {
  return (
    <section style={{paddingTop:0}}>
      <div className="container">
        <Reveal>
          <div className="stats">
            <div className="stats-grid">
              <div>
                <span className="eyebrow" style={{color:"#A4B5FF"}}>By the numbers</span>
                <h2 style={{marginTop:16}}>13 years of compounding engineering practice.</h2>
              </div>
              <div className="stats-row">
                <div className="stat"><div className="stat-v"><Counter to={320} suffix="+"/></div><div className="stat-l">Engineers worldwide</div></div>
                <div className="stat"><div className="stat-v"><Counter to={80} suffix="+"/></div><div className="stat-l">Enterprise clients</div></div>
                <div className="stat"><div className="stat-v">$<Counter to={1.2}/>B</div><div className="stat-l">Tx volume secured</div></div>
                <div className="stat"><div className="stat-v"><Counter to={99.98}/>%</div><div className="stat-l">Platform uptime</div></div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============== Process ============== */
const PROCESS_STEPS = [
  { num: "01", title: "Discover", desc: "Two weeks, fixed fee. We map systems, risk, data, and goals — and write a shared brief before anyone writes code." },
  { num: "02", title: "Architect", desc: "Decisions on the page, not in a deck. We propose a system design, threat model, and a phased roadmap." },
  { num: "03", title: "Build", desc: "Senior pods of 3–6 engineers. Two-week increments shipped to staging, with a working changelog you can read." },
  { num: "04", title: "Operate", desc: "We don't disappear at launch. SLAs, on-call, and continuous improvement against a quarterly health review." },
];

function Process() {
  return (
    <section style={{paddingTop:0}}>
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">How we work</span>
            <h2>A process built for risk-tolerant adults.</h2>
            <p>No magic, no theatre. Every engagement follows the same disciplined four-phase rhythm — sized to the stakes.</p>
          </div>
        </Reveal>
        <div className="process-grid">
          {PROCESS_STEPS.map((s, i) => (
            <Reveal key={s.num} delay={Math.min(4, i+1)}>
              <div className="process-step">
                <div className="process-num">{s.num} / 04</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== Industries ============== */
const INDUSTRIES = [
  { icon: "finance", name: "Banking & Fintech", desc: "Fraud, KYC, core modernization." },
  { icon: "health", name: "Healthcare", desc: "HIPAA-grade platforms, clinical AI." },
  { icon: "retail", name: "Retail & CPG", desc: "Demand sensing, omnichannel." },
  { icon: "manufacturing", name: "Manufacturing", desc: "Industry 4.0, predictive maintenance." },
  { icon: "logistics", name: "Logistics", desc: "Real-time visibility, route optimization." },
  { icon: "edu", name: "Education", desc: "Learning platforms, analytics." },
];

function Industries() {
  return (
    <section style={{paddingTop:0}}>
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Industries we serve</span>
            <h2>Domain depth where it matters.</h2>
            <p>We invest in long-term sector knowledge so we can speak credibly with your auditors, regulators, and engineers.</p>
          </div>
        </Reveal>
        <Reveal>
          <div className="ind-grid">
            {INDUSTRIES.map(i => {
              const I = Icon[i.icon];
              return (
                <div key={i.name} className="ind-cell">
                  <I className="ind-icon"/>
                  <div>
                    <div className="ind-name">{i.name}</div>
                    <div className="ind-desc">{i.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============== Case study card ============== */
function CaseStudy({ navigate }) {
  return (
    <section style={{paddingTop:0}}>
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Featured work</span>
            <h2>Atlas Bank · A real-time fraud platform.</h2>
          </div>
        </Reveal>
        <Reveal>
        <div className="case">
          <div>
            <div className="case-meta">
              <span className="chip">FINTECH</span>
              <span className="chip">14-MONTH BUILD</span>
              <span className="chip">EU + APAC</span>
            </div>
            <h2>Cutting card-fraud losses by 38% — with a model the auditors actually understood.</h2>
            <div className="case-quote">
              "Northwave didn't sell us a product, they rebuilt how our risk team thinks. Eighteen months later, the platform is still theirs to be proud of."
            </div>
            <div className="case-author">
              <strong>Helena Marsh</strong> — Chief Risk Officer, Atlas Bank
            </div>
            <div className="case-results">
              <div><div className="case-result-v">-38%</div><div className="case-result-l">Fraud losses, YoY</div></div>
              <div><div className="case-result-v">42ms</div><div className="case-result-l">P95 decision latency</div></div>
              <div><div className="case-result-v">12.4M</div><div className="case-result-l">Daily inferences</div></div>
            </div>
            <a href="#" className="btn-link" onClick={(e)=>{e.preventDefault(); navigate("case");}}>
              Read full case study <Icon.arrow/>
            </a>
          </div>
          <div className="case-visual" style={{position:"relative"}}>
            <div className="cv-bar"><span/><span/><span/></div>
            <div className="cv-content">
              {[
                {l:"Card-not-present · Tier 1", v:92, t:"low risk"},
                {l:"Velocity check · Burst", v:74, t:"medium"},
                {l:"Geolocation drift", v:58, t:"medium"},
                {l:"Device fingerprint mismatch", v:34, t:"high risk"},
                {l:"Behavioural anomaly", v:18, t:"critical"},
              ].map((r,i)=>(
                <div key={i} className="cv-row">
                  <div className="cv-row-l">{r.l}</div>
                  <div className="cv-row-r">
                    <div className="cv-bar-line"><i style={{width:`${r.v}%`}}/></div>
                    <span style={{minWidth:64, textAlign:"right"}}>{r.t}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============== FAQ ============== */
const FAQS = [
  { q: "How do you price engagements?", a: "Discovery is fixed-fee (2 weeks, $48k). Builds are time-and-materials with monthly caps and a published rate card. We never hide commercials behind statements of work — read the menu before you order." },
  { q: "Can you work with our existing engineering team?", a: "About 60% of our work is augmentation, not replacement. We embed senior engineers into your repos, your stand-ups, your ownership model — and we leave behind documentation your own team will actually read." },
  { q: "What certifications do you hold?", a: "ISO 27001:2022, ISO 9001:2015, SOC 2 Type II. We're a registered Microsoft, AWS, and Google Cloud partner, and we've been audited by clients in banking, defense, and healthcare." },
  { q: "Do you offer post-launch support?", a: "Yes. Every build engagement includes a 90-day warranty and an option to continue under a SLA-backed support contract — typically 20–40 hours per month, with quarterly architecture reviews." },
  { q: "Where are your teams based?", a: "We have engineering hubs in Berlin, Singapore, and Toronto, with a remote bench across 14 countries. Lead engineers and architects always sit in your timezone for at least four hours a day." },
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section style={{paddingTop:0}}>
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Frequently asked</span>
            <h2>Questions buyers ask us first.</h2>
          </div>
        </Reveal>
        <div className="faq-list">
          {FAQS.map((f, i) => (
            <div key={i} className={"faq-item" + (open===i?" open":"")}>
              <button className="faq-q" onClick={() => setOpen(open===i ? -1 : i)}>
                <span>{f.q}</span>
                <span className="faq-icon"><Icon.plus/></span>
              </button>
              <div className="faq-a"><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== CTA banner ============== */
function CtaBanner({ navigate }) {
  return (
    <section style={{paddingTop:0}}>
      <div className="container">
        <Reveal>
        <div className="cta-banner">
          <div>
            <span className="eyebrow" style={{color:"#A4B5FF"}}>Get started</span>
            <h2 style={{marginTop:16}}>Ship something serious this quarter.</h2>
            <p>Tell us where you're stuck. We'll come back within two business days with a written plan, a named team, and a fixed-fee discovery proposal.</p>
          </div>
          <div className="cta-actions">
            <a href="#" className="btn btn-primary" onClick={(e)=>{e.preventDefault(); navigate("contact");}}>
              Start a conversation <Icon.arrow/>
            </a>
            <a href="#" className="btn btn-ghost" onClick={(e)=>{e.preventDefault(); navigate("services");}}>
              See services
            </a>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============== Footer ============== */
function Footer({ navigate }) {
  const cols = [
    { h: "Services", links: [["AI & ML","services"],["Cloud","services"],["Software","services"],["Security","services"],["Data","services"]] },
    { h: "Company",  links: [["About","about"],["Case study","case"],["Careers","about"],["Contact","contact"]] },
    { h: "Resources", links: [["Insights","#"],["Whitepapers","#"],["Trust center","#"],["Status","#"]] },
    { h: "Legal", links: [["Privacy","#"],["Terms","#"],["DPA","#"],["ISO 27001","#"]] },
  ];
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a className="brand" href="#" onClick={(e)=>{e.preventDefault(); navigate("home");}}>
              <BrandMark/>
              <span>Northwave</span>
            </a>
            <p className="footer-brand-text">Engineering the quiet infrastructure behind modern enterprise. Berlin · Singapore · Toronto.</p>
          </div>
          {cols.map(c => (
            <div key={c.h} className="footer-col">
              <h4>{c.h}</h4>
              {c.links.map(([label, target]) => (
                <a key={label} href="#" onClick={(e)=>{e.preventDefault(); if(target!=="#") navigate(target);}}>{label}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <div>© 2026 Northwave Systems GmbH. All rights reserved.</div>
          <div className="footer-legal">
            <span>ISO 27001:2022</span>
            <span>SOC 2 Type II</span>
            <span>GDPR-ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

window.NW = {
  Icon, BrandMark, useTheme, Reveal, Counter,
  Nav, Hero, TrustBar, ServicesGrid, Stats, Process, Industries, CaseStudy, FAQ, CtaBanner, Footer,
  SERVICES, PROCESS_STEPS, INDUSTRIES, FAQS,
};
