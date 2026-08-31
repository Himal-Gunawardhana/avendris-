import { Helmet } from 'react-helmet-async';
import { Globe2, HardHat, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const GlobalLiberia = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Global & Liberia - Avendris Foundation</title>
        <meta name="description" content="CERI Global - Building Local Capacity for Sustainable Economic Development" />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>CERI Global</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>Building Local Capacity for Sustainable Economic Development</p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section section-bg-white" style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            Avendris Foundation's international work begins with the same principle used in the United States: people and communities become more resilient when they possess the skills, systems, resources, partnerships, and institutions needed to create economic opportunity.
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginTop: '1.5rem' }}>
            <strong>Liberia</strong> is an important focus of Avendris Foundation's international-development strategy. Potential areas include workforce development, agriculture, aquaculture, entrepreneurship, technical education, manufacturing education, environmental sustainability, youth development, clean-water education, community health education, and community economic development.
          </p>
        </div>
      </section>

      {/* Key Approaches */}
      <section className="section" style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem' }}>
            
            {/* Local Capacity */}
            <div style={{ background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <TrendingUp size={32} style={{ color: 'var(--accent-color)' }} />
                <h2 style={{ margin: 0, color: 'var(--primary-color)' }}>Local Capacity, Not Permanent Dependency</h2>
              </div>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--text-main)' }}>
                Avendris Foundation seeks to design international programs that increasingly develop local capacity. This means building local talent, professional staff, partnerships, operational systems, training capacity, community participation, institutional knowledge, measurable outcomes, and sustainable financing strategies.
              </p>
            </div>

            {/* Equipment and Infrastructure */}
            <div style={{ background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <HardHat size={32} style={{ color: 'var(--accent-color)' }} />
                <h2 style={{ margin: 0, color: 'var(--primary-color)' }}>Equipment and Infrastructure</h2>
              </div>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--text-main)', marginBottom: '1rem' }}>
                Where mission appropriate and legally permitted, Avendris Foundation may acquire equipment and infrastructure to support charitable educational and community-development activities. Such resources must remain subject to appropriate organizational controls, asset tracking, grant restrictions, procurement requirements, insurance requirements, and board oversight.
              </p>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--text-main)' }}>
                Equipment should never be casually transferred for private benefit. Any private-sector access to charitable assets must be structured to advance an appropriate charitable purpose and comply with applicable law, grant conditions, written agreements, fair-value considerations, conflict-of-interest requirements, and independent oversight.
              </p>
            </div>

          </div>
          
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <Link to="/programs" className="btn btn-outline" style={{ padding: '0.8rem 2rem' }}>Explore Our International Pathways</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GlobalLiberia;
