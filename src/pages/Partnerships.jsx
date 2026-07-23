import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const Partnerships = () => {
  return (
    <div>
      <Helmet>
        <title>Partnerships - Avendris Foundation</title>
        <meta name="description" content="We work with organizations that bring expertise, trust, resources, and accountability." />
      </Helmet>
      
      {/* Hero Section */}
      <section className="section" style={{ background: '#05101a', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', background: 'linear-gradient(135deg, var(--secondary-light) 0%, var(--accent-color) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Partnerships That Strengthen Public Benefit
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7', marginBottom: '2rem' }}>
            We work with organizations that bring expertise, trust, resources, and accountability.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#opportunities" className="btn btn-primary" style={{ textDecoration: 'none' }}>Become a Partner</a>
            <Link to="/contact" className="btn btn-outline" style={{ textDecoration: 'none', color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>Contact Our Team</Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section section-bg-white" style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
            Avendris Foundation seeks mission-aligned partnerships with educational institutions, government agencies, employers, healthcare organizations, agricultural organizations, community groups, foundations, corporations, professional associations, and international-development partners.
          </p>
        </div>
      </section>

      {/* Opportunities & Standards */}
      <section id="opportunities" className="section section-bg-light" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem' }}>
            
            <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Partnership Opportunities</h2>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8', color: 'var(--text-main)', fontSize: '1.1rem' }}>
                <li>Curriculum and instructor support</li>
                <li>Workforce referrals and employer engagement</li>
                <li>Agriculture demonstrations and technical assistance</li>
                <li>Public health and water education</li>
                <li>Research and program evaluation</li>
                <li>Equipment or facility support</li>
                <li>Volunteer expertise and mentoring</li>
                <li>Sponsorship and grant collaboration</li>
              </ul>
            </div>

            <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Partnership Standards</h2>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8', color: 'var(--text-main)', fontSize: '1.1rem' }}>
                <li>Written agreement defining roles, funds, branding, data, equipment, and reporting.</li>
                <li>Due diligence appropriate to the size and risk of the partnership.</li>
                <li>No private benefit inconsistent with charitable purposes.</li>
                <li>No political campaign intervention or unlawful activity.</li>
                <li>Independent review of conflicts of interest.</li>
                <li>Clear participant safeguarding and complaint procedures.</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Partnerships;
