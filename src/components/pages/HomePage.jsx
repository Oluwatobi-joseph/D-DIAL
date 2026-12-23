import { FaWhatsapp } from "react-icons/fa";

export default function HomePage({ goToPage }) {
  return (
    <>
      {/* HERO - WITH PICTURE NOW */}
      <section className="hero">
        <div className="hero-content reveal">
          <span className="hero-badge">Derivature Design Impact & Associates Limited</span>
          <h1>Architecture Of<br />Purpose.</h1>
          <p className="hero-sub">WE PLAN, WE DESIGN, & WE BUILD.</p>
          <p className="hero-desc">A Nigerian practice delivering considered architecture, design, and construction for residential, commercial and institutional clients.</p>
          <div className="hero-buttons">
            <button onClick={() => goToPage('services')} className="btn-primary">Explore Services →</button>
            <button onClick={() => goToPage('about')} className="btn-outline">Our Approach</button>
          </div>
          {/* NEW: Hero image strip - catchy */}
          {/* <div className="hero-img-strip reveal">
            <img src="/public/architectural-design.jpg" alt="Modern D-Dial House" />
            <img src="/public/about-team.jpg" alt="D-Dial Team on site" />
            <img src="/public/building-development.jpg" alt="Construction" />
          </div> */}
          <div className="hero-stats">
            <div><strong className="numbers">3</strong><span>Offices Nationwide</span></div>
            <div><strong className="numbers">7</strong><span>Core Services</span></div>
            <div><strong className="numbers">100%</strong><span>Client Focused</span></div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW - WITH PICTURES */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="section-label">OUR CORE SERVICES</span>
            <h2>Delivered With Precision —<br />From Concept To Completion.</h2>
          </div>
          <div className="services-grid">
            <div className="service-card" onClick={() => goToPage('services')}>
              <img src="/plan-design-build.jpg" alt="Strategic Planning" className="card-img" />
              <span className="card-num">01</span>
              <h3>Strategic Planning</h3>
              <p>Feasibility, site analysis, and masterplanning to 
                establish clear direction and long-term value.</p>
              <button onClick={() => goToPage('services')}>Discover →</button>
            </div>
            <div className="service-card" onClick={() => goToPage('services')}>
              <img src="/architectural-design.jpg" alt="Design & Architecture" className="card-img" />
              <span className="card-num">02</span>
              <h3>Design & Architecture</h3>
              <p>Context-driven design, from concept to detailed documentation, balancing innovation with buildability.</p>
              <button onClick={() => goToPage('services')}>Discover →</button>
            </div>
            <div className="service-card" onClick={() => goToPage('services')}>
              <img src="/building-development.jpg" alt="Construction & Delivery" className="card-img" />
              <span className="card-num">03</span>
              <h3>Construction & Delivery</h3>
              <p>Contract administration and build oversight ensuring quality, cost control, and timeline adherence.</p>
              <button onClick={() => goToPage('services')}>Discover →</button>
            </div>
          </div>
          <div className="center-btn">
            <button onClick={() => goToPage('services')} className="btn-primary">View All 7 Services →</button>
          </div>
        </div>
      </section>

      {/* WHY D-DIAL */}
      <section className="section">
        <div className="container">
          <div className="blue-section">
            <div className="section-head reveal">
              <span className="section-label light">WHY D-DIAL?</span>
              <h2 className="white">We Don't Just Build Structures.<br />We Build Trust.</h2>
            </div>
            <div className="why-grid">
              <div className="why-card reveal"><strong>01</strong><h3>Design With Purpose</h3><p>Every design solves a real problem — for people, for place, for future.</p></div>
              <div className="why-card reveal"><strong>02</strong><h3>Transparent Process</h3><p>Clear pricing, clear timeline, no hidden cost. You always know where your project stands.</p></div>
              <div className="why-card reveal"><strong>03</strong><h3>Nationwide Reach</h3><p>Offices in Kaduna, Edo and Lagos — we go where your project is.</p></div>
            </div>
            {/* NEW: About teaser with real pic */}
            <div className="why-about-teaser ">
              <img src="/new-project-management .jpg" alt="D-Dial Team" />
              <div>
                <h3>Meet The Team Behind The Work</h3>
                <p>Real people, real sites, real delivery. See how we work.</p>
                <button onClick={() => goToPage('about')} className="btn-gold">About D-Dial →</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <a href="https://wa.me/2348036445715?text=Hello%20D-DIAL!%20I%20want%20%to%20discuss%20my%20project."
      target="_blank" rel="noreferrer" style={{ position:'fixed',
        bottom:'20px', right:'20px', width: '56px', height:'56px', 
        background:'#25D366', borderRadius:'50%', display:'flex',
        alignItems:'center', justifyContent:'center', fontSize: '28px',
        boxShadow:'0 4px 12px rgba(0,0,0, 0.3)', zIndex:'9999', textDecoration:'none'
      }} ><FaWhatsapp/></a>
    </>
  );
}