import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContext'; 
import { ThemeContext } from '../Context/ThemeContext'; 

function Navbar() {
  const { token, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext); 
  const navigate = useNavigate();
  const location = useLocation(); 
  
  const [showChatMenu, setShowChatMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login'); 
  };

  return (
    <nav style={styles.nav}>
      
      {/* 1. LEFT: LOGO */}
      <div style={styles.leftSection}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={styles.logoIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={styles.logoText}>SkillX</span>
        </Link>
      </div>

      {/* 2. CENTER: NAVIGATION LINKS */}
      <div style={styles.centerSection}>
        <Link to="/" style={location.pathname === '/' ? styles.navLinkActive : styles.navLink}>Home</Link>
        <Link to={token ? "/dashboard" : "/login"} style={location.pathname === '/dashboard' ? styles.navLinkActive : styles.navLink}>Skills</Link>
        <Link to="/about" style={location.pathname === '/about' ? styles.navLinkActive : styles.navLink}>About</Link>
      </div>

      {/* 3. RIGHT: AUTH BUTTONS */}
      <div style={styles.rightSection}>
        
        {/* THEME TOGGLE (SVG Icons) */}
        <button onClick={toggleTheme} style={styles.themeBtn} title="Toggle Theme">
             {theme === 'dark' ? (
                // Sun Icon
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
             ) : (
                // Moon Icon
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
             )}
        </button>

        {token ? (
          <>
            {/* CHAT DROPDOWN */}
            <div 
              style={{position: 'relative', height: '100%', display: 'flex', alignItems: 'center'}}
              onMouseEnter={() => setShowChatMenu(true)}
              onMouseLeave={() => setShowChatMenu(false)}
            >
                <span 
                    style={location.pathname.includes('/chat') || location.pathname.includes('/groups') ? styles.navLinkActive : styles.navLink}
                >
                    Chat 
                    {/* Small Chevron Down Icon */}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '4px'}}>
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </span>

                {showChatMenu && (
                    <div style={styles.dropdownMenu}>
                        <Link to="/dashboard" style={styles.dropdownItem} className="dropdown-item">
                           {/* Lock Icon */}
                           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '10px'}}>
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                           </svg>
                           Private Chats
                        </Link>

                        <Link to="/groups" style={styles.dropdownItem} className="dropdown-item">
                           {/* Users Icon */}
                           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '10px'}}>
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                <circle cx="9" cy="7" r="4"></circle>
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                           </svg>
                           Groups
                        </Link>

                        <Link to="/chat" style={styles.dropdownItem} className="dropdown-item">
                           {/* Globe Icon */}
                           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '10px'}}>
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="2" y1="12" x2="22" y2="12"></line>
                                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                           </svg>
                           Global Chat
                        </Link>
                    </div>
                )}
            </div>

            <Link to="/resources" style={location.pathname === '/resources' ? styles.navLinkActive : styles.navLink}>Library</Link>
            <Link to="/profile" style={location.pathname === '/profile' ? styles.navLinkActive : styles.navLink}>Profile</Link>
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">
              <button style={styles.loginBtn}>Login</button>
            </Link>
            <Link to="/register">
              <button style={styles.registerBtn}>Register</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

// --- STYLES ---
const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between', 
    alignItems: 'center',
    padding: '15px 40px',
    backgroundColor: 'var(--bg-glass)', 
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid var(--border-subtle)', 
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  
  leftSection: { display: 'flex', alignItems: 'center', width: '200px' },
  centerSection: { display: 'flex', gap: '40px' },
  rightSection: { display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'flex-end', minWidth: '300px' },

  logoIcon: {
    width: '32px',
    height: '32px',
    background: 'var(--gradient-main)', 
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-blue)', 
  },
  logoText: {
    color: 'var(--text-primary)', 
    fontSize: '1.5rem',
    fontWeight: '800',
    letterSpacing: '-0.5px',
  },

  navLink: {
    color: 'var(--text-secondary)', 
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center'
  },
  navLinkActive: {
    color: 'var(--text-primary)', 
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '600',
    textShadow: '0 0 10px rgba(6, 182, 212, 0.8)', 
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center'
  },

  // 👇 DROPDOWN STYLES
  dropdownMenu: {
    position: 'absolute',
    top: '100%',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '12px',
    padding: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    minWidth: '180px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
    zIndex: 1001,
    backdropFilter: 'blur(12px)',
  },
  dropdownItem: {
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    padding: '10px 12px',
    borderRadius: '8px',
    fontSize: '0.9rem',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
  },

  themeBtn: {
    background: 'transparent',
    border: '1px solid var(--border-light)',
    color: 'var(--text-primary)', // Inherit text color for SVG
    borderRadius: '50%',
    width: '35px',
    height: '35px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s',
  },

  loginBtn: {
    display: 'flex',
    alignItems: 'center',
    background: 'transparent',
    border: '1px solid var(--border-light)', 
    color: 'var(--text-primary)', 
    padding: '8px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    transition: 'all 0.2s',
  },
  registerBtn: {
    display: 'flex',
    alignItems: 'center',
    background: 'var(--gradient-main)', 
    border: 'none',
    color: 'white',
    padding: '8px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    boxShadow: '0 0 10px rgba(37, 99, 235, 0.3)',
  },
  logoutBtn: {
    background: 'var(--gradient-main)', 
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    boxShadow: '0 0 10px rgba(37, 99, 235, 0.3)',
    transition: 'all 0.2s',
  }
};

export default Navbar;