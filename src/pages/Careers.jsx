import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const Careers = () => {
  return (
    <div>
      <Helmet>
        <title>Careers and Service Opportunities - Avendris Foundation</title>
        <meta name="description" content="Explore employment, fellowship, internship, and service opportunities with Avendris Foundation." />
      </Helmet>
      
      {/* Hero Section */}
      <section className="section" style={{ background: '#05101a', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', background: 'linear-gradient(135deg, var(--secondary-light) 0%, var(--accent-color) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Careers & Service
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7', marginBottom: '2rem' }}>
            Join our mission to expand economic opportunity and build resilient communities.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section section-bg-light" style={{ padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          
          <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)', marginBottom: '3rem' }}>
            <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Current Opportunities</h2>
            <p style={{ lineHeight: '1.8', color: 'var(--text-main)', fontSize: '1.1rem', marginBottom: '1rem' }}>
              Avendris Foundation may post employment, fellowship, internship, consultancy, volunteer, and Board-service opportunities as organizational capacity grows. 
            </p>
            <p style={{ lineHeight: '1.8', color: 'var(--text-main)', fontSize: '1.1rem' }}>
              All selections should be based on documented qualifications, organizational need, available funding, and equitable recruitment practices.
            </p>
          </div>

          <div style={{ background: 'var(--background-light)', padding: '3rem', borderRadius: '16px', marginBottom: '3rem' }}>
            <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Equal Opportunity Statement</h2>
            <p style={{ lineHeight: '1.8', color: 'var(--text-main)', fontSize: '1.1rem' }}>
              Avendris Foundation is committed to equal opportunity and does not discriminate on the basis of race, color, national origin, ethnicity, religion, sex, pregnancy, disability, age, veteran status, or any other status protected by applicable law.
            </p>
          </div>

          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Employment and service inquiries:</p>
            <a href="mailto:admin@avedrisfoundation.com" style={{ color: 'var(--accent-color)', fontSize: '1.3rem', fontWeight: 'bold', textDecoration: 'none' }}>
              admin@avedrisfoundation.com
            </a>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Careers;
