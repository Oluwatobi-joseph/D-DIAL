// import { FaWhatsapp } from "react-icons/fa"
// export default function QuotePage({ goToPage }) {
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const name = form[0].value;
//     const phone = form[1].value;
//     const service = form[2].value;
//     const message = form[3].value;

//     const text = `Hello D-DIAL! New Quote Request%0A%0AName: ${name}%0APhone: ${phone}%0AService: ${service}%0AMessage: ${message}`;
    
//     // 1. Send to Email (via FormSubmit)
//     fetch("https://formsubmit.co/ajax/ddialcontactdesk@gmail.com", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name, phone, service, message, _subject: "New D-DIAL Quote Request" })
//     });

//     // 2. Send to WhatsApp
//     window.open(`https://wa.me/2348036445715?text=${text}`, "_blank");
//     alert('Thank you! We will contact you. Your WhatsApp don open too.');
//     form.reset();
//   };

//   return (
//     <>
//       <section className="page-header">
//         <div className="container reveal">
//           {/* <span className="section-label">PAGE 04 — GET A QUOTE</span> */}
//           <h1>Get A Free Quote</h1>
//           <p>Tell us what you want to build — we reply in 24 hours.</p>
//         </div>
//       </section>
//       <section className="section" style={{ paddingTop: 0 }}>
//         <div className="container">
//           <form className="contact-form reveal" onSubmit={handleSubmit}>
//             <input type="text" placeholder="Your Name" required />
//             <input type="tel" placeholder="Phone / WhatsApp" required />
//             <select required>
//               <option value="">Select Service</option>
//               <option>Architectural Design</option>
//               <option>Building Development</option>
//               <option>Project Management</option>
//               <option>Interior Design</option>
//               <option>Model Design</option>
//               <option>General Contractors</option>
//             </select>
//             <textarea placeholder="Describe your project..." rows="4"></textarea>
//             <button className="btn-primary full">Send Request →</button>
//           </form>
//           <div style={{ textAlign: 'center', marginTop: '16px' }}>
//             <button onClick={() => goToPage('home')} className="btn-outline">← Back Home</button>
//           </div>
//         </div>
//       </section>

//       {/* WHATSAPP FLOATING ICON */}
//       <a href="https://wa.me/2348036445715?text=Hello%20D-DIAL!%20I%20want%20a%20quote." 
//       target="_blank" rel="noreferrer" 
//       style={{ position: 'fixed', bottom: '20px', right: '20px', 
//       width: '56px', height: '56px', background: '#25D366', 
//       borderRadius: '50%', display: 'flex', alignItems: 'center', 
//       justifyContent: 'center', fontSize: '28px', 
//       boxShadow: '0 4px 12px rgba(0,0,0,0.3)', zIndex: 9999, 
//       textDecoration: 'none' }}><FaWhatsapp/></a>
//     </>
//   );
// }