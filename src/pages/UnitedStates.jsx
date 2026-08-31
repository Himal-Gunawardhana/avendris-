import { Helmet } from 'react-helmet-async';
import { Briefcase, Globe, Users, Tractor, Settings, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const UnitedStates = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>United States - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation's U.S. initiatives are designed to improve economic mobility through practical skills, career development, entrepreneurship, and community partnerships." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>CERI United States</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>Economic Mobility and Workforce Pathways</p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section section-bg-white" style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            Avendris Foundation's U.S. initiatives are designed to improve economic mobility through practical skills, career development, entrepreneurship, and community partnerships. Programs may prioritize populations and communities experiencing barriers to economic opportunity.
          </p>
        </div>
      </section>

      {/* Priorities Grid */}
      <section className="section" style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ color: 'var(--primary-color)', textAlign: 'center', marginBottom: '3rem' }}>U.S. Priorities</h2>
          <div className="grid-2" style={{ gap: '2rem' }}>
            
            {/* Workforce Development */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <Briefcase size={24} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Workforce Development</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Training connected to employers, occupations, and career pathways.</p>
              </div>
            </div>

            {/* Immigrant & Refugee */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <Globe size={24} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Immigrant & Refugee Economic Mobility</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Education and workforce support that helps participants navigate employment and entrepreneurship opportunities.</p>
              </div>
            </div>

            {/* Youth Workforce */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <Users size={24} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Youth Workforce Development</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Preparing young people for careers, entrepreneurship, technical fields, and economic independence.</p>
              </div>
            </div>

            {/* Rural Economic Development */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <Tractor size={24} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Rural Economic Development</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Supporting workforce, entrepreneurship, agriculture, and community-capacity initiatives in rural communities.</p>
              </div>
            </div>

            {/* Manufacturing & Technical */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <Settings size={24} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Manufacturing & Technical Skills</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Building awareness of and preparation for modern production and technical careers.</p>
              </div>
            </div>

            {/* Entrepreneurship */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <TrendingUp size={24} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Entrepreneurship</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Helping qualified participants develop practical knowledge needed to evaluate and build viable enterprises.</p>
              </div>
            </div>

          </div>
          
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <Link to="/programs" className="btn btn-outline" style={{ padding: '0.8rem 2rem' }}>View All Program Pathways</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UnitedStates;
