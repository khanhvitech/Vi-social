import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useScrollDirection } from '../../hooks';
import { navigation, companyInfo } from '../../data/navigation';
import styles from './Header.module.css';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { scrollDirection, scrollY } = useScrollDirection();
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleDropdownToggle = (id) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  const isHeaderHidden = scrollDirection === 'down' && scrollY > 100;
  const isHeaderSolid = scrollY > 50;

  return (
    <header 
      className={`${styles.header} ${isHeaderHidden ? styles.hidden : ''} ${isHeaderSolid ? styles.solid : ''}`}
    >
      <div className={styles.container}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <span>V</span>
          </div>
          <span className={styles.logoText}>{companyInfo.name}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          {navigation.map((item) => (
            <div key={item.id} className={styles.navItem}>
              {item.dropdown ? (
                <div 
                  className={styles.dropdownWrapper}
                  onMouseEnter={() => setActiveDropdown(item.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button 
                    className={`${styles.navLink} ${location.pathname.startsWith(item.path) ? styles.active : ''}`}
                  >
                    {item.label}
                    <i className="fas fa-chevron-down"></i>
                  </button>
                  <div className={`${styles.dropdown} ${activeDropdown === item.id ? styles.dropdownActive : ''}`}>
                    {item.dropdown.map((subItem, index) => (
                      <Link 
                        key={index} 
                        to={subItem.path} 
                        className={styles.dropdownItem}
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link 
                  to={item.path} 
                  className={`${styles.navLink} ${location.pathname === item.path ? styles.active : ''}`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className={`${styles.mobileMenuBtn} ${mobileMenuOpen ? styles.open : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`${styles.mobileNav} ${mobileMenuOpen ? styles.mobileNavOpen : ''}`}>
        <nav className={styles.mobileNavContent}>
          {navigation.map((item) => (
            <div key={item.id} className={styles.mobileNavItem}>
              {item.dropdown ? (
                <>
                  <button 
                    className={styles.mobileNavLink}
                    onClick={() => handleDropdownToggle(item.id)}
                  >
                    {item.label}
                    <i className={`fas fa-chevron-down ${activeDropdown === item.id ? styles.rotated : ''}`}></i>
                  </button>
                  <div className={`${styles.mobileDropdown} ${activeDropdown === item.id ? styles.mobileDropdownOpen : ''}`}>
                    {item.dropdown.map((subItem, index) => (
                      <Link 
                        key={index} 
                        to={subItem.path} 
                        className={styles.mobileDropdownItem}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link 
                  to={item.path} 
                  className={styles.mobileNavLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
