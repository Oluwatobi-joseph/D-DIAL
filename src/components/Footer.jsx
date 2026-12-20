export default function Footer({ goToPage }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>D-DIAL GROUP</h3>
          <p>
            Derivature Design Impact & Associates 
            Limited.<br />We Plan, We Design, & We 
            Build.
            </p>
          <p style={{ marginTop: '12px', fontSize: '13px' }}>
            Architecture • Construction • Design — built with 
            integrity across Nigeria.</p>
        </div>
        {/* <div>
          <h4>Navigate</h4>
          <button onClick={() => goToPage('home')}>Home</button>
          <button onClick={() => goToPage('services')}>Services</button>
          <button onClick={() => goToPage('about')}>About</button>
          <button onClick={() => goToPage('quote')}>Get A Quote</button>
        </div>
        <div>
          <h4>Contact</h4>
          <p>+234 815 492 7283<br />+234 803 644 5715<br />ddialcontactdesk@gmail.com</p>
          <p style={{ marginTop: '10px', fontSize: '13px' }}>
            Kaduna • Igarra, Edo • Ikorodu, Lagos</p>
        </div> */}
      </div>
      <div className="footer-bottom">© 2026 D-Dial 
        Group — Derivature Design Impact & Associates 
        Limited. All Rights Reserved.</div>
    </footer>
  );
}