import { Helmet } from 'react-helmet-async';
import { BookOpen, Hammer, DollarSign, Activity, ArrowRight } from 'lucide-react';

const CERI = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>CERI - Avendris Foundation</title>
        <meta name="description" content="CERI - Community Economic Resilience Initiative is the integrated economic-development framework of Avendris Foundation." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: '#05101a', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>CERI</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>Community Economic Resilience Initiative</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section section-bg-white" style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Building the Infrastructure Between Education and Opportunity</h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
              CERI is Avendris Foundation's integrated economic-development framework. It is based on a simple principle: education creates greater impact when people can convert what they learn into productive economic activity.
            </p>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginTop: '1rem' }}>
              CERI therefore connects education with employers, equipment, technology, entrepreneurship, mentors, industry partners, applied projects, community institutions, and market opportunities.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* LEARN */}
            <div style={{ background: '#f8f9fa', padding: '2.5rem', borderRadius: '12px', borderLeft: '4px solid var(--accent-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <BookOpen size={32} style={{ color: 'var(--accent-color)' }} />
                <h3 style={{ margin: 0, color: 'var(--primary-color)' }}>LEARN</h3>
              </div>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.7' }}>
                CERI supports practical education including workforce training, technical education, entrepreneurship, financial literacy, agriculture, manufacturing education, environmental sustainability, digital literacy, health education, and youth career development.
              </p>
            </div>

            {/* BUILD */}
            <div style={{ background: '#f8f9fa', padding: '2.5rem', borderRadius: '12px', borderLeft: '4px solid var(--accent-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <Hammer size={32} style={{ color: 'var(--accent-color)' }} />
                <h3 style={{ margin: 0, color: 'var(--primary-color)' }}>BUILD</h3>
              </div>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.7' }}>
                Education becomes practical through hands-on experience. CERI may support training laboratories, demonstration farms, mobile training systems, equipment, workshops, classrooms, digital learning environments, simulation systems, partner facilities, and community-based training sites.
              </p>
            </div>

            {/* EARN */}
            <div style={{ background: '#f8f9fa', padding: '2.5rem', borderRadius: '12px', borderLeft: '4px solid var(--accent-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <DollarSign size={32} style={{ color: 'var(--accent-color)' }} />
                <h3 style={{ margin: 0, color: 'var(--primary-color)' }}>EARN</h3>
              </div>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.7' }}>
                CERI seeks to connect participants to real-world economic outcomes, including employment, wage progression, entrepreneurship, business formation, apprenticeships, internships, credentials, improved productivity, and other measurable income pathways.
              </p>
            </div>

            {/* SUSTAIN */}
            <div style={{ background: '#f8f9fa', padding: '2.5rem', borderRadius: '12px', borderLeft: '4px solid var(--accent-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <Activity size={32} style={{ color: 'var(--accent-color)' }} />
                <h3 style={{ margin: 0, color: 'var(--primary-color)' }}>SUSTAIN</h3>
              </div>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.7' }}>
                CERI seeks to build durable capacity by strengthening workers, entrepreneurs, institutions, local partners, employers, communities, and economic systems.
              </p>
            </div>
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '1.25rem', fontWeight: '600', color: 'var(--primary-color)' }}>
              <span>LEARN</span> <ArrowRight size={20} style={{ color: 'var(--accent-color)' }} /> 
              <span>BUILD</span> <ArrowRight size={20} style={{ color: 'var(--accent-color)' }} /> 
              <span>EARN</span> <ArrowRight size={20} style={{ color: 'var(--accent-color)' }} /> 
              <span>SUSTAIN</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CERI;
