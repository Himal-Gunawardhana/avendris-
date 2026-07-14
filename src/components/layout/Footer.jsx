import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerTop}`}>
        <div className={styles.footerBrand}>
          <Link to="/" className={styles.logo}>
            <img src="/logo.png" alt="Karekrest Industries" className={styles.logoImg} />
          </Link>
          <p className={styles.mission}>
            Dedicated to workforce development, sustainable agriculture, public health, and economic growth in underserved communities worldwide.
          </p>
          <div className={styles.social}>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Twitter">TW</a>
            <a href="#" aria-label="LinkedIn">IN</a>
            <a href="#" aria-label="YouTube">YT</a>
          </div>
        </div>

        <div className={styles.footerLinks}>
          <h4>Explore</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/programs">Programs</Link></li>
            <li><Link to="/research">Research</Link></li>
            <li><Link to="/volunteer">Volunteer</Link></li>
            <li><Link to="/careers">Careers</Link></li>
          </ul>
        </div>

        <div className={styles.footerLinks}>
          <h4>Resources</h4>
          <ul>
            <li><Link to="/partnerships">Partnership Portal</Link></li>
            <li><Link to="/resources">Resource Center</Link></li>
            <li><Link to="/media">Media Center</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </div>

        <div className={styles.footerContact}>
          <h4>Contact</h4>
          <ul>
            <li>
              <MapPin size={18} />
              <span>123 Foundation Way, Suite 400<br/>Washington, DC 20001</span>
            </li>
            <li>
              <Phone size={18} />
              <span>+1 (800) 123-4567</span>
            </li>
            <li>
              <Mail size={18} />
              <span>contact@karekrest.com</span>
            </li>
          </ul>
          <p style={{ marginTop: '1rem', color: 'rgba(255,255,255,0.9)' }}>
            Please <Link to="/contact" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>contact us</Link> for more information.
          </p>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className={`container ${styles.footerBottomContent}`}>
          <p>&copy; {new Date().getFullYear()} Karekrest Industries. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
            <Link to="/accessibility">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
