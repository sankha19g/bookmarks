import './Navbar.css';

const links = ['Study', 'Fashion', 'Bookmarks'];

export default function Navbar({ activeTab, onNavigate }) {
  return (
    <nav className="navbar" id="main-navbar">
      <a href="#" className="navbar__brand" onClick={() => onNavigate('Study')}>
        <div className="navbar__logo">G</div>
        <span className="navbar__brand-name">Glassmix</span>
      </a>

      <ul className="navbar__links">
        {links.map((link) => (
          <li key={link}>
            <a 
              href="#" 
              className={activeTab === link ? 'active' : ''} 
              id={`nav-link-${link.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link);
              }}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <div className="navbar__actions">
        <div className="navbar__search">
          <span className="navbar__search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search..."
            id="navbar-search-input"
            aria-label="Search"
          />
        </div>
        <button className="btn-ghost" id="btn-login">Sign In</button>
        <button className="btn-primary" id="btn-signup">Get Started</button>
      </div>
    </nav>
  );
}
