import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const Partnerships = () => {
  return (
    <div className="section section-bg-dark" style={{ minHeight: '80vh', color: 'white' }}>
      <Helmet>
        <title>Partnership Portal - Avendris Foundation</title>
        <meta name="description" content="Partner with Avendris Foundation to drive sustainable change." />
      </Helmet>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h1 style={{ color: 'white', marginBottom: '2rem' }}>Partner With Us</h1>
        <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.9)', marginBottom: '3rem' }}>
          Solving complex global challenges requires collaboration. We partner with leading universities, government agencies, and corporate foundations to scale our impact.
        </p>

        <div className="grid-2" style={{ gap: '2rem', textAlign: 'left', marginBottom: '3rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
            <h3 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>Academic Institutions</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>Collaborate on research, deploy pilot technologies, and provide service-learning opportunities for students.</p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
            <h3 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>Corporate Sponsors</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>Align your ESG goals with our scalable workforce and sustainability initiatives.</p>
          </div>
        </div>

        <Link to="/contact" className="btn btn-accent">
          Inquire About Partnerships
        </Link>
      </div>
    </div>
  );
};

export default Partnerships;
