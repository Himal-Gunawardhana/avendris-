import { Helmet } from 'react-helmet-async';
import { Briefcase, Building2, Landmark, Building, HeartHandshake, Globe } from 'lucide-react';

const Partnerships = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Partnerships - Avendris Foundation</title>
        <meta name="description" content="Partnership is part of the CERI model. Avendris Foundation seeks responsible collaboration with employers, educators, and organizations." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>Partnerships</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>Collaboration for Economic Resilience</p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section section-bg-white" style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            Partnership is part of the CERI model. Avendris Foundation seeks responsible collaboration among government agencies, employers, colleges, universities, technical schools, workforce organizations, foundations, corporations, community organizations, international-development institutions, municipalities, agriculture organizations, healthcare organizations, manufacturers, financial institutions, and responsible private-sector partners.
          </p>
        </div>
      </section>

      {/* Partner Types Grid */}
      <section className="section" style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '2rem' }}>
            
            {/* Employers */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <Briefcase size={28} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Employers</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Curriculum guidance, hiring pipelines, internships, apprenticeships, mentors, equipment support, work-based learning.</p>
              </div>
            </div>

            {/* Educational Institutions */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <Building2 size={28} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Educational Institutions</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Curriculum alignment, faculty expertise, research, facilities, credentials, technical education.</p>
              </div>
            </div>

            {/* Government */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <Landmark size={28} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Government</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Workforce, economic development, rural development, youth, agriculture, public-health education, and community-development partnerships.</p>
              </div>
            </div>

            {/* Corporations */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <Building size={28} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Corporations</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Philanthropy, sponsorship, employee volunteering, technology, donated equipment, workforce partnerships, technical expertise.</p>
              </div>
            </div>

            {/* Foundations & Philanthropy */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <HeartHandshake size={28} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Foundations & Philanthropy</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Program grants, capacity-building support, challenge grants, evaluation, innovation, community investment.</p>
              </div>
            </div>

            {/* International Partners */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <Globe size={28} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>International Partners</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Local implementation, technical expertise, public institutions, universities, community organizations, multilaterals, and development partners.</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Partnerships;
