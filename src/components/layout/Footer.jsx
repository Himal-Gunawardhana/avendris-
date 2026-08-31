import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerTop}`}>
        <div className={styles.footerBrand}>
          <Link to="/" className={styles.logo}>
            <img src="/logo.png" alt="Avendris Foundation" className={styles.logoImg} />
          </Link>
          <div className={styles.contactInfo} style={{ marginTop: '1.5rem', lineHeight: '1.6' }}>
            <p><strong>Avendris Foundation</strong></p>
            <p>202 N Cedar Ave Ste Num 1</p>
            <p>Owatonna, MN 55060</p>
            <p>United States</p>
            <br />
            <p>EIN: 42-2841497</p>
            <p>IRS-Recognized 501(c)(3) Public Charity</p>
            <p>admin@avendrisfoundation.com</p>
          </div>
        </div>

        <div className={styles.footerLinks}>
          <h4>Navigation</h4>
          <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem 2rem' }}>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/ceri">CERI</Link></li>
            <li><Link to="/programs">Programs</Link></li>
            <li><Link to="/partnerships">Partnerships</Link></li>
            <li><Link to="/impact">Impact</Link></li>
            <li><Link to="/governance">Governance</Link></li>
            <li><Link to="/financial-transparency">Financial Transparency</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/privacy">Privacy</Link></li>
            <li><Link to="/terms">Terms</Link></li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className={`container ${styles.footerBottomContent}`}>
          <p>&copy; Avendris Foundation. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/nondiscrimination">Nondiscrimination</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
