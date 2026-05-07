/* =========================================================
   Khodiyar Infotech — SOLIDWORKS Design Product Page
   ========================================================= */

const { useState } = React;

const ArrowRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
  </svg>
);

/* ---------- Header ---------- */
function Header() {
  return (
    <header className="site-header">
      <div className="container inner">
        <a href="Khodiyar Infotech Homepage.html" className="brand">
          <div className="brand-mark"><span>K</span></div>
          <div className="brand-name">
            <span>Khodiyar Infotech</span>
            <small>SOLIDWORKS Solutions Partner</small>
          </div>
        </a>
        <nav className="nav">
          <a href="Khodiyar Infotech Homepage.html">Home</a>
          <a href="Khodiyar Infotech All Products.html" className="active">Software</a>
          <a href="#">Services</a>
          <a href="#">Training</a>
          <a href="#">Who We Are</a>
          <a href="#">Contact Us</a>
        </nav>
        <div className="header-actions">
          <a href="#" className="demo-link">Book Demo →</a>
          <a href="#" className="btn btn-primary btn-sm">Request a Quote</a>
        </div>
      </div>
    </header>
  );
}

/* ---------- Product Hero ---------- */
function Hero() {
  const badges = ['3D CAD', 'Product Design', 'Documentation', 'Cloud Collaboration', 'Engineering Workflow'];
  const trust = ['Licensing Guidance', 'Training Available', 'Implementation Support', 'Local Expert Assistance'];
  return (
    <section className="pd-hero">
      <div className="cad-grid" />
      <div className="glow" />
      <div className="container grid">
        <div>
          <div className="breadcrumb">
            <a href="Khodiyar Infotech Homepage.html">Home</a>
            <span className="sep">/</span>
            <a href="Khodiyar Infotech All Products.html">Software</a>
            <span className="sep">/</span>
            <a href="Khodiyar Infotech All Products.html#design">Design and Engineering</a>
            <span className="sep">/</span>
            <span className="current">SOLIDWORKS Design</span>
          </div>
          <span className="label-pill"><span className="dot" /> SOLIDWORKS Product</span>
          <h1>SOLIDWORKS<br/><span className="accent">Design</span>.</h1>
          <p className="lead">
            Professional 3D CAD software for product design, modeling, assemblies, drawings,
            documentation, and connected engineering workflows.
          </p>
          <div className="badges">
            {badges.map(b => <span className="b" key={b}>{b}</span>)}
          </div>
          <div className="cta-row">
            <a href="#" className="btn btn-primary">Request a Quote <ArrowRight /></a>
            <a href="#" className="btn btn-ghost-light">Book a Demo</a>
          </div>
          <div className="trust">
            {trust.map(t => <div key={t} className="item">{t}</div>)}
          </div>
        </div>

        <div className="pd-frame">
          <div className="vp-toolbar">
            <span className="dot red" /><span className="dot" /><span className="dot" />
            <span style={{ marginLeft: 8 }}>VIEWPORT // SLDWRKS_DESIGN.SLDPRT</span>
            <span className="spacer" />
            <span>ISO · 1:1 · MM</span>
          </div>
          <div className="vp-grid" />
          <div className="pd-model">
            <div className="ring" />
            <div className="ring r2" />
            <div className="ring r3" />
            <div className="node n1" />
            <div className="node n2" />
            <div className="node n3" />
            <div className="core" />
          </div>
          <div className="pd-anno left" style={{ top: '32%' }}><span>Ø 142.0</span><span className="leader" /></div>
          <div className="pd-anno right" style={{ top: '60%' }}><span>R 38.5</span><span className="leader" /></div>
          <div className="pd-axes">
            <svg viewBox="0 0 64 64" fill="none">
              <line x1="32" y1="48" x2="32" y2="14" stroke="#fff" strokeWidth="1.2" />
              <text x="29" y="10" fill="#fff" fontSize="9" fontFamily="monospace">Z</text>
              <line x1="32" y1="48" x2="56" y2="56" stroke="#E41C0A" strokeWidth="1.2" />
              <text x="56" y="60" fill="#E41C0A" fontSize="9" fontFamily="monospace">X</text>
              <line x1="32" y1="48" x2="8" y2="56" stroke="#848AA0" strokeWidth="1.2" />
              <text x="2" y="60" fill="#848AA0" fontSize="9" fontFamily="monospace">Y</text>
            </svg>
          </div>
          <div className="pd-readout">
            <span><strong>VERSION</strong> 2026</span>
            <span><strong>PLATFORM</strong> WIN64</span>
            <span><strong>STATUS</strong> READY</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Sticky in-page nav ---------- */
const TABS = [
  { id: 'overview',     label: 'Overview' },
  { id: 'benefits',     label: 'Benefits' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'packages',     label: 'Packages' },
  { id: 'licensing',    label: 'Licensing' },
  { id: 'support',      label: 'Support' },
  { id: 'faqs',         label: 'FAQs' }
];
function PageNav() {
  const [active, setActive] = useState('overview');
  return (
    <div className="pd-nav">
      <div className="container inner">
        <span className="label">// JUMP TO</span>
        {TABS.map(t => (
          <a
            key={t.id}
            href={`#${t.id}`}
            className={`tab${active === t.id ? ' active' : ''}`}
            onClick={() => setActive(t.id)}
          >{t.label}</a>
        ))}
        <a href="#" className="btn btn-primary btn-sm nav-cta">Request a Quote <ArrowRight size={12} /></a>
      </div>
    </div>
  );
}

/* ---------- Overview ---------- */
function Overview() {
  const bullets = [
    '3D part and assembly modeling',
    '2D drawings and technical documentation',
    'Design validation and manufacturability support',
    'Collaboration and file sharing',
    'Cloud-connected workflows',
    'Professional product development environment'
  ];
  return (
    <section className="pd-section" id="overview">
      <div className="container">
        <div className="pd-section-head">
          <div>
            <span className="num">// 01 — Overview</span>
            <h2>What is SOLIDWORKS Design?</h2>
          </div>
          <p className="lead">
            A complete 3D CAD environment for engineering teams — and a partner who helps you
            choose, deploy, and adopt it confidently.
          </p>
        </div>
        <div className="overview-grid">
          <div className="overview-text">
            <p>
              SOLIDWORKS Design helps engineers and product teams create parts, assemblies,
              drawings, and production-ready documentation using a powerful and intuitive 3D CAD
              environment. Khodiyar Infotech helps your team choose the right package, understand
              licensing, install the software, and adopt it effectively.
            </p>
            <ul>
              {bullets.map(b => <li key={b}>{b}</li>)}
            </ul>
            <a href="#" className="btn btn-ghost-dark">Talk to a SOLIDWORKS Expert <ArrowRight size={12} /></a>
          </div>
          <div className="overview-visual">
            <div className="ov-toolbar">
              <span className="dot red" /><span className="dot" /><span className="dot" />
              <span style={{ marginLeft: 8 }}>SOLIDWORKS_DESIGN.IDE</span>
              <span className="spacer" />
              <span>v.2026</span>
            </div>
            <span className="ph-corner tl" /><span className="ph-corner tr" />
            <span className="ph-corner bl" /><span className="ph-corner br" />
            <span className="ov-label">SOFTWARE_INTERFACE.PNG</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Benefits ---------- */
function Benefits() {
  const Ico = {
    fast: (<svg viewBox="0 0 48 48" fill="none"><path d="M24 4l-8 22h8l-4 18 12-22H22l4-18z" stroke="currentColor" strokeWidth="1.5"/></svg>),
    target: (<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.5"/><circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.5"/><circle cx="24" cy="24" r="3" fill="currentColor"/></svg>),
    share: (<svg viewBox="0 0 48 48" fill="none"><circle cx="12" cy="24" r="5" stroke="currentColor" strokeWidth="1.5"/><circle cx="36" cy="12" r="5" stroke="currentColor" strokeWidth="1.5"/><circle cx="36" cy="36" r="5" stroke="currentColor" strokeWidth="1.5"/><path d="M16 22l16-8M16 26l16 8" stroke="currentColor" strokeWidth="1.5"/></svg>),
    factory: (<svg viewBox="0 0 48 48" fill="none"><path d="M6 42V20l10 5V14l10 7V8l16 8v26z" stroke="currentColor" strokeWidth="1.5"/><path d="M14 34h4M22 34h4M30 34h4" stroke="currentColor" strokeWidth="1.5"/></svg>)
  };
  const items = [
    { num: '01', icon: Ico.fast,    title: 'Design Faster',                       desc: 'Create parts, assemblies, and drawings with professional CAD tools built for engineering teams.' },
    { num: '02', icon: Ico.target,  title: 'Improve Accuracy',                    desc: 'Reduce design errors with structured modeling, documentation, and validation workflows.' },
    { num: '03', icon: Ico.share,   title: 'Collaborate Better',                  desc: 'Share, review, and communicate design information with team members, vendors, and stakeholders.' },
    { num: '04', icon: Ico.factory, title: 'Move from Design to Manufacturing',   desc: 'Prepare clear drawings, production documentation, and manufacturing-ready product data.' }
  ];
  return (
    <section className="pd-section alt" id="benefits">
      <div className="container">
        <div className="pd-section-head">
          <div>
            <span className="num">// 02 — Benefits</span>
            <h2>How SOLIDWORKS Design Helps Your Team.</h2>
          </div>
          <p className="lead">
            The outcomes engineering teams see when they pair the right CAD platform with
            structured implementation and training.
          </p>
        </div>
        <div className="benefits-grid">
          {items.map(b => (
            <div className="benefit-card" key={b.num}>
              <span className="b-num">{`/// ${b.num}`}</span>
              <div className="b-icon">{b.icon}</div>
              <h4>{b.title}</h4>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Capabilities ---------- */
function Capabilities() {
  const rows = [
    { num: '01', title: 'Everything You Need from Design to Manufacturing', text: 'Create parts, assemblies, drawings, and documentation in one professional 3D CAD workflow. Support your product development process from early concept to manufacturing-ready output.', cta: 'Request a Quote', label: 'CAD_VIEWPORT.PNG' },
    { num: '02', title: 'Supercharge Everyday Productivity', text: 'Use specialized tools for sheet metal, weldments, mold design, routing, design libraries, and repetitive engineering workflows to save time and improve design quality.', cta: 'Talk to an Expert', label: 'PRODUCTIVITY_TOOLS.PNG', flip: true },
    { num: '03', title: 'Turn Documentation into a Conversation', text: 'Share product data, drawings, markups, and design information more clearly with stakeholders, vendors, and internal teams.', cta: 'Book a Demo', label: 'DESIGN_REVIEW.PNG' },
    { num: '04', title: 'Hassle-Free Design Management', text: 'Manage files, revisions, collaboration, and design data more confidently with connected workflows and guidance from Khodiyar Infotech.', cta: 'Get Guidance', label: 'FILE_MANAGEMENT.PNG', flip: true }
  ];
  return (
    <section className="pd-section capabilities" id="capabilities">
      <div className="container">
        <div className="pd-section-head">
          <div>
            <span className="num">// 03 — Capabilities</span>
            <h2>SOLIDWORKS Design Capabilities.</h2>
          </div>
          <p className="lead">
            Four pillars of capability that take engineering teams from blank canvas to
            manufacturing-ready output.
          </p>
        </div>
        {rows.map(r => (
          <div className={`cap-row${r.flip ? ' flip' : ''}`} key={r.num}>
            <div className="cap-text">
              <span className="cap-num">{`/// CAPABILITY ${r.num}`}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <a href="#" className="btn btn-ghost-dark btn-sm">{r.cta} <ArrowRight size={12} /></a>
            </div>
            <div className="cap-visual">
              <span className="ph-corner tl" /><span className="ph-corner tr" />
              <span className="ph-corner bl" /><span className="ph-corner br" />
              {r.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Comparison Table ---------- */
function Packages() {
  const features = [
    ['3D Part Modeling',           true, true, true],
    ['Assembly Design',            true, true, true],
    ['2D Drawings',                true, true, true],
    ['Design Reuse Tools',         true, true, true],
    ['CAD Libraries',              false, true, true],
    ['Manufacturability Checks',   false, true, true],
    ['Cost Estimation',            false, true, true],
    ['Photo-Realistic Rendering',  false, true, true],
    ['Advanced Component Libraries', false, false, true],
    ['Design Validation',          false, false, true],
    ['Motion Analysis',            false, false, true],
    ['Routing Tools',              false, false, true],
    ['Advanced Simulation',        false, false, true],
    ['Cloud Collaboration',        false, true, true],
    ['Data Management Support',    false, false, true],
    ['Training and Support',       true, true, true]
  ];
  const Cell = ({ on, acc }) => on
    ? <span className={`check${acc ? ' acc' : ''}`}>✓</span>
    : <span className="dash">—</span>;

  return (
    <section className="pd-section alt" id="packages">
      <div className="container">
        <div className="pd-section-head">
          <div>
            <span className="num">// 04 — Packages</span>
            <h2>Compare SOLIDWORKS Design Packages.</h2>
          </div>
          <p className="lead">
            Choose the right package based on your design workflow, team requirements, and
            future product development needs.
          </p>
        </div>

        <div className="compare-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th className="feat">Feature</th>
                <th>Standard</th>
                <th className="recommended">Professional <span className="pkg-tag">Recommended</span></th>
                <th>Premium</th>
              </tr>
            </thead>
            <tbody>
              {features.map(([name, std, pro, prem]) => (
                <tr key={name}>
                  <td className="feat-name">{name}</td>
                  <td><Cell on={std} /></td>
                  <td className="recommended-col"><Cell on={pro} acc /></td>
                  <td><Cell on={prem} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="guidance-cta">
          <div>
            <h4>Not Sure Which Package is Right?</h4>
            <p>
              Khodiyar Infotech can help you compare Standard, Professional, and Premium options
              based on your actual workflow.
            </p>
          </div>
          <a href="#" className="btn btn-primary">Compare Packages with Expert <ArrowRight size={12} /></a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Licensing ---------- */
function Licensing() {
  const Ico = {
    user: (<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="18" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M10 40c0-8 6-12 14-12s14 4 14 12" stroke="currentColor" strokeWidth="1.5"/></svg>),
    team: (<svg viewBox="0 0 48 48" fill="none"><circle cx="16" cy="18" r="6" stroke="currentColor" strokeWidth="1.5"/><circle cx="32" cy="18" r="6" stroke="currentColor" strokeWidth="1.5"/><path d="M4 38c0-6 5-10 12-10s12 4 12 10M22 38c0-6 5-10 12-10s12 4 12 10" stroke="currentColor" strokeWidth="1.5"/></svg>),
    cloud: (<svg viewBox="0 0 48 48" fill="none"><path d="M14 36c-5 0-10-3-10-9s5-9 10-9c1-7 7-12 14-12s12 5 12 12c5 0 8 4 8 9s-3 9-8 9z" stroke="currentColor" strokeWidth="1.5"/></svg>)
  };
  const cards = [
    { num: '01', icon: Ico.user,  title: 'Individual License', desc: 'Ideal for individual designers, engineers, or professionals who need dedicated access.', items: ['Named-user access', 'Flexible usage', 'Best for individual CAD users'], cta: 'Ask About Individual License' },
    { num: '02', icon: Ico.team,  title: 'Team / Network License', desc: 'Suitable for engineering teams, shared workstations, and controlled business environments.', items: ['Team-based access', 'Centralized control', 'Suitable for growing design teams'], cta: 'Ask About Team License' },
    { num: '03', icon: Ico.cloud, title: 'Cloud-Connected Options', desc: 'For teams that need collaboration, review, and connected workflows across locations.', items: ['Cloud collaboration', 'Design sharing', 'Better team communication'], cta: 'Explore Cloud Options' }
  ];
  return (
    <section className="pd-section" id="licensing">
      <div className="container">
        <div className="pd-section-head">
          <div>
            <span className="num">// 05 — Licensing</span>
            <h2>Licensing and Deployment Guidance.</h2>
          </div>
          <p className="lead">
            Three ways to deploy SOLIDWORKS Design — pick the model that fits how your team
            actually works.
          </p>
        </div>
        <div className="lic-grid">
          {cards.map(c => (
            <div className="lic-card" key={c.num}>
              <span className="lic-num">{`/// LIC.${c.num}`}</span>
              <div className="lic-icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <ul>{c.items.map(i => <li key={i}>{i}</li>)}</ul>
              <a href="#" className="btn btn-ghost-dark btn-sm">{c.cta} <ArrowRight size={12} /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Support (Why Buy from Khodiyar) ---------- */
function Support() {
  const Ico = {
    chat: (<svg viewBox="0 0 44 44" fill="none"><path d="M6 8h32v22H22l-8 8v-8H6z" stroke="currentColor" strokeWidth="1.5"/></svg>),
    key:  (<svg viewBox="0 0 44 44" fill="none"><circle cx="14" cy="22" r="8" stroke="currentColor" strokeWidth="1.5"/><path d="M22 22h18M34 22v6M40 22v4" stroke="currentColor" strokeWidth="1.5"/></svg>),
    set:  (<svg viewBox="0 0 44 44" fill="none"><rect x="6" y="6" width="32" height="32" stroke="currentColor" strokeWidth="1.5"/><path d="M14 22l6 6 12-12" stroke="currentColor" strokeWidth="1.5"/></svg>),
    book: (<svg viewBox="0 0 44 44" fill="none"><path d="M6 8c4-2 10-2 16 0v28c-6-2-12-2-16 0zM38 8c-4-2-10-2-16 0v28c6-2 12-2 16 0z" stroke="currentColor" strokeWidth="1.5"/></svg>)
  };
  const items = [
    { num: '01', icon: Ico.chat, title: 'Product Consultation',           desc: 'Understand which SOLIDWORKS product and package fits your workflow.' },
    { num: '02', icon: Ico.key,  title: 'License Selection',              desc: 'Get clear guidance before investing in software.' },
    { num: '03', icon: Ico.set,  title: 'Installation & Setup Support',   desc: 'Get assistance with setup, deployment, and onboarding.' },
    { num: '04', icon: Ico.book, title: 'Training & Ongoing Assistance',  desc: 'Help your team build practical skills and use the software effectively.' }
  ];
  return (
    <section className="pd-section support" id="support">
      <div className="cad-grid" />
      <div className="container">
        <div className="pd-section-head">
          <div>
            <span className="num">// 06 — Why Buy from Us</span>
            <h2>Why Buy SOLIDWORKS Through<br/>Khodiyar Infotech?</h2>
          </div>
          <p className="lead">
            We do more than provide software. We help your team select, implement, learn, and
            use SOLIDWORKS with confidence.
          </p>
        </div>
        <div className="support-grid">
          {items.map(s => (
            <div className="support-card" key={s.num}>
              <span className="s-num">{`/// ${s.num}`}</span>
              <div className="s-icon">{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Training ---------- */
function Training() {
  const cards = [
    { num: '01', title: 'Beginner Training',
      desc: 'Get up to speed on SOLIDWORKS fundamentals — modeling, sketching, drawings, and assemblies.',
      items: ['Sketching & part modeling', 'Assembly basics', '2D drawing creation'] },
    { num: '02', title: 'Advanced CAD Training',
      desc: 'Tackle complex modeling techniques, surfacing, sheet metal, and weldments with expert guidance.',
      items: ['Advanced part techniques', 'Sheet metal & weldments', 'Top-down design'] },
    { num: '03', title: 'Team Workflow Training',
      desc: 'Train teams on shared workflows, design standards, libraries, and PDM best practices.',
      items: ['Design standards', 'PDM workflow basics', 'Library & template setup'] }
  ];
  return (
    <section className="pd-section" id="training-pd">
      <div className="container">
        <div className="pd-section-head">
          <div>
            <span className="num">// 07 — Training</span>
            <h2>SOLIDWORKS Training for Better Adoption.</h2>
          </div>
          <p className="lead">
            Software value depends on how confidently your team can use it. We provide practical
            training to help users improve speed, accuracy, and workflow confidence.
          </p>
        </div>
        <div className="training-grid">
          {cards.map(c => (
            <div className="train-card" key={c.num}>
              <span className="t-num">{`/// TRACK.${c.num}`}</span>
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
              <ul>{c.items.map(i => <li key={i}>{i}</li>)}</ul>
              <a href="#" className="arrow-link">View Training <ArrowRight size={12} /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Related Products ---------- */
function Related() {
  const items = [
    { tag: 'CLOUD CAD',  title: 'SOLIDWORKS xDesign',    desc: 'Cloud-connected design tools for browser-based product development.' },
    { tag: '2D CAD',     title: 'DraftSight 2D CAD',     desc: 'Professional 2D drafting and documentation software.' },
    { tag: 'SIMULATE',   title: 'SOLIDWORKS Simulation', desc: 'Validate product performance before physical prototyping.' },
    { tag: 'PDM',        title: 'SOLIDWORKS PDM',        desc: 'Manage files, revisions, workflows, and collaboration.' },
    { tag: 'VISUALIZE',  title: 'SOLIDWORKS Visualize',  desc: 'Create high-quality product renders and marketing visuals.' }
  ];
  return (
    <section className="pd-section alt">
      <div className="container">
        <div className="pd-section-head">
          <div>
            <span className="num">// 08 — Related Products</span>
            <h2>Related SOLIDWORKS Products.</h2>
          </div>
          <p className="lead">
            Software your engineering team often pairs with SOLIDWORKS Design.
          </p>
        </div>
        <div className="related-grid">
          {items.map((p, i) => (
            <article className="product-card-mini" key={p.title}>
              <div className="pcm-thumb">
                <span className="ph-corner tl" /><span className="ph-corner tr" />
                <span className="ph-corner bl" /><span className="ph-corner br" />
                <span className="pcm-id">{`REL.${String(i+1).padStart(2,'0')}`}</span>
                {`${p.tag.replace(' ','_')}.PNG`}
              </div>
              <div className="pcm-body">
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
                <div className="pcm-tags"><span className="tag">{p.tag}</span></div>
              </div>
              <div className="pcm-foot">
                <a href="#" className="arrow-link">View Product <ArrowRight size={12}/></a>
                <a href="#" className="quote-link">+ Quote</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Industry Use Cases ---------- */
function UseCases() {
  const Ico = {
    cube: (<svg viewBox="0 0 44 44" fill="none"><path d="M22 6l16 9v14L22 38 6 29V15z" stroke="currentColor" strokeWidth="1.5"/><path d="M6 15l16 9 16-9M22 24v14" stroke="currentColor" strokeWidth="1.5"/></svg>),
    wrench: (<svg viewBox="0 0 44 44" fill="none"><path d="M8 36l18-18M14 22a8 8 0 1 1 8 8" stroke="currentColor" strokeWidth="1.5"/></svg>),
    car: (<svg viewBox="0 0 44 44" fill="none"><path d="M6 28l4-10h24l4 10v8H6z" stroke="currentColor" strokeWidth="1.5"/><circle cx="14" cy="34" r="3" stroke="currentColor" strokeWidth="1.5"/><circle cx="30" cy="34" r="3" stroke="currentColor" strokeWidth="1.5"/></svg>),
    factory: (<svg viewBox="0 0 44 44" fill="none"><path d="M4 38V18l10 5V12l10 6V8l10 6v24z" stroke="currentColor" strokeWidth="1.5"/></svg>),
    pencil: (<svg viewBox="0 0 44 44" fill="none"><path d="M8 36L4 40l8-2 24-24-4-4z" stroke="currentColor" strokeWidth="1.5"/></svg>),
    cap: (<svg viewBox="0 0 44 44" fill="none"><path d="M4 18l18-8 18 8-18 8zM12 22v10c0 4 20 4 20 0V22" stroke="currentColor" strokeWidth="1.5"/></svg>)
  };
  const items = [
    { icon: Ico.cube,    title: 'Product Design',         desc: 'From concept models to production-ready releases.' },
    { icon: Ico.wrench,  title: 'Industrial Equipment',   desc: 'Machines, fixtures, and assemblies at scale.' },
    { icon: Ico.car,     title: 'Automotive Components',  desc: 'Tier-N component design, validation, and release.' },
    { icon: Ico.factory, title: 'Manufacturing',          desc: 'Discrete production teams shipping real hardware.' },
    { icon: Ico.pencil,  title: 'Engineering Services',   desc: 'Design firms delivering CAD work for clients.' },
    { icon: Ico.cap,     title: 'Education and Training', desc: 'Institutes preparing the next engineering cohort.' }
  ];
  return (
    <section className="pd-section">
      <div className="container">
        <div className="pd-section-head">
          <div>
            <span className="num">// 09 — Use Cases</span>
            <h2>Where SOLIDWORKS Design is Commonly Used.</h2>
          </div>
          <p className="lead">
            Six industries where Khodiyar Infotech most often supports SOLIDWORKS Design rollouts.
          </p>
        </div>
        <div className="usecase-grid">
          {items.map(u => (
            <div className="uc-card" key={u.title}>
              <div className="uc-icon">{u.icon}</div>
              <div>
                <h5>{u.title}</h5>
                <p>{u.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const items = [
    { q: 'What is SOLIDWORKS Design used for?',
      a: 'It is used for 3D CAD modeling, assembly design, drawings, documentation, and product development workflows.' },
    { q: 'Which SOLIDWORKS package is right for my team?',
      a: 'The right package depends on your workflow, required features, team size, and future requirements. Khodiyar Infotech can help you compare options.' },
    { q: 'Can Khodiyar Infotech help with installation?',
      a: 'Yes — Khodiyar Infotech assists with setup, installation guidance, and onboarding support.' },
    { q: 'Do you provide SOLIDWORKS training?',
      a: 'Yes, training can be provided for beginners, advanced users, teams, and product-specific workflows.' },
    { q: 'Can I request a demo before buying?',
      a: 'Yes — book a demo or speak with the Khodiyar Infotech team. Demos can be done online or on-site.' },
    { q: 'Can you help us compare SOLIDWORKS products?',
      a: 'Yes. We can help compare products, packages, licensing options, and training needs side-by-side.' }
  ];
  const [open, setOpen] = useState(0);
  return (
    <section className="faq pd-section alt" id="faqs">
      <div className="container">
        <div className="pd-section-head">
          <div>
            <span className="num">// 10 — FAQ</span>
            <h2>Frequently Asked Questions.</h2>
          </div>
          <p className="lead">
            The questions our partners ask most often before buying SOLIDWORKS Design.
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

/* ---------- Final CTA ---------- */
function CTABand() {
  return (
    <section className="cta-band">
      <div className="cad-grid" />
      <div className="ribbon" />
      <div className="container inner">
        <div>
          <span className="eyebrow muted-dark">// Ready to Talk</span>
          <h2 style={{ marginTop: 18 }}>
            Have Questions About<br/>
            <span className="accent">SOLIDWORKS</span> Design?
          </h2>
          <p>
            Khodiyar Infotech can help you compare options, understand licensing, plan training,
            and choose the right SOLIDWORKS solution for your team.
          </p>
          <div className="cta-actions">
            <a href="#" className="btn btn-primary">Request a Quote <ArrowRight /></a>
            <a href="#" className="btn btn-ghost-light">Contact Us</a>
          </div>
        </div>
        <div className="cta-mini">
          <div className="row"><span className="k">Product</span><span className="v">SOLIDWORKS Design</span></div>
          <div className="row"><span className="k">Packages</span><span className="v accent">3 Tiers</span></div>
          <div className="row"><span className="k">Free Consultation</span><span className="v">Included</span></div>
          <div className="row"><span className="k">Quote Validity</span><span className="v">30 Days</span></div>
          <div className="row"><span className="k">Languages</span><span className="v">EN · HI · GU</span></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const cols = [
    { title: 'Software', items: ['Design & Engineering', 'Simulation', 'Data Management', 'Manufacturing ERP', 'Manufacturing & Production', 'Marketing & Sales'] },
    { title: 'Services', items: ['Software Consultation', 'Licensing Guidance', 'Implementation Support', 'Technical Support'] },
    { title: 'Training', items: ['Beginner Training', 'Advanced Training', 'Team Training', 'Product Training'] },
    { title: 'Company',  items: ['Who We Are', 'Awards & Recognition', 'Contact Us', 'Request a Quote'] }
  ];
  const Phone = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 3l3-1 2 4-2 1c1 2 2 3 4 4l1-2 4 2-1 3c-7 0-11-4-11-11z" stroke="currentColor" strokeWidth="1.3"/></svg>;
  const Mail  = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="10" stroke="currentColor" strokeWidth="1.3"/><path d="M2 4l6 5 6-5" stroke="currentColor" strokeWidth="1.3"/></svg>;
  const Pin   = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 1c-3 0-5 2-5 5 0 4 5 9 5 9s5-5 5-9c0-3-2-5-5-5z" stroke="currentColor" strokeWidth="1.3"/><circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.3"/></svg>;
  return (
    <footer className="site-footer">
      <div className="cad-grid" />
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="Khodiyar Infotech Homepage.html" className="brand">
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
              <ul>{col.items.map(it => <li key={it}><a href="#">{it}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 Khodiyar Infotech · All rights reserved.</span>
          <div className="links">
            <a href="#">Privacy</a><a href="#">Terms of Use</a>
            <a href="#">Cookies</a><a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- App ---------- */
function App() {
  return (
    <>
      <Header />
      <Hero />
      <PageNav />
      <Overview />
      <Benefits />
      <Capabilities />
      <Packages />
      <Licensing />
      <Support />
      <Training />
      <Related />
      <UseCases />
      <FAQ />
      <CTABand />
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
