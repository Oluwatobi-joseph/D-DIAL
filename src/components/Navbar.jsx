import { FaMoon, FaSun, FaBars } from "react-icons/fa";
export default function Navbar({ isDark, toggleTheme, openSidebar, goToPage, currentPage }) {
  return (
    <header className="navbar">
      <div className="nav-container">
        <button onClick={() => goToPage('home')} className="logo-btn">
          <img src="./public/Navimg.png" alt="D-Dial Logo" 
          className="logo-img" />
        </button>

        <nav className="nav-links">
          <button onClick={() => goToPage('home')} 
          className={currentPage === 'home' ? 'active' : ''}>
            Home</button>
          <button onClick={() => goToPage('services')} 
          className={currentPage === 'services' ? 'active' : ''}>
            Services</button>
          <button onClick={() => goToPage('services')}>About</button>
          <button onClick={() => goToPage('services')} 
          className="nav-cta">Get A Quote</button>
        </nav>

        <div className="nav-actions">
          <button onClick={toggleTheme} 
          className="theme-btn" aria-label="Toggle theme">
            {isDark ? <div className="sun">< FaSun/></div> : <div className="moon">< FaMoon/></div>}
          </button>
          <button onClick={openSidebar} className="menu-btn" aria-label="Open menu">
            <div className="menu-bar">
              <FaBars/>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}