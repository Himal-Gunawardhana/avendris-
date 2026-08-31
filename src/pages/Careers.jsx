import { Helmet } from 'react-helmet-async';
import { Users, Briefcase, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const Careers = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Careers & Staffing - Avendris Foundation</title>
        <meta name="description" content="Executing a public-benefit mission requires highly capable professionals. Explore career opportunities with Avendris Foundation." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>Careers & Staffing</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>Build Your Career While Building Communities</p>
        </div>
      </section>

      <section className="section section-bg-white" style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            Executing a public-benefit mission requires highly capable professionals. Avendris Foundation seeks to recruit, retain, and develop talented individuals who are committed to our mission of economic resilience.
          </p>
        </div>
      </section>

      <section className="section" style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '4rem' }}>
            
            <div>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Our Approach to Staffing</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ background: 'var(--bg-light)', padding: '0.75rem', borderRadius: '50%' }}>
                    <Users size={20} style={{ color: 'var(--accent-color)' }} />
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)', fontSize: '1.1rem' }}>Equal Opportunity</h3>
                    <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Avendris Foundation is an equal opportunity employer. For more information, please see our <Link to="/nondiscrimination" style={{ color: 'var(--accent-color)' }}>Nondiscrimination Policy</Link>.</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ background: 'var(--bg-light)', padding: '0.75rem', borderRadius: '50%' }}>
                    <Briefcase size={20} style={{ color: 'var(--accent-color)' }} />
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)', fontSize: '1.1rem' }}>Fair Compensation</h3>
                    <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>We provide competitive compensation and benefits appropriate for a charitable organization of our size and scope. We do not use unpaid interns to replace paid staff.</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ background: 'var(--bg-light)', padding: '0.75rem', borderRadius: '50%' }}>
                    <Award size={20} style={{ color: 'var(--accent-color)' }} />
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)', fontSize: '1.1rem' }}>Professional Development</h3>
                    <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>We believe in investing in our team's capacity to deliver stronger programmatic outcomes.</p>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Open Positions</h2>
              
              <div style={{ padding: '2rem', background: '#f1f5f9', borderRadius: '8px', textAlign: 'center', border: '1px dashed #cbd5e1' }}>
                <Briefcase size={32} style={{ color: '#94a3b8', margin: '0 auto 1rem auto' }} />
                <h3 style={{ margin: '0 0 0.5rem 0', color: '#475569', fontSize: '1.1rem' }}>No open positions at this time</h3>
                <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>
                  Please check back later as we continue to grow our initiatives.
                </p>
              </div>
              
              <div style={{ marginTop: '2rem' }}>
                 <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', margin: 0 }}>
                   To submit your resume for future consideration, please email it to <a href="mailto:careers@avendrisfoundation.org" style={{ color: 'var(--accent-color)' }}>careers@avendrisfoundation.org</a> with your area of expertise in the subject line.
                 </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
