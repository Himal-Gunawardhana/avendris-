import { Helmet } from 'react-helmet-async';
import { ShieldCheck, Target, Eye, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>About Us - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation advances economic self-sufficiency and community resilience through practical education and workforce development." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>About Avendris Foundation</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>One Goal. One Backbone. One Economic-Resilience Platform.</p>
        </div>
      </section>

      {/* Intro */}
      <section className="section section-bg-white" style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            Avendris Foundation is a U.S.-based 501(c)(3) public charity focused on building pathways to economic self-sufficiency and resilient communities. Our work connects practical education, workforce development, entrepreneurship, sustainable agriculture, technical education, environmental sustainability, public-health awareness, and community development under one integrated framework: CERI - the Community Economic Resilience Initiative.
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginTop: '1rem' }}>
            Avendris Foundation works in the United States and seeks to build responsible international-development partnerships, including initiatives in Liberia and underserved African communities.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section" style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem' }}>
            <div style={{ background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-light)', width: '80px', height: '80px', borderRadius: '50%', marginBottom: '1.5rem' }}>
                <Target size={40} style={{ color: 'var(--accent-color)' }} />
              </div>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>MISSION</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.7', color: 'var(--text-main)', fontStyle: 'italic' }}>
                "Avendris Foundation advances economic self-sufficiency and community resilience by connecting practical education, workforce development, entrepreneurship, technology, and sustainable community development to real economic opportunity."
              </p>
            </div>
            
            <div style={{ background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-light)', width: '80px', height: '80px', borderRadius: '50%', marginBottom: '1.5rem' }}>
                <Eye size={40} style={{ color: 'var(--accent-color)' }} />
              </div>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>VISION</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.7', color: 'var(--text-main)', fontStyle: 'italic' }}>
                "We envision communities where individuals have the knowledge, skills, resources, partnerships, and opportunities necessary to build sustainable livelihoods, strengthen families, create enterprises, and contribute to resilient local economies."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Operate */}
      <section className="section section-bg-white" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>How We Operate</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1rem' }}>
                Avendris Foundation believes mission effectiveness requires capable institutions. We therefore seek to build the organizational capacity necessary to deliver high-quality programs, including professional staff, strong management, modern technology, safe facilities, appropriate equipment, financial controls, data systems, program evaluation, grant management, qualified instructors, technical expertise, partnerships, and strong governance.
              </p>
              <p style={{ fontSize: '1.2rem', lineHeight: '1.8', fontWeight: '500', color: 'var(--accent-color)', borderLeft: '4px solid var(--accent-color)', paddingLeft: '1rem' }}>
                Being a nonprofit does not mean accepting weak execution. It means applying strong execution to a public-benefit mission.
              </p>
            </div>
            <div style={{ background: 'var(--bg-light)', padding: '2rem', borderRadius: '12px' }}>
               <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <ShieldCheck style={{ color: 'var(--accent-color)' }} /> 
                 Institutional Strength
               </h3>
               <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '1.05rem', lineHeight: '2' }}>
                 <li style={{ borderBottom: '1px solid #ddd', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}><Link to="/governance" style={{ color: 'var(--accent-color)', textDecoration: 'none' }}>Governance & Compliance &rarr;</Link></li>
                 <li style={{ borderBottom: '1px solid #ddd', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}><Link to="/financial-transparency" style={{ color: 'var(--accent-color)', textDecoration: 'none' }}>Financial Transparency &rarr;</Link></li>
                 <li style={{ borderBottom: '1px solid #ddd', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}><Link to="/careers" style={{ color: 'var(--accent-color)', textDecoration: 'none' }}>Careers & Staffing &rarr;</Link></li>
               </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Funder Positioning */}
      <section className="section" style={{ padding: '5rem 0', background: '#05101a', color: 'white' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Partnering with Funders through CERI</h2>
          <p style={{ textAlign: 'center', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto 3rem auto', color: 'rgba(255,255,255,0.8)' }}>
            CERI allows Avendris Foundation to maintain one institutional identity while competing for different funding streams, aligning our core backbone with specific funder priorities.
          </p>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', color: 'var(--text-main)', borderRadius: '12px', overflow: 'hidden' }}>
              <thead>
                <tr style={{ background: 'var(--primary-light)', color: 'white' }}>
                  <th style={{ padding: '1rem', textAlign: 'left', width: '35%' }}>Funding Audience</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>How CERI Fits</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '1rem', fontWeight: '500' }}>Workforce Funders</td>
                  <td style={{ padding: '1rem' }}>Core workforce development and economic mobility.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '1rem', fontWeight: '500' }}>USDA / Rural Funders</td>
                  <td style={{ padding: '1rem' }}>Workforce, entrepreneurship, agriculture, and rural economic resilience.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '1rem', fontWeight: '500' }}>Economic Development Funders</td>
                  <td style={{ padding: '1rem' }}>Local capacity, workforce, enterprise development, and community economic resilience.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '1rem', fontWeight: '500' }}>Youth Funders</td>
                  <td style={{ padding: '1rem' }}>Career exploration, skills, entrepreneurship, STEM, mentoring, and workforce preparation.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '1rem', fontWeight: '500' }}>Environmental Funders</td>
                  <td style={{ padding: '1rem' }}>Green workforce, circular-economy education, sustainability, and resource stewardship.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '1rem', fontWeight: '500' }}>International Development Funders</td>
                  <td style={{ padding: '1rem' }}>Local capacity, livelihoods, workforce, enterprise, agriculture, and institutional strengthening.</td>
                </tr>
                <tr>
                  <td style={{ padding: '1rem', fontWeight: '500' }}>Corporate Philanthropy</td>
                  <td style={{ padding: '1rem' }}>Workforce pipelines, employee engagement, community investment, equipment, and skills partnerships.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
