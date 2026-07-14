import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';
import { useState } from 'react';
import styles from './Header.module.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const isActive = (path) => location.pathname === path ? styles.active : '';

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        <Link to="/" className={styles.logo} onClick={closeMobileMenu}>
          <img src="/logo.png" alt="Karekrest Industries" className={styles.logoImg} />
        </Link>
        
        <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
          <Link to="/" className={`${styles.navLink} ${isActive('/')}`} onClick={closeMobileMenu}>Home</Link>
          <Link to="/about" className={`${styles.navLink} ${isActive('/about')}`} onClick={closeMobileMenu}>About</Link>
          <Link to="/programs" className={`${styles.navLink} ${isActive('/programs')}`} onClick={closeMobileMenu}>Programs</Link>
          <Link to="/research" className={`${styles.navLink} ${isActive('/research')}`} onClick={closeMobileMenu}>Research</Link>
          <Link to="/contact" className={`${styles.navLink} ${isActive('/contact')}`} onClick={closeMobileMenu}>Contact</Link>
          
          <div className={styles.mobileActions}>
            <Link to="/donate" className="btn btn-secondary" onClick={closeMobileMenu}>
              <Heart size={18} style={{ marginRight: '8px' }} />
              Donate
            </Link>
          </div>
        </nav>

        <div className={styles.desktopActions}>
          <Link to="/donate" className="btn btn-secondary">
            <Heart size={18} style={{ marginRight: '8px' }} />
            Donate
          </Link>
        </div>

        <button className={styles.menuToggle} onClick={toggleMobileMenu} aria-label="Toggle Menu">
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
