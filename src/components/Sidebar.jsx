import { FaMoon, FaSun, FaTimes, FaLocationArrow} from "react-icons/fa";
export default function Sidebar({ isOpen, closeSidebar, isDark, toggleTheme, goToPage }) {
  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'show' : ''}`} onClick={closeSidebar} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-top">
          <img src="/Navimg.png" alt="D-Dial" className="sidebar-logo-img" />
          <button onClick={closeSidebar} className="close-btn"><div className="close-icon">
              <FaTimes/>
            </div></button>
        </div>
        <nav className="sidebar-links">
          <button onClick={() => goToPage('home')}>Home <span>01</span></button>
          <button onClick={() => goToPage('about')}>About <span>02</span></button>
          <button onClick={() => goToPage('services')}>Services <span>03</span></button>
          {/* <button onClick={() => goToPage('quote')}>Get A Quote <span>04</span></button> */}
        </nav>
        {/* CATCHY: Small pic inside sidebar */}
        {/* <div className="sidebar-pic-box">
          <img src="/public/about-team.jpg" alt="D-Dial on site" />
          <p>On site. On time. On point.</p>
        </div> */}
        <div className="sidebar-bottom">
          <button onClick={toggleTheme} className="sidebar-theme">{isDark ? <div className="Sun">< FaSun/> <b className="light-mode-sidebar">Light Mode</b></div>  
            : <div className="Moon">< FaMoon/> <b className="dark-mode-sidebar">Dark Mode</b></div>}</button>
          {/* <p className="sidebar-phone">+234 815 492 7283</p>
          <p className="sidebar-email">ddialcontactdesk@gmail.com</p>
          <p className="sidebar-address">Kaduna • Edo • Lagos</p> */}
        </div>
      </aside>
    </>
  );
}