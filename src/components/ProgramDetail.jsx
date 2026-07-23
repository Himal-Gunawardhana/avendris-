import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const ProgramDetail = ({ title, description, whoWeServe, activities, outcomes, sustainability, governance }) => {
  return (
    <div>
      <Helmet>
        <title>{title} - Avendris Foundation</title>
        <meta name="description" content={description} />
      </Helmet>

      {/* Hero */}
      <section className="section section-bg-dark" style={{ background: '#05101a', textAlign: 'center', padding: '6rem 0' }}>
        <div className="container">
          <h1 style={{ marginBottom: '1.5rem', color: 'white', fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>{title}</h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', color: 'rgba(255,255,255,0.9)', lineHeight: '1.7' }}>
            {description}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section section-bg-white" style={{ padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          
          <div style={{ marginBottom: '4rem' }}>
            <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Who We Serve</h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-main)' }}>{whoWeServe}</p>
          </div>

          <div style={{ marginBottom: '4rem' }}>
            <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Core Activities</h2>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8', fontSize: '1.1rem', color: 'var(--text-main)' }}>
              {activities?.map((act, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{act}</li>)}
            </ul>
          </div>

          <div style={{ marginBottom: '4rem' }}>
            <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Measurable Outcomes</h2>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8', fontSize: '1.1rem', color: 'var(--text-main)' }}>
              {outcomes?.map((out, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{out}</li>)}
            </ul>
          </div>

          <div className="grid-2" style={{ marginBottom: '3rem', gap: '2rem' }}>
            <div style={{ background: 'var(--background-light)', padding: '2.5rem', borderRadius: '16px' }}>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Sustainability Approach</h3>
              <p style={{ lineHeight: '1.7', color: 'var(--text-main)' }}>{sustainability}</p>
            </div>
            <div style={{ background: 'var(--background-light)', padding: '2.5rem', borderRadius: '16px' }}>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Governance and Compliance</h3>
              <p style={{ lineHeight: '1.7', color: 'var(--text-main)' }}>{governance}</p>
            </div>
          </div>

          <div style={{ marginTop: '4rem', padding: '3rem', background: '#05101a', borderRadius: '16px', textAlign: 'center', color: 'white' }}>
            <h2 style={{ color: 'white', marginBottom: '1rem' }}>Get Involved</h2>
            <p style={{ marginBottom: '2rem', fontSize: '1.1rem', color: 'rgba(255,255,255,0.9)' }}>Interested in supporting or partnering with this program?</p>
            <Link to="/contact" className="btn btn-primary" style={{ textDecoration: 'none' }}>Contact Us</Link>
          </div>

        </div>
      </section>
    </div>
  );
};

export default ProgramDetail;
