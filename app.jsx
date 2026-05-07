/* =========================================================
   Khodiyar Infotech — Homepage Sections (JSX)
   ========================================================= */

const { useState } = React;

/* ---------- Reusable bits ---------- */

const ArrowRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
  </svg>
);

const Bracket = ({ side = 'left', color = 'var(--accent)' }) => (
  <span aria-hidden="true" style={{
    display: 'inline-block',
    width: 14, height: 28,
    borderTop: `2px solid ${color}`,
    borderBottom: `2px solid ${color}`,
    [side === 'left' ? 'borderLeft' : 'borderRight']: `2px solid ${color}`,
    verticalAlign: 'middle',
    marginInline: 8
  }}/>
);

/* ---------- HEADER ---------- */
function Header() {
  return (
    <header className="site-header">
      <div className="container inner">
        <a href="#" className="brand">
          <div className="brand-mark"><span>K</span></div>
          <div className="brand-name">
            <span>Khodiyar Infotech</span>
            <small>SOLIDWORKS Solutions Partner</small>
          </div>
        </a>
        <nav className="nav">
          <a href="#" className="active">Home</a>
          <a href="#software">Software</a>
          <a href="#services">Services</a>
          <a href="#training">Training</a>
          <a href="#about">Who We Are</a>
          <a href="#contact">Contact Us</a>
        </nav>
        <div className="header-actions">
          <a href="#" className="demo-link">Book Demo →</a>
          <a href="#" className="btn btn-primary btn-sm">Request a Quote</a>
        </div>
      </div>
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  const trust = [
    'Software Consultation',
    'Licensing Guidance',
    'Training & Support',
    'Implementation Assistance'
  ];
  const quick = [
    { num: '01', title: '3D CAD Design' },
    { num: '02', title: 'Simulation' },
    { num: '03', title: 'Data Management' },
    { num: '04', title: 'Manufacturing' },
    { num: '05', title: 'Training & Support' }
  ];
  return (
    <section className="hero">
      <div className="cad-grid" />
      <div className="hero-glow" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="dot" />
            Authorized SOLIDWORKS Solutions Partner
          </div>
          <h1>
            SOLIDWORKS<br />
            Solutions, Training<br />
            &amp; Support for <span className="underline">Modern</span><br />
            Engineering Teams.
          </h1>
          <p className="lead">
            Get the right SOLIDWORKS software, licensing guidance, implementation support,
            and expert training from Khodiyar Infotech — your local enablement partner for
            engineering excellence.
          </p>
          <div className="hero-cta">
            <a href="#" className="btn btn-primary">
              Request a Quote <ArrowRight />
            </a>
            <a href="#software" className="btn btn-ghost-light">
              Explore Software
            </a>
          </div>
          <div className="trust-row">
            {trust.map(t => <div key={t} className="item">{t}</div>)}
          </div>
        </div>

        {/* CAD viewport mock */}
        <div className="hero-viewport">
          <div className="vp-toolbar">
            <span className="dot red" />
            <span className="dot" />
            <span className="dot" />
            <span className="label">VIEWPORT // ASSEMBLY_01.SLDASM</span>
            <span className="spacer" />
            <span>ISO · 1:1 · MM</span>
          </div>

          <div className="vp-grid" />

          <div className="vp-corner" style={{ top: 52, left: 16 }}>+ X 0.000</div>
          <div className="vp-corner" style={{ top: 52, right: 16 }}>FRONT</div>

          <div className="model">
            <div className="ring r1" />
            <div className="ring r2" />
            <div className="ring r3" />
            <div className="ring r4" />
            <div className="axis a1" />
            <div className="axis a2" />
            <div className="axis a3" />
            <div className="node n1" />
            <div className="node n2" />
            <div className="node n3" />
            <div className="core" />
          </div>

          <div className="vp-anno left" style={{ top: '32%', left: 16 }}>
            <span>Ø 142.0</span>
            <span className="leader" />
          </div>
          <div className="vp-anno right" style={{ top: '62%', right: 16 }}>
            <span>R 38.5</span>
            <span className="leader" />
          </div>

          <div className="vp-axes">
            <svg viewBox="0 0 64 64" fill="none">
              <line x1="32" y1="48" x2="32" y2="14" stroke="#fff" strokeWidth="1.2" />
              <text x="29" y="10" fill="#fff" fontSize="9" fontFamily="monospace">Z</text>
              <line x1="32" y1="48" x2="56" y2="56" stroke="#E41C0A" strokeWidth="1.2" />
              <text x="56" y="60" fill="#E41C0A" fontSize="9" fontFamily="monospace">X</text>
              <line x1="32" y1="48" x2="8" y2="56" stroke="#848AA0" strokeWidth="1.2" />
              <text x="2" y="60" fill="#848AA0" fontSize="9" fontFamily="monospace">Y</text>
            </svg>
          </div>

          <div className="vp-readout">
            <span><strong>RPS</strong> 60</span>
            <span><strong>VERTS</strong> 18,432</span>
            <span><strong>STATUS</strong> READY</span>
          </div>
        </div>
      </div>

      {/* Quick solution strip */}
      <div className="container">
        <div className="quick-cards">
          <div className="row">
            {quick.map(q => (
              <div className="qc" key={q.num}>
                <span className="qc-num">{q.num}</span>
                <span className="qc-title">{q.title}</span>
                <span className="qc-arrow"><ArrowRight /></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- INTRO ---------- */
function Intro() {
  const cards = [
    { num: '01', title: 'Software Consultation', desc: 'Understand your workflow and choose the right SOLIDWORKS solution for your team.' },
    { num: '02', title: 'Licensing Guidance',     desc: 'Get clarity on product options, packages, and deployment models that fit you.' },
    { num: '03', title: 'Training & Support',     desc: 'Help your team use SOLIDWORKS with better speed, confidence, and accuracy.' }
  ];
  return (
    <section className="intro">
      <div className="container">
        <div className="grid">
          <div>
            <span className="eyebrow">// 01 — Who We Are</span>
            <h2 className="display" style={{ marginTop: 18 }}>
              Your Local <span className="mark">Partner</span> for SOLIDWORKS Success.
            </h2>
            <p className="lead">
              Khodiyar Infotech helps businesses select, deploy, and adopt SOLIDWORKS solutions
              with confidence. From software consultation to training and technical support,
              we guide engineering teams at every stage of their product development journey.
            </p>
          </div>
          <div className="value-cards">
            {cards.map(c => (
              <div className="value-card" key={c.num}>
                <div className="num">[{c.num}]</div>
                <div>
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </div>
                <div className="chev"><ArrowRight /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SOFTWARE SOLUTIONS ---------- */
function SoftwareSolutions() {
  // Simple line-style technical icons
  const Ico = {
    cube: (
      <svg viewBox="0 0 56 56" fill="none">
        <path d="M28 6L48 17v22L28 50 8 39V17z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 17l20 11 20-11M28 28v22" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    layers: (
      <svg viewBox="0 0 56 56" fill="none">
        <path d="M28 6L8 16l20 10 20-10z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 28l20 10 20-10M8 40l20 10 20-10" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    wave: (
      <svg viewBox="0 0 56 56" fill="none">
        <path d="M6 28c4-10 8-10 12 0s8 10 12 0 8-10 12 0 8 10 8 0" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="28" cy="28" r="22" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    factory: (
      <svg viewBox="0 0 56 56" fill="none">
        <path d="M6 50V24l12 6V18l12 8V14l14 8v28z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M14 38h6M26 38h6M38 38h6" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    gear: (
      <svg viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="10" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M28 4v8M28 44v8M52 28h-8M12 28H4M44.97 11.03l-5.66 5.66M16.69 39.31l-5.66 5.66M44.97 44.97l-5.66-5.66M16.69 16.69l-5.66-5.66" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    eye: (
      <svg viewBox="0 0 56 56" fill="none">
        <path d="M4 28s8-14 24-14 24 14 24 14-8 14-24 14S4 28 4 28z" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="28" cy="28" r="6" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    )
  };

  const cats = [
    { num: '01', icon: Ico.cube,    title: 'Design & Engineering',
      desc: 'Powerful 3D and 2D CAD tools for product modeling, drawings, and engineering documentation.',
      tags: ['SW Design', 'xDesign', '3D Sculptor', 'DraftSight', 'Electrical', 'MBD'] },
    { num: '02', icon: Ico.layers,  title: 'Data Management & Collaboration',
      desc: 'Manage files, revisions, and approvals across distributed engineering teams.',
      tags: ['SW PDM', 'Cloud Services', '3DEXPERIENCE', 'Project Planner'] },
    { num: '03', icon: Ico.wave,    title: 'Simulation',
      desc: 'Validate strength, motion, flow, and electromagnetic behavior before manufacturing.',
      tags: ['Simulation', 'Flow', 'Plastics', 'Electromagnetics'] },
    { num: '04', icon: Ico.factory, title: 'Manufacturing ERP',
      desc: 'End-to-end ERP and shop-floor systems for discrete manufacturers.',
      tags: ['DELMIAWorks', 'QMS', 'Warehouse', 'Supply Chain'] },
    { num: '05', icon: Ico.gear,    title: 'Manufacturing & Production',
      desc: 'Streamline CAM, inspection, programming, and factory simulation workflows.',
      tags: ['SW CAM', 'Inspection', 'NC Shop Floor', 'Robot Programmer'] },
    { num: '06', icon: Ico.eye,     title: 'Marketing & Sales',
      desc: 'Create photorealistic renders and communicate products with confidence.',
      tags: ['Visualize', 'Visualize Boost', 'Composer', '3D Render'] }
  ];

  return (
    <section className="software section-pad" id="software">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">// 02 — Software Catalog</span>
            <h2 className="display" style={{ marginTop: 18 }}>
              Explore SOLIDWORKS<br />Software Solutions.
            </h2>
          </div>
          <p className="lead">
            From design and engineering to simulation, manufacturing, collaboration, and
            visualization — Khodiyar Infotech helps you access the right tools for your workflow.
          </p>
        </div>

        <div className="software-grid">
          {cats.map(c => (
            <div className="sw-card" key={c.num}>
              <span className="sw-num">{`> CAT.${c.num}`}</span>
              <div className="sw-icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p className="desc">{c.desc}</p>
              <div className="sw-tags">
                {c.tags.map(t => <span className="tag" key={t}>{t}</span>)}
              </div>
              <span className="sw-cta">View Products <ArrowRight size={12} /></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FEATURED PRODUCTS ---------- */
function FeaturedProducts() {
  const products = [
    { tag: 'CAD',        title: 'SOLIDWORKS Design',    desc: 'Professional 3D CAD for product design, modeling, drawings, and documentation.', specs: 'V.2026 · DESKTOP' },
    { tag: 'CLOUD',      title: 'SOLIDWORKS xDesign',    desc: 'Browser-based product design tools for cloud-connected teams.',                  specs: '3DEXPERIENCE' },
    { tag: '2D',         title: 'DraftSight 2D CAD',     desc: 'Professional 2D drafting and documentation software for technical drawings.',  specs: 'V.2026 · DESKTOP' },
    { tag: 'SIMULATE',   title: 'SOLIDWORKS Simulation', desc: 'Validate performance, strength, motion, and behavior before manufacturing.',   specs: 'FEA · CFD' },
    { tag: 'PDM',        title: 'SOLIDWORKS PDM',        desc: 'Manage design files, revisions, approvals, and engineering collaboration.',    specs: 'PRO · STANDARD' },
    { tag: 'VISUALIZE',  title: 'SOLIDWORKS Visualize',  desc: 'Create high-quality renders and product visuals from your 3D CAD data.',       specs: 'GPU RENDER' }
  ];
  return (
    <section className="products section-pad">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">// 03 — Featured Catalog</span>
            <h2 className="display" style={{ marginTop: 18 }}>
              Popular SOLIDWORKS Products.
            </h2>
          </div>
          <p className="lead">
            A curated selection of the SOLIDWORKS products engineering teams reach for most.
            Compare, request a quote, or schedule a demo with our team.
          </p>
        </div>

        <div className="product-grid">
          {products.map((p, i) => (
            <article className="product-card" key={p.title}>
              <div className="product-thumb placeholder">
                <span className="ph-corner tl" />
                <span className="ph-corner tr" />
                <span className="ph-corner bl" />
                <span className="ph-corner br" />
                <span className="ph-coord" style={{ top: 10, left: 24 }}>0,0</span>
                <span className="ph-coord" style={{ bottom: 10, right: 24 }}>1920,1080</span>
                {`PRODUCT_${String(i+1).padStart(2,'0')}.PNG`}
              </div>
              <div className="product-body">
                <span className="product-tag">{p.tag}</span>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
                <div className="product-foot">
                  <span className="specs">{p.specs}</span>
                  <a href="#" className="arrow-link">Learn More <ArrowRight size={12} /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY CHOOSE / PROCESS ---------- */
function WhyChoose() {
  const steps = [
    { num: 1, label: 'Discovery',  title: 'Understand Your Requirement',  desc: 'We first understand your design process, team size, industry, and workflow.' },
    { num: 2, label: 'Recommend',  title: 'Recommend the Right Solution', desc: 'We help you choose the right SOLIDWORKS product, package, and deployment option.' },
    { num: 3, label: 'Implement',  title: 'Support Setup & Implementation', desc: 'We assist with installation, onboarding, and workflow setup.' },
    { num: 4, label: 'Enable',     title: 'Train Your Team',              desc: 'We provide practical training so your team works faster and more confidently.' }
  ];
  return (
    <section className="why section-pad" id="about">
      <div className="cad-grid" />
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">// 04 — Enablement Partner</span>
            <h2 className="display" style={{ marginTop: 18 }}>
              More Than Software.<br />
              A <span style={{ color: 'var(--accent)' }}>Complete</span> SOLIDWORKS Enablement Partner.
            </h2>
          </div>
          <p className="lead">
            Our four-step engagement model takes you from initial requirement to a confident,
            trained team — without the friction of self-service software vendors.
          </p>
        </div>

        <div className="process">
          {steps.map(s => (
            <div className="step" key={s.num}>
              <div className="step-num">0{s.num}</div>
              <span className="step-label">{`/// ${s.label}`}</span>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- INDUSTRIES ---------- */
function Industries() {
  const Illu = {
    gear: (<svg viewBox="0 0 140 140" fill="none"><circle cx="70" cy="70" r="20" stroke="currentColor" strokeWidth="1.5"/><circle cx="70" cy="70" r="50" stroke="currentColor" strokeWidth="1.5"/><path d="M70 10v20M70 110v20M10 70h20M110 70h20M27 27l14 14M99 99l14 14M113 27L99 41M27 113l14-14" stroke="currentColor" strokeWidth="1.5"/></svg>),
    cube: (<svg viewBox="0 0 140 140" fill="none"><path d="M70 20l50 28v44L70 120 20 92V48z" stroke="currentColor" strokeWidth="1.5"/><path d="M20 48l50 28 50-28M70 76v44" stroke="currentColor" strokeWidth="1.5"/></svg>),
    car: (<svg viewBox="0 0 140 140" fill="none"><path d="M20 86l14-30h72l14 30v18H20zM44 104a8 8 0 1 0 16 0 8 8 0 0 0-16 0zM80 104a8 8 0 1 0 16 0 8 8 0 0 0-16 0z" stroke="currentColor" strokeWidth="1.5"/></svg>),
    pencil: (<svg viewBox="0 0 140 140" fill="none"><path d="M30 110L20 130l20-10 70-70-10-10z" stroke="currentColor" strokeWidth="1.5"/><path d="M90 50l10-10" stroke="currentColor" strokeWidth="1.5"/></svg>),
    wrench: (<svg viewBox="0 0 140 140" fill="none"><path d="M30 110l50-50M50 60a20 20 0 1 1 20 20" stroke="currentColor" strokeWidth="1.5"/><circle cx="34" cy="106" r="6" stroke="currentColor" strokeWidth="1.5"/></svg>),
    cap: (<svg viewBox="0 0 140 140" fill="none"><path d="M20 60l50-20 50 20-50 20zM40 70v30c0 10 60 10 60 0V70" stroke="currentColor" strokeWidth="1.5"/></svg>),
    building: (<svg viewBox="0 0 140 140" fill="none"><path d="M30 120V40l40-20 40 20v80zM50 60h12v12H50zM78 60h12v12H78zM50 88h12v12H50zM78 88h12v12H78z" stroke="currentColor" strokeWidth="1.5"/></svg>)
  };

  const inds = [
    { num: '01', name: 'Manufacturing',          illu: Illu.gear, wide: true,
      desc: 'From process plants to discrete production lines — we help engineering teams scale CAD, PDM, and simulation across operations.' },
    { num: '02', name: 'Industrial Equipment',   illu: Illu.wrench },
    { num: '03', name: 'Automotive Components',  illu: Illu.car },
    { num: '04', name: 'Product Design',         illu: Illu.cube },
    { num: '05', name: 'Engineering Services',   illu: Illu.pencil },
    { num: '06', name: 'Education & Training',   illu: Illu.cap },
    { num: '07', name: 'Architecture & Tech',    illu: Illu.building }
  ];

  return (
    <section className="industries section-pad">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">// 05 — Who We Serve</span>
            <h2 className="display" style={{ marginTop: 18 }}>Built for Teams<br/>Designing Real Products.</h2>
          </div>
          <p className="lead">
            We work with manufacturers, designers, educators, and engineering services firms
            across India who depend on SOLIDWORKS in their daily workflow.
          </p>
        </div>

        <div className="ind-grid">
          {inds.map(i => (
            <div className={`ind-card${i.wide ? ' wide' : ''}`} key={i.num}>
              <span className="ind-num">{`[${i.num}]`}</span>
              <h4>{i.name}</h4>
              {i.desc && <p>{i.desc}</p>}
              {!i.wide && <div className="ind-illu">{i.illu}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES + TRAINING SPLIT ---------- */
function ServicesSplit() {
  const services = [
    'License consultation',
    'Installation guidance',
    'Implementation support',
    'CAD workflow guidance',
    'Technical assistance',
    'Product selection support'
  ];
  const training = [
    'Beginner training',
    'Advanced CAD training',
    'Team onboarding',
    'Product-specific training',
    'Practical workflow-based learning'
  ];
  return (
    <section className="services-split section-pad" id="services">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">// 06 — Services & Training</span>
            <h2 className="display" style={{ marginTop: 18 }}>
              Two Pillars. One<br/>Enablement Engine.
            </h2>
          </div>
          <p className="lead">
            Whether you need licensing and implementation help or hands-on team training,
            we cover the full lifecycle of SOLIDWORKS adoption.
          </p>
        </div>

        <div className="split-grid">
          <div className="split-card dark">
            <span className="split-eyebrow">// SVC.01</span>
            <h3>SOLIDWORKS Services</h3>
            <p className="lead">
              Buy with confidence and deploy with clarity. We handle the technical lift so your
              team can stay focused on engineering.
            </p>
            <ul className="split-list">
              {services.map(s => <li key={s}>{s}</li>)}
            </ul>
            <div className="split-foot">
              <span className="meta">{`> 06 INCLUDED CAPABILITIES`}</span>
              <a href="#" className="btn btn-primary btn-sm">Explore Services <ArrowRight size={12}/></a>
            </div>
          </div>

          <div className="split-card navy" id="training">
            <span className="split-eyebrow">// SVC.02</span>
            <h3>Professional SOLIDWORKS Training</h3>
            <p className="lead">
              From a first-time CAD user to seasoned product engineer, our programs are
              designed around real workflows — not theory.
            </p>
            <ul className="split-list">
              {training.map(s => <li key={s}>{s}</li>)}
            </ul>
            <div className="split-foot">
              <span className="meta">{`> 05 PROGRAM TRACKS`}</span>
              <a href="#" className="btn btn-primary btn-sm">View Training Programs <ArrowRight size={12}/></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- STATS ---------- */
function Stats() {
  const stats = [
    { num: '500',  suffix: '+', label: 'Engineering Professionals Supported',  tag: 'Track Record' },
    { num: '10',   suffix: '+', label: 'SOLIDWORKS Solution Areas Covered',     tag: 'Catalog Depth' },
    { num: '24',   suffix: '/7', label: 'Local Support for Engineering Teams',  tag: 'Coverage' },
    { num: '100',  suffix: '%', label: 'Training & Implementation Expertise',   tag: 'Capability' }
  ];
  return (
    <section className="stats section-pad">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">// 07 — Track Record</span>
            <h2 className="display" style={{ marginTop: 18 }}>
              Helping Engineering Teams<br/>Work Smarter.
            </h2>
          </div>
          <p className="lead">
            Numbers we are proud of — and the people, projects, and engineering wins behind them.
          </p>
        </div>

        <div className="stat-grid">
          {stats.map(s => (
            <div className="stat" key={s.label}>
              <span className="stat-tag">{`/ ${s.tag}`}</span>
              <div className="stat-num">{s.num}<span className="suffix">{s.suffix}</span></div>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- DARK CTA BAND ---------- */
function CTABand() {
  return (
    <section className="cta-band">
      <div className="cad-grid" />
      <div className="ribbon" />
      <div className="container inner">
        <div>
          <span className="eyebrow muted-dark">// Ready to Talk</span>
          <h2 style={{ marginTop: 18 }}>
            Need Help Choosing the Right<br/>
            <span className="accent">SOLIDWORKS</span> Solution?
          </h2>
          <p>
            Talk to Khodiyar Infotech and get clear guidance before you invest in software,
            licensing, training, or implementation. We'll meet you where your team is.
          </p>
          <div className="cta-actions">
            <a href="#" className="btn btn-primary">Request a Quote <ArrowRight /></a>
            <a href="#" className="btn btn-ghost-light">Contact Us</a>
          </div>
        </div>

        <div className="cta-mini">
          <div className="row"><span className="k">Response Time</span><span className="v accent">&lt; 24h</span></div>
          <div className="row"><span className="k">Free Consultation</span><span className="v">Included</span></div>
          <div className="row"><span className="k">Quote Validity</span><span className="v">30 Days</span></div>
          <div className="row"><span className="k">Demo Available</span><span className="v">On-Site / Online</span></div>
          <div className="row"><span className="k">Languages</span><span className="v">EN · HI · GU</span></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const items = [
    { q: 'Which SOLIDWORKS product is right for my company?',
      a: 'Our consultation begins by understanding your team size, industry, current workflow, and where the bottlenecks are. From there we recommend the SOLIDWORKS product, package, and deployment model that fits — not the most expensive one.' },
    { q: 'Can Khodiyar Infotech help with installation?',
      a: 'Yes. We provide installation, license activation, network configuration, PDM vault setup, and post-deployment troubleshooting as part of our standard onboarding.' },
    { q: 'Do you provide SOLIDWORKS training?',
      a: 'We run beginner, advanced, and product-specific training programs, plus custom team onboarding sessions tailored to your real engineering workflows.' },
    { q: 'Can I request a quote or demo before buying?',
      a: 'Absolutely. We provide free consultations, product demos (online or on-site), and detailed quotes with no pressure to commit.' }
  ];
  const [open, setOpen] = useState(0);
  return (
    <section className="faq section-pad">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">// 08 — Common Questions</span>
            <h2 className="display" style={{ marginTop: 18 }}>
              Common Questions<br/>Before Buying SOLIDWORKS.
            </h2>
          </div>
          <p className="lead">
            Quick answers to the questions our partners ask most often. Need more depth?
            Reach out and we'll walk you through it.
          </p>
        </div>

        <div className="faq-list">
          {items.map((it, idx) => (
            <div key={idx} className={`faq-item${open === idx ? ' open' : ''}`}>
              <button className="faq-q" onClick={() => setOpen(open === idx ? -1 : idx)}>
                <span className="num">0{idx + 1}</span>
                <span>{it.q}</span>
                <span className="toggle" />
              </button>
              <div className="faq-a">
                <span className="spacer" />
                <p>{it.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  const cols = [
    { title: 'Software', items: ['Design & Engineering', 'Simulation', 'Data Management', 'Manufacturing', 'Marketing & Sales'] },
    { title: 'Services', items: ['Software Consultation', 'Licensing Guidance', 'Implementation Support', 'Technical Support'] },
    { title: 'Training', items: ['Beginner Training', 'Advanced Training', 'Team Training', 'Product Training'] },
    { title: 'Company',  items: ['Who We Are', 'Awards & Recognition', 'Contact Us', 'Request a Quote'] }
  ];
  const Phone = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 3l3-1 2 4-2 1c1 2 2 3 4 4l1-2 4 2-1 3c-7 0-11-4-11-11z" stroke="currentColor" strokeWidth="1.3"/></svg>;
  const Mail  = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="10" stroke="currentColor" strokeWidth="1.3"/><path d="M2 4l6 5 6-5" stroke="currentColor" strokeWidth="1.3"/></svg>;
  const Pin   = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 1c-3 0-5 2-5 5 0 4 5 9 5 9s5-5 5-9c0-3-2-5-5-5z" stroke="currentColor" strokeWidth="1.3"/><circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.3"/></svg>;

  return (
    <footer className="site-footer" id="contact">
      <div className="cad-grid" />
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#" className="brand">
              <div className="brand-mark"><span>K</span></div>
              <div className="brand-name">
                <span>Khodiyar Infotech</span>
                <small>SOLIDWORKS Solutions Partner</small>
              </div>
            </a>
            <p>
              Helping engineering teams choose, buy, implement, learn, and use SOLIDWORKS
              software solutions effectively — across India.
            </p>
            <div className="contact-row">
              <span className="ct"><Phone /> +91 00000 00000</span>
              <span className="ct"><Mail /> hello@khodiyarinfotech.com</span>
              <span className="ct"><Pin /> Ahmedabad · Gujarat · India</span>
            </div>
          </div>
          {cols.map(col => (
            <div className="fcol" key={col.title}>
              <h5>{col.title}</h5>
              <ul>
                {col.items.map(it => <li key={it}><a href="#">{it}</a></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© 2026 Khodiyar Infotech · All rights reserved.</span>
          <div className="links">
            <a href="#">Privacy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Cookies</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- TWEAKS ---------- */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#E41C0A",
  "navy": "#244A72",
  "ink": "#131B23",
  "showGrid": true,
  "rounded": false
}/*EDITMODE-END*/;

function Tweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  React.useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--accent', t.accent);
    r.style.setProperty('--navy', t.navy);
    r.style.setProperty('--ink', t.ink);
    document.querySelectorAll('.cad-grid').forEach(el => {
      el.style.display = t.showGrid ? '' : 'none';
    });
    r.style.setProperty('--radius', t.rounded ? '14px' : '8px');
    r.style.setProperty('--radius-sm', t.rounded ? '10px' : '4px');
  }, [t]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Brand Colors">
        <TweakColor label="Accent" value={t.accent}
          options={['#E41C0A', '#244A72', '#0F8A66', '#D97706']}
          onChange={v => setTweak('accent', v)} />
        <TweakColor label="Navy" value={t.navy}
          options={['#244A72', '#1F3A5F', '#1B5E8C', '#3D2C8A']}
          onChange={v => setTweak('navy', v)} />
        <TweakColor label="Ink" value={t.ink}
          options={['#131B23', '#000000', '#1B1F2A', '#1A2A2A']}
          onChange={v => setTweak('ink', v)} />
      </TweakSection>
      <TweakSection title="Style">
        <TweakToggle label="CAD blueprint grid" value={t.showGrid}
          onChange={v => setTweak('showGrid', v)} />
        <TweakToggle label="Soft rounded corners" value={t.rounded}
          onChange={v => setTweak('rounded', v)} />
      </TweakSection>
    </TweaksPanel>
  );
}

/* ---------- APP ---------- */
function App() {
  return (
    <>
      <Header />
      <Hero />
      <Intro />
      <SoftwareSolutions />
      <FeaturedProducts />
      <WhyChoose />
      <Industries />
      <ServicesSplit />
      <Stats />
      <CTABand />
      <FAQ />
      <Footer />
      <Tweaks />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
