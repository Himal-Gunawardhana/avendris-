import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const Impact = () => {
  return (
    <div>
      <Helmet>
        <title>Impact and Measurement - Avendris Foundation</title>
        <meta name="description" content="We track what participants learn, what they do next, and whether programs create lasting public benefit." />
      </Helmet>
      
      {/* Hero Section */}
      <section className="section" style={{ background: '#05101a', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', background: 'linear-gradient(135deg, var(--secondary-light) 0%, var(--accent-color) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Measured by Outcomes, Not Activity Alone
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7', marginBottom: '2rem' }}>
            We track what participants learn, what they do next, and whether programs create lasting public benefit.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#framework" className="btn btn-primary" style={{ textDecoration: 'none' }}>View Our Framework</a>
            <Link to="/contact" className="btn btn-outline" style={{ textDecoration: 'none', color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>Request an Impact Brief</Link>
          </div>
        </div>
      </section>

      {/* Impact Framework */}
      <section id="framework" className="section section-bg-light" style={{ padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ color: 'var(--primary-color)' }}>Impact Framework</h2>
          </div>
          
          <div style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-light)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', background: 'var(--primary-color)', color: 'white', padding: '1rem 2rem', fontWeight: 'bold' }}>
              <div>Level</div>
              <div>What We Measure</div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', padding: '1.5rem 2rem', borderBottom: '1px solid var(--border-light)' }}>
              <div style={{ fontWeight: '600', color: 'var(--secondary-color)' }}>Inputs</div>
              <div style={{ color: 'var(--text-main)', lineHeight: '1.6' }}>Funding, staff, volunteers, equipment, curriculum, facilities, partnerships, and community knowledge.</div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', padding: '1.5rem 2rem', borderBottom: '1px solid var(--border-light)', background: 'var(--background-light)' }}>
              <div style={{ fontWeight: '600', color: 'var(--secondary-color)' }}>Activities</div>
              <div style={{ color: 'var(--text-main)', lineHeight: '1.6' }}>Training, coaching, demonstrations, workshops, mentoring, referrals, and community projects.</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', padding: '1.5rem 2rem', borderBottom: '1px solid var(--border-light)' }}>
              <div style={{ fontWeight: '600', color: 'var(--secondary-color)' }}>Outputs</div>
              <div style={{ color: 'var(--text-main)', lineHeight: '1.6' }}>Participants served, courses completed, certificates issued, events delivered, partnerships formed, and projects completed.</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', padding: '1.5rem 2rem', borderBottom: '1px solid var(--border-light)', background: 'var(--background-light)' }}>
              <div style={{ fontWeight: '600', color: 'var(--secondary-color)' }}>Outcomes</div>
              <div style={{ color: 'var(--text-main)', lineHeight: '1.6' }}>Employment, education advancement, improved business practices, increased production, safer health practices, improved environmental behavior, and stronger community capacity.</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', padding: '1.5rem 2rem' }}>
              <div style={{ fontWeight: '600', color: 'var(--secondary-color)' }}>Long-Term Impact</div>
              <div style={{ color: 'var(--text-main)', lineHeight: '1.6' }}>Improved economic opportunity, stronger local institutions, healthier communities, increased resilience, and sustainable public benefit.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Data & Reporting Standards */}
      <section className="section section-bg-white" style={{ padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ color: 'var(--primary-color)' }}>Data and Reporting Standards</h2>
          </div>
          
          <div style={{ background: 'var(--background-light)', padding: '3rem', borderRadius: '16px' }}>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: '2', color: 'var(--text-main)', fontSize: '1.1rem' }}>
              <li>Use baseline and completion data where practical.</li>
              <li>Define indicators before program launch.</li>
              <li>Track demographic information only when lawful and necessary.</li>
              <li>Protect participant privacy and obtain appropriate consent.</li>
              <li>Separate verified outcomes from estimates or testimonials.</li>
              <li>Report challenges and lessons, not only favorable results.</li>
              <li>Maintain documentation sufficient for funders, auditors, and the Board.</li>
            </ul>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default Impact;
