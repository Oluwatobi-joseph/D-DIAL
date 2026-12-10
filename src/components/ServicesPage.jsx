const allServices = [
  { num: '01', title: 'Architectural Design', desc: 'Concept to detailed design for residential, commercial, and mixed-use developments. Focused on context, structure, and long-term value.' },
  { num: '02', title: 'Building Development', desc: 'Feasibility, site analysis, masterplanning and end-to-end development from first sketch to handover.' },
  { num: '03', title: 'Project Management', desc: 'Cost, timeline and quality control. We coordinate contractors, manage risk and deliver on schedule.' },
  { num: '04', title: 'Interior Design', desc: 'Refined interiors that balance function, materiality, and experience for modern living and workspaces.' },
  { num: '05', title: 'Model Design', desc: 'Physical scale models and 3D visualisation to help you see your building before we build it.' },
  { num: '06', title: 'General Distribution', desc: 'Procurement and distribution of building materials, fixtures and equipment from vetted suppliers nationwide.' },
  { num: '07', title: 'General Contractors', desc: 'Reliable construction execution, civil works, renovations and refurbishment with certified contractors.' },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-header">
        <div className="container reveal">
          <span className="section-label">PAGE 02 — WHAT WE OFFER</span>
          <h1>What We Offer</h1>
          <p>Tailored, high-impact architecture & design services. Every service is delivered with precision, sustainability, and measurable value.</p>
        </div>
      </section>

      {/* $10K SERVICE LIST - NO BLUR, SOLID */}
      <section className="services-premium">
        <div className="container">
          <div className="services-layout">
            <div className="services-list">
              {allServices.map((s) => (
                <a key={s.num} href="#contact-form" className="service-row reveal">
                  <span className="service-num">{s.num}</span>
                  <div className="service-row-text">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                  <span className="service-arrow">→</span>
                </a>
              ))}
            </div>

            <aside className="services-side reveal">
              <div className="gold-line"></div>
              <h3>Start Your Project</h3>
              <p>Ready to build with confidence? Our team is available for consultation and feasibility calls.</p>
              <div className="side-contact">
                <p>✉️ ddialcontactdesk@gmail.com</p>
                <p>📞 +234 815 492 7283<br />+234 803 644 5715</p>
              </div>
              <a href="#contact-form" className="btn-gold">Book A Consultation →</a>
              <div className="side-box">
                <strong>Our Offices</strong>
                <p><b>Kaduna:</b> No. 21 Federal Housing Estate, Gonin Gora, Kaduna. P.O Box 10533</p>
                <p><b>Edo:</b> No. 31 Market Road, Igarra, Edo State</p>
                <p><b>Lagos:</b> No. 10 Olatunbosun Olawale Street, Ladegboye, Ikorodu, Lagos State</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ABOUT + CONTACT */}
      <section className="section" id="contact-form">
        <div className="container contact-grid">
          <div className="reveal">
            <span className="section-label">ABOUT D-DIAL</span>
            <h2 style={{ fontSize: '32px', marginTop: '12px' }}>Derivature Design Impact & Associates Limited</h2>
            <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>D-DIAL is a multidisciplinary architecture and design firm committed to creating impactful, sustainable, and functional built environments. Our team works collaboratively to deliver excellence at every stage — from planning to completion.</p>
            <div className="commitment-box">
              <h3>Our Commitment</h3>
              <p>✓ Sustainable & Contextual Design</p>
              <p>✓ Quality & Compliance Assurance</p>
              <p>✓ Client-Focused Collaboration</p>
            </div>
          </div>

          <div className="reveal">
            <span className="section-label">CONTACT US</span>
            <h2 style={{ fontSize: '32px', marginTop: '12px' }}>We're Here To Discuss Your Next Project.</h2>
            <div className="contact-item"><strong>📍 Kaduna Office</strong><p>No. 21 Federal Housing Estate, Gonin Gora, Kaduna. P.O Box 10533</p></div>
            <div className="contact-item"><strong>📍 Edo Office</strong><p>No. 31 Market Road, Igarra, Edo State</p></div>
            <div className="contact-item"><strong>📍 Lagos Office</strong><p>No. 10 Olatunbosun Olawale Street, Ladegboye, Ikorodu, Lagos State</p></div>
            <div className="contact-item"><strong>📞 Phone</strong><p>+234 815 492 7283<br />+234 803 644 5715</p></div>
            <div className="contact-item"><strong>✉️ Email</strong><p>ddialcontactdesk@gmail.com</p></div>
          </div>
        </div>

        <div className="container">
          <form className="contact-form reveal" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your Name" required />
            <input type="tel" placeholder="Phone Number" required />
            <select>
              <option>What do you need?</option>
              <option>Architectural Design</option>
              <option>Building Development</option>
              <option>Interior Design</option>
              <option>Project Management</option>
              <option>Model Design</option>
              <option>General Contractors</option>
            </select>
            <textarea placeholder="Tell us about your project..." rows="4"></textarea>
            <button className="btn-primary full">Send Message →</button>
          </form>
        </div>
      </section>
    </>
  );
}