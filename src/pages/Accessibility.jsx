import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const Accessibility = () => {
  return (
    <div className="section section-bg-white" style={{ minHeight: '80vh' }}>
      <Helmet>
        <title>Accessibility Statement - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation's commitment to digital accessibility and WCAG compliance." />
      </Helmet>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '2rem' }}>Accessibility Statement</h1>
        <div style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
          <p style={{ marginBottom: '1.5rem' }}>
            Avendris Foundation is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone, and applying the relevant accessibility standards.
          </p>
          <h2 style={{ color: 'var(--text-main)', margin: '2rem 0 1rem' }}>Conformance Status</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            The Web Content Accessibility Guidelines (WCAG) defines requirements for designers and developers to improve accessibility for people with disabilities. It defines three levels of conformance: Level A, Level AA, and Level AAA. Our website aims to conform to WCAG 2.1 level AA.
          </p>
          <h2 style={{ color: 'var(--text-main)', margin: '2rem 0 1rem' }}>Feedback</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            We welcome your feedback on the accessibility of our website. If you encounter accessibility barriers, please <Link to="/contact" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>contact us</Link>. We try to respond to feedback within 5 business days.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Accessibility;
