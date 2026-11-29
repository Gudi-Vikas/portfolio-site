import React, { useState } from 'react'
import './Navbar.css'
import { Link, useLocation } from 'react-router-dom'

const mobileNavItems = [
  { to: '/', label: 'Home' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Mobile menu handlers
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className='navbar-container'>
      {/* Desktop Navigation */}
      <div className="desktop-nav">
        <Link to='/'>
          <button className='nav-button top-left'>HOME</button>
        </Link>
        <div className='top-right-nav'>
          <Link to='/skills'>
            <button className='nav-button top-nav-button'>SKILLS</button>
          </Link>
          <Link to='/projects'>
            <button className='nav-button top-nav-button'>PROJECTS</button>
          </Link>
          <Link to='/experience'>
            <button className='nav-button top-nav-button'>EXPERIENCE</button>
          </Link>
        </div>
        <Link to='/about'>
          <button className='nav-button bottom-left'>ABOUT</button>
        </Link>
        <Link to='/contact'>
          <button className='nav-button bottom-right'>CONTACT ME</button>
        </Link>
      </div>

      {/* Mobile Navigation */} 
      <div className="mobile-nav">
        <button 
          className={`hamburger-menu ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`} onClick={closeMobileMenu}>
          <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <h2>Menu</h2>
              <button className="mobile-menu-close" onClick={closeMobileMenu}>
                <span>×</span>
              </button>
            </div>
            
            <nav className="mobile-menu-nav">
              {mobileNavItems.map((item) => {
                const isActive = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={closeMobileMenu}
                    className={`mobile-menu-item${isActive ? ' active' : ''}`}
                  >
                    <span className="mobile-menu-text">{item.label}</span>
                    <span className="mobile-menu-arrow" aria-hidden="true">→</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
