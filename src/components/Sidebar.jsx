import { FaMoon, FaSun, FaTimes} from "react-icons/fa";
export default function Sidebar({ isOpen, closeSidebar, isDark, toggleTheme, goToPage }) {
  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'show' : ''}`} onClick={closeSidebar} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-top">
          <img src="./public/Navimg.png" alt="D-Dial" className="sidebar-logo-img" />
          <button onClick={closeSidebar} className="close-btn">
            <div className="close-icon">
              <FaTimes/>
            </div></button>
        </div>

        <nav className="sidebar-links">
          <button onClick={() => goToPage('home')}>Home <span>01</span></button>
          <button onClick={() => goToPage('services')}>Services <span>02</span></button>
          <button onClick={() => goToPage('services')}>About <span>03</span></button>
          <button onClick={() => goToPage('services')}>Contact <span>04</span></button>
        </nav>

        <div className="sidebar-bottom">
          <button onClick={toggleTheme} className="sidebar-theme">
            {isDark ? 
            <div className="Sun">< FaSun/> <b>Light Mode</b></div>  
            : <div className="Moon">< FaMoon/> <b>Dark Mode</b></div>}
          </button>
          {/* <p className="sidebar-phone">+234 815 492 7283</p>
          <p className="sidebar-email">ddialcontactdesk@gmail.com</p>
          <p className="sidebar-address">Kaduna • Edo • Lagos</p> */}
        </div>
      </aside>
    </>
  );
}