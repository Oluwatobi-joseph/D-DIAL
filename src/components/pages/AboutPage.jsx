import { FaCheckCircle } from "react-icons/fa";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
export default function AboutPage({ goToPage }) {
  return (
    <>
      <section className="page-header">
        <div className="container reveal">
          {/* <span className="section-label">PAGE 03 — ABOUT D-DIAL</span> */}
          <h1>About D-Dial</h1>
          <p>Building Your Vision, With Precision & Trust.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <img src="/public/new-about-pic.jpg" alt="D-Dial Team On Site" className="about-hero-img" />
          <div className="contact-grid" style={{ marginTop: '32px' }}>
            <div className="reveal">
              <span className="section-label">WHO WE ARE</span>
              <h2 style={{ fontSize: '32px', marginTop: '12px' }}>
                Derivature Design Impact & Associates 
                Limited</h2>
              <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>
                D-DIAL is a multidisciplinary architecture 
                and design firm in Nigeria — Kaduna • 
                Igarra, Edo • Ikorodu, Lagos. From plan, 
                to design, to build, to finishing — we 
                handle everything, so you don't stress.</p>
              <div className="commitment-box">
                <h3>Our Mission</h3>
                <p>To deliver luxury, durable and affordable buildings — on time, on budget, with zero stress.</p>
              </div>
            </div>
            <div className="reveal">
              <span className="section-label">WHY CHOOSE US</span>
              <h2 style={{ fontSize: '32px', marginTop: '12px' }}>On Site. On Time. On Point.</h2>
              <p style={{ marginTop: '16px' }}>
                <FaCheckCircle/> Plan + Design + Build in one 
                place<br/><FaCheckCircle/>  Transparent pricing 
                & quote<br/><FaCheckCircle/>  Quality materials 
                & supervision<br/><FaCheckCircle/>  Kaduna • Edo 
                • Lagos coverage</p>
              <p style={{ marginTop: '16px' }}><MdPhone/>  0815 492 7283<br/><MdEmail/>  ddialcontactdesk@gmail.com</p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '16px' }}>
                {/* <button onClick={() => goToPage('quote')} className="btn-primary">Get A Quote →</button> */}
                <button onClick={() => goToPage('home')} className="btn-outline">← Back Home</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}