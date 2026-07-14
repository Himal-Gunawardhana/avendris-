import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Donate = () => {
  return (
    <div className="section section-bg-white" style={{ minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1>Invest in the Future</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>
            Your donation directly supports scalable, long-term solutions in education, workforce development, and environmental sustainability.
          </p>
        </div>

        <div className="grid-2">
          <div style={{ padding: '2rem', background: 'var(--background-light)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
            <h2 style={{ marginBottom: '1rem' }}>Support Our Mission</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              We are deeply grateful for your interest in partnering with us to build sustainable futures.
            </p>
            <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>
              Please <Link to="/contact" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>contact us</Link> for more information regarding corporate partnerships and donations.
            </p>
          </div>

          <div style={{ padding: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Other Ways to Give</h2>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-light)' }}>
                <strong>Monthly Giving</strong>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Join our sustaining supporters network.</p>
              </li>
              <li style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-light)' }}>
                <strong>Corporate Matching</strong>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Double your impact with an employer match.</p>
              </li>
              <li style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-light)' }}>
                <strong>Planned Giving & Endowments</strong>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Leave a legacy of sustainable change.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;
