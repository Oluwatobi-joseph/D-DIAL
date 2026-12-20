const allServices = [
  { num: '01', title: 'Architectural Design', desc: 'Concept to detailed design for residential, commercial, and mixed-use developments. Focused on context, structure, and long-term value.', img: '/public/new-architectural-design .jpg', tag: 'PLAN + DESIGN' },
  { num: '02', title: 'Building Development', desc: 'Feasibility, site analysis, masterplanning and end-to-end development from first sketch to handover.', img: '/public/Build-construction .jpg', tag: 'DEVELOPMENT' },
  { num: '03', title: 'Project Management', desc: 'Cost, timeline and quality control. We coordinate contractors, manage risk and deliver on schedule.', img: '/public/new-project-management .jpg', tag: 'MANAGEMENT' },
  { num: '04', title: 'Interior Design', desc: 'Refined interiors that balance function, materiality, and experience for modern living and workspaces.', img: '/public/new-interior.jpg', tag: 'INTERIOR' },
  { num: '05', title: 'Model Design', desc: 'Physical scale models and 3D visualisation to help you see your building before we build it.', img: '/public/new-model-design.jpg', tag: '3D + MODEL' },
  { num: '06', title: 'General Distribution', desc: 'Procurement and distribution of building materials, fixtures and equipment from vetted suppliers nationwide.', img: '/public/new-general-distribution .jpg', tag: 'MATERIALS' },
  { num: '07', title: 'General Contractors', desc: 'Reliable construction execution, civil works, renovations and refurbishment with certified contractors.', img: '/public/contractors .jpg', tag: 'CONSTRUCTION' },
];
import { FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
export default function ServicesPage({ goToPage }) {
  return (
    <>
      <section className="page-header">
        <div className="container reveal">
          {/* <span className="section-label">PAGE 02 — WHAT WE OFFER</span> */}
          <h1>What We Offer</h1>
          <p>Tailored, high-impact architecture & design services. Every service is delivered with precision, sustainability, and measurable value.</p>
        </div>
      </section>

      <section className="services-premium">
        <div className="container">
          <div className="services-layout">
            <div className="services-list">
              {allServices.map((s) => (
                <button key={s.num} onClick={() => goToPage('quote')} className="service-row reveal">
                  <img src={s.img} alt={s.title} className="service-row-img" />
                  <span className="service-num">{s.num}</span>
                  <div className="service-row-text">
                    <span className="service-tag">{s.tag}</span>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <span className="service-cta">Get A Quote →</span>
                  </div>
                  {/* <span className="service-arrow">→</span> */}
                </button>
              ))}
            </div>

            <aside className="services-side reveal">
              <div className="gold-line"></div>
              <h3>Start Your Project</h3>
              <p>Ready to build with confidence? Our
                team is available for consultation and feasibility calls.</p>
              {/* <img src="/public/Navimg.png" alt="D-Dial Team" className="side-pic" /> */}
              <div className="side-contact">
                <p><MdEmail/> <b>ddialcontactdesk@gmail.com</b> </p>
                <p><MdPhone/> <b> 0815 492 7283</b> /
                  <b> 0803 644 5715</b></p>
              </div>
              <button onClick={() => goToPage('quote')} className="btn-gold" style={{ width: '100%' }}>Book A Consultation →</button>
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

      {/* ABOUT + CONTACT - Keep your original, just add pic */}
      <section className="section" id="contact-form">
        <div className="container contact-grid">
          <div className="reveal">
            <span className="section-label">ABOUT D-DIAL</span>
            <h2 style={{ fontSize: '32px', marginTop: '12px' }}>Derivature Design Impact & Associates Limited</h2>
            <img src="/public/new-about-pic.jpg" alt="D-Dial on site" className="about-inline-img" />
            <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>D-DIAL is a multidisciplinary architecture and design firm committed to creating impactful, sustainable, and functional built environments. Our team works collaboratively to deliver excellence at every stage — from planning to completion.</p>
            <div className="commitment-box">
              <h3>Our Commitment</h3>
              <p>✓ Sustainable & Contextual Design</p>
              <p>✓ Quality & Compliance Assurance</p>
              <p>✓ Client-Focused Collaboration</p>
            </div>
            <button onClick={() => goToPage('about')} className="btn-primary" style={{ marginTop: '18px' }}>Read Full About →</button>
          </div>
          <div className="reveal">
            <span className="section-label">CONTACT US</span>
            <h2 style={{ fontSize: '32px', marginTop: '12px' }}>We're Here To Discuss Your Dream Project.</h2>
            <div className="contact-item"><strong><FaMapMarkerAlt/> Kaduna Office</strong><p>No. 21 Federal Housing Estate, Gonin Gora, Kaduna. P.O Box 10533</p></div>
            <div className="contact-item"><strong><FaMapMarkerAlt/> Edo Office</strong><p>No. 31 Market Road, Igarra, Edo State</p></div>
            <div className="contact-item"><strong><FaMapMarkerAlt/> Lagos Office</strong><p>No. 10 Olatunbosun Olawale Street, Ladegboye, Ikorodu, Lagos State</p></div>
            <div className="contact-item"><strong><MdPhone/> Phone</strong><p>+234 815 492 7283<br />+234 803 644 5715</p></div>
            <div className="contact-item"><strong><MdEmail/> Email</strong><p>ddialcontactdesk@gmail.com</p></div>
          </div>
        </div>
        <div className="container">
          <form className="contact-form reveal" onSubmit={async (e) => {e.preventDefault();
            const form = e.target;
            const name = form[0].value;
            const phone = form[1].value;
            const service = form[2].value;
            const message = form[3].value;
            const text = `Hello D-DIAL! New Message%0A%0AName: ${name}%0APhone: ${phone}%0ANeed: ${service}%0AMessage: ${message}`;
              fetch("https://formsubmit.co/ajax/ddialcontactdesk@gmail.com",{
                method: "POST",
                headers: { "Content-Type":"application/json" },
                body: JSON.stringify({ name, phone, service, message, _subject:
                  "New D-DIAL Contact Message" }) }); 
              window.open(`https://wa.me/2348036445715?text=${text}`, "_blank");
                  alert('Message sent! WhatsApp has been opened.');
                    form.reset();
          }}>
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