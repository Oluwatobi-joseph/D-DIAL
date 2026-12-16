export default function QuotePage({ goToPage }) {
  return (
    <>
      <section className="page-header">
        <div className="container reveal">
          {/* <span className="section-label">PAGE 04 — GET A QUOTE</span> */}
          <h1>Get A Free Quote</h1>
          <p>Tell us what you want to build — we reply in 24 hours.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: '0', marginTop: '-20px '}}>
        <div className="container">
          <form className="contact-form reveal" onSubmit={(e) => { e.preventDefault(); alert('Thank you! We will contact you.'); }}>
            <input type="text" placeholder="Your Name" required />
            <input type="tel" placeholder="Phone / WhatsApp" required />
            <select required>
              <option value="">Select Service</option>
              <option>Architectural Design</option>
              <option>Building Development</option>
              <option>Project Management</option>
              <option>Interior Design</option>
              <option>Model Design</option>
              <option>General Contractors</option>
            </select>
            <textarea placeholder="Describe your project..." rows="4"></textarea>
            <button className="btn-primary full">Send Request →</button>
          </form>
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <button onClick={() => goToPage('home')} className="btn-outline">← Back Home</button>
          </div>
        </div>
      </section>
    </>
  );
}