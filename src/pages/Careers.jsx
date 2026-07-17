import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const Careers = () => {
  return (
    <div className="section section-bg-white" style={{ minHeight: '80vh' }}>
      <Helmet>
        <title>Careers - Avendris Foundation</title>
        <meta name="description" content="Explore career opportunities at Avendris Foundation." />
      </Helmet>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Careers</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem' }}>
          Join a team dedicated to global economic development and environmental stewardship.
        </p>

        <div style={{ background: 'var(--background-light)', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>No Open Positions</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            We currently do not have any open roles, but we are always looking for passionate individuals. 
          </p>
          <p>
            Please feel free to <Link to="/contact" style={{ color: 'var(--accent-color)' }}>contact us</Link> and submit your resume for future consideration.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Careers;
