/* =========================================================
   Khodiyar Infotech — All Products page (JSX)
   ========================================================= */

const { useState, useMemo } = React;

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
          <a href="#" className="active">Software</a>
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

/* ---------- Hero ---------- */
function Hero() {
  const trust = [
    'Product Selection Guidance',
    'Licensing Support',
    'Training Available',
    'Implementation Assistance'
  ];
  return (
    <section className="products-hero">
      <div className="cad-grid" />
      <div className="glow" />
      <div className="accent-glow" />
      <div className="container grid">
        <div>
          <span className="eyebrow">// SOLIDWORKS Software Portfolio</span>
          <h1>
            Explore <span className="accent">SOLIDWORKS</span><br/>
            Software Products.
          </h1>
          <p className="lead">
            Find the right design, simulation, data management, manufacturing,
            collaboration, and visualization tools for your engineering workflow —
            with expert guidance from Khodiyar Infotech.
          </p>
          <div className="cta-row">
            <a href="#" className="btn btn-primary">Talk to an Expert <ArrowRight /></a>
            <a href="#" className="btn btn-ghost-light">Request a Quote</a>
          </div>
          <div className="trust">
            {trust.map(t => <div key={t} className="item">{t}</div>)}
          </div>
        </div>

        <div className="float-stack">
          <div className="float-card f1">
            <div className="fc-thumb">
              <span className="ph-corner tl" /><span className="ph-corner tr" />
              <span className="ph-corner bl" /><span className="ph-corner br" />
              SW_DESIGN
            </div>
            <span className="fc-tag">3D CAD</span>
            <h5 className="fc-title">SOLIDWORKS Design</h5>
            <div className="fc-meta"><span>V.2026</span><span>DESKTOP</span></div>
          </div>
          <div className="float-card f2">
            <div className="fc-thumb">
              <span className="ph-corner tl" /><span className="ph-corner tr" />
              <span className="ph-corner bl" /><span className="ph-corner br" />
              SW_SIM
            </div>
            <span className="fc-tag">SIMULATE</span>
            <h5 className="fc-title">SOLIDWORKS Simulation</h5>
            <div className="fc-meta"><span>FEA · CFD</span><span>VALIDATION</span></div>
          </div>
          <div className="float-card f3">
            <div className="fc-thumb">
              <span className="ph-corner tl" /><span className="ph-corner tr" />
              <span className="ph-corner bl" /><span className="ph-corner br" />
              SW_PDM
            </div>
            <span className="fc-tag">PDM</span>
            <h5 className="fc-title">SOLIDWORKS PDM</h5>
            <div className="fc-meta"><span>PRO</span><span>VAULT</span></div>
          </div>
          <div className="float-card f4">
            <div className="fc-thumb">
              <span className="ph-corner tl" /><span className="ph-corner tr" />
              <span className="ph-corner bl" /><span className="ph-corner br" />
              SW_VIZ
            </div>
            <span className="fc-tag">VISUALIZE</span>
            <h5 className="fc-title">SOLIDWORKS Visualize</h5>
            <div className="fc-meta"><span>GPU RENDER</span><span>RT</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Sticky category nav ---------- */
const CATS = [
  { id: 'design',    label: 'Design and Engineering' },
  { id: 'data',      label: 'Data Management & Collaboration' },
  { id: 'sim',       label: 'Simulation' },
  { id: 'erp',       label: 'Manufacturing ERP' },
  { id: 'mfg',       label: 'Manufacturing & Production' },
  { id: 'mkt',       label: 'Marketing & Sales' }
];

function CategoryNav() {
  const [active, setActive] = useState('design');
  return (
    <div className="cat-nav">
      <div className="container inner">
        <span className="cat-label">// JUMP TO</span>
        {CATS.map(c => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className={`pill${active === c.id ? ' active' : ''}`}
            onClick={() => setActive(c.id)}
          >
            {c.label}
          </a>
        ))}
      </div>
    </div>
  );
}

/* ---------- Search & filter strip ---------- */
const FILTERS = ['3D CAD', '2D CAD', 'Simulation', 'Collaboration', 'Manufacturing', 'ERP', 'Visualization', 'Cloud', 'Electrical', 'CAM'];

function SearchStrip() {
  const [active, setActive] = useState(new Set());
  const toggle = (f) => {
    const next = new Set(active);
    next.has(f) ? next.delete(f) : next.add(f);
    setActive(next);
  };
  return (
    <section className="search-strip">
      <div className="container">
        <div className="top">
          <div className="search-box">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 12l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
            </svg>
            <input placeholder="Search SOLIDWORKS products..." />
            <span className="kbd">⌘ K</span>
          </div>
          <div className="guidance-strip">
            <div className="text">
              <strong>Not sure what to choose?</strong> Khodiyar Infotech can help you
              compare products and select the right solution.
            </div>
            <a href="#guidance" className="arrow-link">Get Product Guidance <ArrowRight size={12}/></a>
          </div>
        </div>
        <div className="filter-chips">
          <span className="label">// FILTERS</span>
          {FILTERS.map(f => (
            <button
              key={f}
              className={`chip${active.has(f) ? ' on' : ''}`}
              onClick={() => toggle(f)}
            >{f}</button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Product card ---------- */
function ProductCard({ p, idx, catCode }) {
  return (
    <article className="product-card-mini">
      <div className="pcm-thumb">
        <span className="ph-corner tl" /><span className="ph-corner tr" />
        <span className="ph-corner bl" /><span className="ph-corner br" />
        <span className="pcm-id">{`${catCode}.${String(idx + 1).padStart(2, '0')}`}</span>
        {`${catCode}_${String(idx + 1).padStart(2, '0')}.PNG`}
      </div>
      <div className="pcm-body">
        <h4>{p.title}</h4>
        <p>{p.desc}</p>
        <div className="pcm-tags">
          {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
        </div>
      </div>
      <div className="pcm-foot">
        <a href="#" className="arrow-link">View Product <ArrowRight size={12}/></a>
        <a href="#" className="quote-link">+ Quote</a>
      </div>
    </article>
  );
}

/* ---------- Category section ---------- */
function CategorySection({ id, num, code, title, intro, ctaText, alt, products }) {
  return (
    <section className={`cat-section${alt ? ' alt' : ''}`} id={id}>
      <div className="container">
        <div className="cat-section-head">
          <div>
            <span className="cs-num">{`// ${num} — Category`}</span>
            <h2>
              {title}
              <span className="count">[{products.length} PRODUCTS]</span>
            </h2>
            <p>{intro}</p>
          </div>
          <div className="cs-cta">
            <a href="#" className="arrow-link">{ctaText} <ArrowRight size={12}/></a>
          </div>
        </div>

        <div className="products-grid">
          {products.map((p, i) => (
            <ProductCard key={p.title} p={p} idx={i} catCode={code} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- All product data ---------- */
const DESIGN = [
  { title: 'SOLIDWORKS Design', desc: 'Professional 3D CAD software for parts, assemblies, drawings, and product documentation.', tags: ['3D CAD', 'Design', 'Documentation'] },
  { title: 'SOLIDWORKS xDesign', desc: 'Browser-based design tools for cloud-connected product development teams.', tags: ['Cloud CAD', 'Collaboration', 'Design'] },
  { title: 'SOLIDWORKS 3D Sculptor', desc: 'Subdivision modeling tools for creating organic and complex product shapes.', tags: ['Concept Design', '3D Modeling', 'Cloud'] },
  { title: 'SOLIDWORKS Design Ultimate', desc: 'Advanced design package for teams needing expanded CAD and product development capabilities.', tags: ['Advanced CAD', 'Product Design', 'Engineering'] },
  { title: 'DraftSight 2D CAD', desc: 'Professional 2D drafting solution for drawings, layouts, and technical documentation.', tags: ['2D CAD', 'Drafting', 'Documentation'] },
  { title: 'SOLIDWORKS Electrical Schematic', desc: 'Electrical schematic design software for creating and managing electrical systems.', tags: ['Electrical', 'Schematic', 'ECAD'] },
  { title: 'SOLIDWORKS Electrical 3D', desc: 'Integrate electrical systems into 3D mechanical designs.', tags: ['Electrical 3D', 'ECAD', 'MCAD'] },
  { title: 'SOLIDWORKS Electrical Professional', desc: 'Combined electrical schematic and 3D electrical design capabilities.', tags: ['Electrical', 'Professional', 'Design'] },
  { title: 'Electrical Schematic Designer', desc: 'Cloud-connected schematic design solution for electrical system development.', tags: ['Schematic', 'Cloud', 'Electrical'] },
  { title: 'CircuitWorks for SOLIDWORKS', desc: 'Connect ECAD and MCAD workflows for better electronics and mechanical design collaboration.', tags: ['ECAD', 'MCAD', 'Electronics'] },
  { title: 'SOLIDWORKS MBD', desc: 'Model-based definition tools for communicating manufacturing information directly in 3D.', tags: ['MBD', 'Manufacturing', 'Documentation'] }
];

const DATA = [
  { title: 'SOLIDWORKS PDM', desc: 'Manage CAD files, revisions, workflows, and approvals with product data management tools.', tags: ['PDM', 'File Management', 'Collaboration'] },
  { title: 'Teamwork & Cloud Collaboration', desc: 'Share, review, mark up, and collaborate on design data using cloud-connected services.', tags: ['Cloud', 'Collaboration', 'Review'] },
  { title: 'The 3DEXPERIENCE Platform', desc: 'Connect people, data, tools, and processes on a cloud-based product development platform.', tags: ['Platform', 'Cloud', 'Collaboration'] },
  { title: 'SOLIDWORKS Project Planner', desc: 'Plan, track, and manage product development tasks and project timelines.', tags: ['Planning', 'Project Mgmt', 'Workflow'] },
  { title: 'SOLIDWORKS 3DSwymer', desc: 'Collaborate, communicate, and manage design communities through the 3DEXPERIENCE platform.', tags: ['Collaboration', 'Platform', 'Teamwork'] },
  { title: 'Product Release Engineer', desc: 'Manage product release workflows, approvals, and lifecycle processes.', tags: ['Release Mgmt', 'PLM', 'Workflow'] }
];

const SIM = [
  { title: 'SOLIDWORKS Simulation', desc: 'Analyze product strength, motion, durability, and performance during the design stage.', tags: ['FEA', 'Validation', 'Simulation'] },
  { title: 'SOLIDWORKS Flow Simulation', desc: 'Simulate fluid flow, heat transfer, and thermal performance inside your designs.', tags: ['CFD', 'Flow', 'Thermal'] },
  { title: 'SOLIDWORKS Plastics', desc: 'Evaluate injection molding behavior and plastic part manufacturability.', tags: ['Plastics', 'Mold Design', 'Manufacturing'] },
  { title: 'Simulation on 3DEXPERIENCE', desc: 'Cloud-connected simulation tools for advanced product validation and collaboration.', tags: ['Cloud Sim', 'Validation', 'Platform'] },
  { title: 'Electromagnetics Engineer', desc: 'Simulate electromagnetic behavior for electrical and electronic product development.', tags: ['Electromagnetics', 'Electronics', 'Simulation'] }
];

const ERP = [
  { title: 'DELMIAWorks Manufacturing ERP', desc: 'Integrated ERP solution for managing manufacturing operations and business processes.', tags: ['ERP', 'Manufacturing', 'Operations'] },
  { title: 'DELMIAWorks ERP Software', desc: 'Enterprise resource planning software for production, finance, inventory, and operations.', tags: ['ERP', 'Business Mgmt', 'Manufacturing'] },
  { title: 'DELMIAWorks Manufacturing Software', desc: 'Manage production workflows, manufacturing data, and shop-floor processes.', tags: ['Production', 'Manufacturing', 'Workflow'] },
  { title: 'DELMIAWorks MES', desc: 'Monitor and manage real-time production execution on the shop floor.', tags: ['MES', 'Production', 'Shop Floor'] },
  { title: 'DELMIAWorks QMS', desc: 'Improve quality control, compliance, inspections, and corrective action processes.', tags: ['QMS', 'Quality', 'Compliance'] },
  { title: 'DELMIAWorks Warehouse Mgmt', desc: 'Manage warehouse operations, inventory movement, storage, and fulfilment processes.', tags: ['Warehouse', 'Inventory', 'Operations'] },
  { title: 'DELMIAWorks EDI', desc: 'Streamline digital document exchange between business systems and trading partners.', tags: ['EDI', 'Integration', 'Automation'] },
  { title: 'DELMIAWorks Supply Chain', desc: 'Improve supply chain visibility, planning, procurement, and vendor coordination.', tags: ['Supply Chain', 'Procurement', 'Planning'] }
];

const MFG = [
  { title: 'SOLIDWORKS CAM', desc: 'Generate CNC machining strategies directly from SOLIDWORKS design data.', tags: ['CAM', 'CNC', 'Manufacturing'] },
  { title: 'SOLIDWORKS Inspection', desc: 'Create inspection documents and quality reports from engineering drawings.', tags: ['Inspection', 'Quality', 'Documentation'] },
  { title: 'NC Shop Floor Programmer', desc: 'Create and manage NC programs for shop-floor manufacturing workflows.', tags: ['NC Programming', 'Shop Floor', 'CAM'] },
  { title: 'Lean Team Player', desc: 'Support lean manufacturing workflows and continuous improvement activities.', tags: ['Lean', 'Production', 'Improvement'] },
  { title: 'Factory Simulation Engineer', desc: 'Simulate factory layouts, production flows, and manufacturing operations.', tags: ['Factory Sim', 'Production', 'Planning'] },
  { title: 'Robot Programmer', desc: 'Program and validate robotic manufacturing workflows.', tags: ['Robotics', 'Automation', 'Manufacturing'] }
];

const MKT = [
  { title: 'SOLIDWORKS Visualize', desc: 'Create photorealistic renders and product visuals from 3D CAD data.', tags: ['Rendering', 'Visualization', 'Imagery'] },
  { title: 'SOLIDWORKS Visualize Boost', desc: 'Accelerate rendering workflows using network rendering capabilities.', tags: ['Rendering', 'Performance', 'Visualization'] },
  { title: 'SOLIDWORKS Composer', desc: 'Create technical documentation, product manuals, and communication visuals.', tags: ['Documentation', 'Technical', 'Communication'] },
  { title: 'SOLIDWORKS 3D Render', desc: 'Generate high-quality rendered product images for presentations and marketing.', tags: ['3D Render', 'Marketing', 'Visualization'] },
  { title: 'Product Communicator', desc: 'Create product communication assets using 3D design information.', tags: ['Comm', 'Sales', 'Documentation'] }
];

/* ---------- Guidance section ---------- */
function Guidance() {
  const cards = [
    { num: '01', title: 'Find the Right Solution',  desc: 'Get expert guidance based on your design and manufacturing needs.', cta: 'Talk to an Expert',
      icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M16 16l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/></svg>) },
    { num: '02', title: 'Compare Product Packages', desc: 'Understand product features, licensing options, and upgrade paths.', cta: 'Compare Options',
      icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="8" height="16" stroke="currentColor" strokeWidth="1.5"/><rect x="13" y="4" width="8" height="16" stroke="currentColor" strokeWidth="1.5"/></svg>) },
    { num: '03', title: 'Plan Training & Adoption', desc: 'Help your team learn and use the selected software effectively.', cta: 'View Training',
      icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3l10 5-10 5L2 8z" stroke="currentColor" strokeWidth="1.5"/><path d="M6 11v5c0 2 12 2 12 0v-5" stroke="currentColor" strokeWidth="1.5"/></svg>) }
  ];
  return (
    <section className="guidance-section" id="guidance">
      <div className="container">
        <div className="head">
          <span className="eyebrow">// Need Help Deciding</span>
          <h2>Not Sure Which SOLIDWORKS Product You Need?</h2>
          <p>
            Choosing the right software depends on your workflow, team size, industry,
            design process, and future requirements. Khodiyar Infotech can help you compare
            options and select the best-fit solution.
          </p>
        </div>
        <div className="guidance-grid">
          {cards.map(c => (
            <div className="gcard" key={c.num}>
              <span className="gnum">{`/// ${c.num}`}</span>
              <div className="gicon">{c.icon}</div>
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
              <a href="#" className="btn btn-ghost-dark btn-sm">{c.cta} <ArrowRight size={12}/></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA Band ---------- */
function CTABand() {
  return (
    <section className="cta-band">
      <div className="cad-grid" />
      <div className="ribbon" />
      <div className="container inner">
        <div>
          <span className="eyebrow muted-dark">// Ready to Decide</span>
          <h2 style={{ marginTop: 18 }}>
            Ready to Choose the Right<br/>
            <span className="accent">SOLIDWORKS</span> Product?
          </h2>
          <p>
            Talk to Khodiyar Infotech and get clear guidance on software selection,
            licensing, deployment, training, and support.
          </p>
          <div className="cta-actions">
            <a href="#" className="btn btn-primary">Request a Quote <ArrowRight /></a>
            <a href="#" className="btn btn-ghost-light">Contact Us</a>
          </div>
        </div>
        <div className="cta-mini">
          <div className="row"><span className="k">Catalog Size</span><span className="v accent">41 Products</span></div>
          <div className="row"><span className="k">Categories</span><span className="v">06 Areas</span></div>
          <div className="row"><span className="k">Free Consultation</span><span className="v">Included</span></div>
          <div className="row"><span className="k">Quote Validity</span><span className="v">30 Days</span></div>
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
      a: 'It depends on your team size, industry, and current workflow. Our consultation begins by mapping your design process and bottlenecks before we recommend a product, package, and deployment model — never the most expensive one by default.' },
    { q: 'Can Khodiyar Infotech help compare packages?',
      a: 'Yes. We provide side-by-side comparisons of features, licensing terms, and upgrade paths so you can pick the right tier with confidence.' },
    { q: 'Do you provide installation and deployment support?',
      a: 'Absolutely — installation, license activation, network configuration, PDM vault setup, and post-deployment troubleshooting are part of standard onboarding.' },
    { q: 'Can we get training after purchasing SOLIDWORKS?',
      a: 'Yes. Beginner, advanced, and product-specific training programs are available, plus custom team onboarding tailored to your real workflows.' },
    { q: 'Can I request a quote before finalizing the product?',
      a: 'Always. We provide free consultations, product demos (online or on-site), and detailed quotes with no pressure to commit.' },
    { q: 'Do you support both individuals and teams?',
      a: 'Yes — from single-seat licenses for freelancers and educators to multi-seat deployments and PDM rollouts for engineering teams.' }
  ];
  const [open, setOpen] = useState(0);
  return (
    <section className="faq section-pad">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">// FAQ</span>
            <h2 className="display" style={{ marginTop: 18 }}>
              Common Questions About<br/>SOLIDWORKS Products.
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

/* ---------- App ---------- */
function App() {
  return (
    <>
      <Header />
      <Hero />
      <CategoryNav />
      <SearchStrip />

      <CategorySection
        id="design" num="01" code="DES"
        title="Design and Engineering"
        intro="Explore trusted 3D CAD, 2D CAD, ECAD, and product development tools for designing, refining, documenting, and delivering high-performance products."
        ctaText="Explore Design & Engineering"
        products={DESIGN}
      />
      <CategorySection
        id="data" num="02" code="DAT" alt
        title="Data Management & Collaboration"
        intro="Manage design files, revisions, approvals, sharing, and team collaboration securely across your product development workflow."
        ctaText="Explore Data Management"
        products={DATA}
      />
      <CategorySection
        id="sim" num="03" code="SIM"
        title="Simulation"
        intro="Test, validate, and optimize product performance before physical prototyping with powerful simulation tools."
        ctaText="Explore Simulation"
        products={SIM}
      />
      <CategorySection
        id="erp" num="04" code="ERP" alt
        title="Manufacturing ERP"
        intro="Connect shop-floor operations, quality, warehouse, supply chain, and manufacturing data through integrated ERP solutions."
        ctaText="Explore Manufacturing ERP"
        products={ERP}
      />
      <CategorySection
        id="mfg" num="05" code="MFG"
        title="Manufacturing & Production"
        intro="Improve machining, inspection, shop-floor programming, factory simulation, and production workflows with connected manufacturing solutions."
        ctaText="Explore Manufacturing & Production"
        products={MFG}
      />
      <CategorySection
        id="mkt" num="06" code="MKT" alt
        title="Marketing & Sales"
        intro="Transform 3D design data into high-quality product visuals, renders, animations, documentation, and sales-ready communication assets."
        ctaText="Explore Marketing & Sales"
        products={MKT}
      />

      <Guidance />
      <CTABand />
      <FAQ />
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
