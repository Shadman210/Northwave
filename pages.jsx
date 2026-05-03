/* global React, NW */
const { useState: useStateP } = React;
const { Icon: I2, BrandMark: BM, SERVICES: SVC2, PROCESS_STEPS: PS2 } = NW;

/* ============== Services Page ============== */
function ServicesPage({ navigate }) {
  const detailed = [
    { num:"01", icon:"ai", title:"AI & Machine Learning",
      lead:"We help enterprises move from prototype to production with predictive models, computer vision, and LLM-powered applications — backed by full MLOps tooling and explainability.",
      feats:["Custom model training","LLM fine-tuning & RAG","Computer vision pipelines","Forecasting & time-series","ML platform engineering","Model governance & audit"] },
    { num:"02", icon:"cloud", title:"Cloud & Platform Engineering",
      lead:"Cloud strategy, migrations, and platform engineering across AWS, GCP, and Azure. We design landing zones that satisfy auditors and let your engineers ship on day one.",
      feats:["Migration & modernization","Multi-cloud landing zones","Kubernetes platforms","Cost optimization","FinOps practice","SRE & observability"] },
    { num:"03", icon:"code", title:"Custom Software Development",
      lead:"Web, mobile, and back-office systems built for regulated workflows. Senior engineers, modern stacks, code you can read in five years.",
      feats:["Web applications","iOS & Android","Internal tooling","API platforms","Modernizing legacy","Design systems"] },
    { num:"04", icon:"shield", title:"Cybersecurity",
      lead:"From threat modeling to 24/7 SOC, we operationalize security across people, process, and platform — aligned to ISO 27001 and SOC 2 controls.",
      feats:["Security audits","Penetration testing","Zero-trust architecture","SOC services","Incident response","Compliance programs"] },
    { num:"05", icon:"data", title:"Data Engineering",
      lead:"Build the data foundation that AI and BI both depend on. Lakehouse architectures, real-time ingestion, governance, and contracts your team will trust.",
      feats:["Lakehouse architecture","Real-time pipelines","Data governance","Metric layers","Self-serve BI","Data contracts"] },
    { num:"06", icon:"device", title:"IoT & Edge Systems",
      lead:"Secure, fleet-scale IoT platforms with reliable telemetry, OTA updates, and inference at the edge — designed for industrial reality, not lab conditions.",
      feats:["Connected device platforms","Edge ML inference","OTA firmware delivery","Industrial protocols","Telemetry & analytics","Lifecycle management"] },
  ];
  return (
    <>
      <section className="page-hero">
        <div className="hero-grid-bg"></div>
        <div className="container" style={{position:"relative", zIndex:1}}>
          <div className="breadcrumb">// <span>Services</span></div>
          <h1>Six practices, staffed by senior engineers and held to one accountable team.</h1>
          <p>Pick a single practice or buy them as a system. Either way, you get the same standards: discovery before code, written architecture, weekly demos, no surprises.</p>
        </div>
      </section>

      <section style={{paddingTop:32}}>
        <div className="container">
          {detailed.map(s => {
            const Ic = I2[s.icon];
            return (
              <div key={s.num} className="svc-detail-row">
                <div>
                  <div className="num">{s.num} / 06</div>
                  <div className="svc-icon" style={{marginBottom:16}}><Ic/></div>
                  <h3>{s.title}</h3>
                </div>
                <div>
                  <p className="lead">{s.lead}</p>
                  <div className="svc-features">
                    {s.feats.map(f => (
                      <div key={f} className="svc-feat"><I2.check/> <span>{f}</span></div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <NW.CtaBanner navigate={navigate}/>
    </>
  );
}

/* ============== About Page ============== */
function AboutPage({ navigate }) {
  const values = [
    { num:"01", h:"Senior by default", p:"Our minimum bar is a senior engineer. No layered consultancy, no juniors learning on your dime." },
    { num:"02", h:"Written, not whispered", p:"Decisions live in documents. Briefs, ADRs, runbooks — readable in five years, not five minutes." },
    { num:"03", h:"Audit-ready as standard", p:"Every system we ship is built to pass an external audit. ISO and SOC are the floor." },
    { num:"04", h:"Operate what we ship", p:"We stay on the pager. Engagements end when the system is healthy — not when the build is done." },
    { num:"05", h:"Boring tools, sharp minds", p:"We optimize for boring infrastructure and clear thinking. Novel where it earns its keep." },
    { num:"06", h:"Calm communication", p:"Weekly written updates. Predictable cadence. No theatre, no fire-drills, no surprise invoices." },
  ];
  const team = [
    { name:"Marek Petrović", role:"Founder & CEO" },
    { name:"Aiko Tanaka", role:"VP, AI Practice" },
    { name:"Daniel Osei", role:"VP, Cloud & Platform" },
    { name:"Léa Bernard", role:"VP, Security" },
    { name:"Rohan Iyer", role:"Principal Architect" },
    { name:"Sara Lindqvist", role:"Head of Delivery" },
    { name:"Mateo Reyes", role:"Head of Design" },
    { name:"Yuki Whelan", role:"Chief of Staff" },
  ];
  return (
    <>
      <section className="page-hero">
        <div className="hero-grid-bg"></div>
        <div className="container" style={{position:"relative", zIndex:1}}>
          <div className="breadcrumb">// <span>About</span></div>
          <h1>A 320-person engineering studio, run with the discipline of a small one.</h1>
          <p>Founded in 2013 in Berlin, Northwave grew up serving European banks and regulated platforms. Today we work with enterprise teams in 14 countries — and we still write a weekly engineering update by hand.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="about-mission">
            <div><span className="eyebrow">Our mission</span></div>
            <div>
              <p>Most enterprise software is built under conditions that almost guarantee its failure. Vague briefs, rotating contractors, decisions made in slide decks, code shipped with no clear owner.</p>
              <p>Northwave exists to be the reliable counter-example. We design engagements the way a serious engineering team would — written, sequenced, owned end-to-end. We earn long client relationships not by retainer pressure, but by being calm to work with and honest about trade-offs.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{paddingTop:0}}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Operating principles</span>
            <h2>Six commitments we hold ourselves to.</h2>
          </div>
          <div className="values-grid">
            {values.map(v => (
              <div key={v.num} className="card value-card">
                <div className="num">{v.num}</div>
                <h3>{v.h}</h3>
                <p>{v.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{paddingTop:0}}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Leadership</span>
            <h2>Eight humans accountable for the work.</h2>
          </div>
          <div className="team-grid">
            {team.map(t => (
              <div key={t.name} className="team-card">
                <div className="team-photo"></div>
                <div className="team-name">{t.name}</div>
                <div className="team-role">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NW.CtaBanner navigate={navigate}/>
    </>
  );
}

/* ============== Case Study Page ============== */
function CasePage({ navigate }) {
  return (
    <>
      <section className="page-hero">
        <div className="hero-grid-bg"></div>
        <div className="container" style={{position:"relative", zIndex:1}}>
          <div className="breadcrumb">// <span>Case study · Atlas Bank</span></div>
          <h1>Cutting card-fraud losses by 38% — and rebuilding how a Tier-1 bank reasons about risk.</h1>
          <p>How Northwave designed and shipped a real-time fraud-detection platform that processes 12.4M decisions per day with explainable models the auditors signed off on.</p>
          <div className="cs-hero-visual"></div>
        </div>
      </section>

      <section style={{paddingTop:32, paddingBottom:0}}>
        <div className="container">
          <div className="cs-meta-grid">
            <div className="cs-meta-cell"><div className="cs-meta-l">Client</div><div className="cs-meta-v">Atlas Bank</div></div>
            <div className="cs-meta-cell"><div className="cs-meta-l">Industry</div><div className="cs-meta-v">Tier-1 Retail Banking</div></div>
            <div className="cs-meta-cell"><div className="cs-meta-l">Engagement</div><div className="cs-meta-v">14 months · 28 engineers</div></div>
            <div className="cs-meta-cell"><div className="cs-meta-l">Practices</div><div className="cs-meta-v">AI/ML · Data · Cloud</div></div>
          </div>
        </div>
      </section>

      <section style={{padding:0}}>
        <div className="container">
          <div className="cs-content">
            <div><span className="eyebrow">The challenge</span></div>
            <div>
              <h2>A fraud system held together by tribal knowledge.</h2>
              <p>Atlas Bank's existing fraud system — built across a decade by three different vendors — was producing 31% false-positive rates and missing entire classes of card-not-present attacks. Worse, the rules logic lived in a six-thousand-line stored procedure that only one person fully understood.</p>
              <p>The risk team wanted a real-time platform with explainable decisions. The compliance team wanted models the regulator could read. The engineering team wanted to delete the stored procedure forever.</p>
              <h3>Constraints we inherited</h3>
              <ul>
                <li>Sub-100ms decision SLA across 9 markets</li>
                <li>Full explainability — every decision auditable</li>
                <li>Zero downtime cutover from the legacy system</li>
                <li>EU residency for all model-training data</li>
              </ul>
            </div>
          </div>

          <div className="cs-content" style={{borderTop:"1px solid var(--border)"}}>
            <div><span className="eyebrow">Our approach</span></div>
            <div>
              <h2>Three pods, one platform, parallel runs.</h2>
              <p>We split the build into a Models pod, a Platform pod, and a Decisioning pod — each pod operating in two-week increments with shared architecture reviews.</p>
              <p>Rather than a big-bang launch, we ran the new platform in shadow mode against production traffic for four months — letting the risk team build trust in the model before any real money moved through it.</p>
              <h3>What we shipped</h3>
              <ul>
                <li>A gradient-boosted ensemble with SHAP explanations on every decision</li>
                <li>A Kafka-based event spine with 42ms P95 end-to-end latency</li>
                <li>An auditor-facing console replacing the legacy stored procedure</li>
                <li>An MLOps stack: feature store, model registry, drift monitoring, automated retraining</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section style={{paddingTop:32}}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Results</span>
            <h2>Numbers we're allowed to publish.</h2>
          </div>
          <div className="cs-results-row">
            <div className="cs-result"><div className="cs-result-v">-38%</div><div className="cs-result-l">Year-on-year card fraud losses</div></div>
            <div className="cs-result"><div className="cs-result-v">42ms</div><div className="cs-result-l">P95 decisioning latency</div></div>
            <div className="cs-result"><div className="cs-result-v">-67%</div><div className="cs-result-l">False positives vs legacy</div></div>
            <div className="cs-result"><div className="cs-result-v">12.4M</div><div className="cs-result-l">Daily decisions processed</div></div>
          </div>

          <div style={{padding:"32px 0", borderTop:"1px solid var(--border)"}}>
            <div className="case-quote" style={{maxWidth:"60ch", fontSize:24}}>
              "Northwave didn't sell us a product, they rebuilt how our risk team thinks. Eighteen months later, the platform is still theirs to be proud of."
            </div>
            <div className="case-author"><strong>Helena Marsh</strong> — Chief Risk Officer, Atlas Bank</div>
          </div>
        </div>
      </section>

      <NW.CtaBanner navigate={navigate}/>
    </>
  );
}

/* ============== Contact Page ============== */
function ContactPage() {
  const [budget, setBudget] = useStateP("100k–250k");
  const [submitted, setSubmitted] = useStateP(false);
  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <>
      <section className="page-hero">
        <div className="hero-grid-bg"></div>
        <div className="container" style={{position:"relative", zIndex:1}}>
          <div className="breadcrumb">// <span>Contact</span></div>
          <h1>Tell us where you're stuck. We'll write back within two business days.</h1>
          <p>Every inquiry is read by a partner. If we're not the right team for your problem, we'll say so — and where we can, we'll point you to one we trust.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="contact-grid">
            <div>
              {submitted ? (
                <div className="success-state">
                  <div className="svc-icon" style={{margin:"0 auto 16px"}}><I2.check/></div>
                  <h3>Got it — thanks for reaching out.</h3>
                  <p style={{marginTop:8}}>A partner will reply within two business days. In the meantime, feel free to read our recent case study.</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={onSubmit}>
                  <div className="form-row">
                    <div className="field"><label>Full name</label><input type="text" placeholder="Helena Marsh" required/></div>
                    <div className="field"><label>Work email</label><input type="email" placeholder="helena@company.com" required/></div>
                  </div>
                  <div className="form-row">
                    <div className="field"><label>Company</label><input type="text" placeholder="Atlas Bank" required/></div>
                    <div className="field"><label>Role</label><input type="text" placeholder="Chief Risk Officer"/></div>
                  </div>
                  <div className="field">
                    <label>Practice you're interested in</label>
                    <select>
                      <option>AI &amp; Machine Learning</option>
                      <option>Cloud &amp; Platform Engineering</option>
                      <option>Custom Software Development</option>
                      <option>Cybersecurity</option>
                      <option>Data Engineering</option>
                      <option>IoT &amp; Edge Systems</option>
                      <option>Not sure yet — help me scope it</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Approximate budget</label>
                    <div className="budget-pills">
                      {["< 100k","100k–250k","250k–500k","500k–1M","1M+","TBD"].map(b => (
                        <button key={b} type="button" className={"budget-pill" + (budget===b?" active":"")} onClick={()=>setBudget(b)}>{b}</button>
                      ))}
                    </div>
                  </div>
                  <div className="field">
                    <label>What are you trying to ship?</label>
                    <textarea placeholder="A short paragraph is plenty. Where you are, where you want to be, what's blocking you."></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{alignSelf:"flex-start"}}>
                    Send inquiry <I2.arrow/>
                  </button>
                </form>
              )}
            </div>

            <div className="contact-info">
              <div className="contact-block">
                <h4>Email</h4>
                <div className="contact-block-line"><I2.mail/> hello@northwave.io</div>
                <div className="contact-block-line"><I2.mail/> partnerships@northwave.io</div>
              </div>
              <div className="contact-block">
                <h4>Phone</h4>
                <div className="contact-block-line"><I2.phone/> +49 30 5557 0420 (Berlin)</div>
                <div className="contact-block-line"><I2.phone/> +65 6818 5544 (Singapore)</div>
                <div className="contact-block-line"><I2.phone/> +1 416 555 0188 (Toronto)</div>
              </div>
              <div className="contact-block">
                <h4>Visit</h4>
                <div className="contact-block-line"><I2.pin/> Friedrichstraße 68, 10117 Berlin</div>
                <div className="contact-block-line"><I2.pin/> 8 Cross Street, Singapore 048424</div>
                <div className="contact-block-line"><I2.pin/> 100 King Street W, Toronto ON</div>
              </div>
              <div className="contact-block" style={{background:"var(--accent-soft)", borderColor:"transparent"}}>
                <h4 style={{color:"var(--accent)"}}>Response promise</h4>
                <p style={{fontSize:14.5, color:"var(--text)"}}>Every inquiry is read by a partner within one business day. We reply with substance — not a templated meeting request.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

window.NW.ServicesPage = ServicesPage;
window.NW.AboutPage = AboutPage;
window.NW.CasePage = CasePage;
window.NW.ContactPage = ContactPage;
