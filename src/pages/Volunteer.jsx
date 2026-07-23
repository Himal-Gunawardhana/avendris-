import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const Volunteer = () => {
  return (
    <div>
      <Helmet>
        <title>Volunteer - Avendris Foundation</title>
        <meta name="description" content="Volunteers can help Avendris Foundation expand access to expertise, mentoring, training, outreach, and community engagement." />
      </Helmet>
      
      {/* Hero Section */}
      <section className="section" style={{ background: '#05101a', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', background: 'linear-gradient(135deg, var(--secondary-light) 0%, var(--accent-color) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Volunteer With Us
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7', marginBottom: '2rem' }}>
            Volunteers can help Avendris Foundation expand access to expertise, mentoring, training, outreach, administration, research, and community engagement.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/contact" className="btn btn-primary" style={{ textDecoration: 'none' }}>Apply to Volunteer</Link>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section section-bg-light" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem' }}>
            
            <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Volunteer Roles</h2>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8', color: 'var(--text-main)', fontSize: '1.1rem' }}>
                <li>Career and entrepreneurship mentors</li>
                <li>Agriculture and environmental educators</li>
                <li>Healthcare and public health educators</li>
                <li>Curriculum reviewers and instructors</li>
                <li>Grant research and development support</li>
                <li>Communications and community outreach</li>
                <li>Program evaluation and data support</li>
                <li>Board and committee service</li>
              </ul>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Volunteer Expectations</h2>
                <p style={{ lineHeight: '1.8', color: 'var(--text-main)', fontSize: '1.1rem' }}>
                  Volunteers must follow confidentiality, conflict-of-interest, safeguarding, nondiscrimination, data-protection, and professional-conduct requirements. Roles involving youth, vulnerable adults, financial access, health education, or international operations may require screening, credentials, references, training, or written agreements.
                </p>
              </div>
              <div style={{ background: 'var(--primary-light)', padding: '2.5rem', borderRadius: '16px', color: 'white', textAlign: 'center' }}>
                <h3 style={{ color: 'white', marginBottom: '1rem' }}>Get in Touch</h3>
                <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '0.5rem' }}>Primary volunteer contact:</p>
                <a href="mailto:admin@avedrisfoundation.com" style={{ color: 'var(--accent-color)', fontWeight: '600', fontSize: '1.1rem' }}>admin@avedrisfoundation.com</a>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Volunteer;
