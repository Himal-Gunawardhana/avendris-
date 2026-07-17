import { Helmet } from 'react-helmet-async';
import { Download } from 'lucide-react';

const Media = () => {
  return (
    <div className="section section-bg-white" style={{ minHeight: '80vh' }}>
      <Helmet>
        <title>Media Center - Avendris Foundation</title>
        <meta name="description" content="Media assets, brand guidelines, and press kits for Avendris Foundation." />
      </Helmet>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Media Center</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '4rem' }}>
          Official brand assets and press kits for media personnel.
        </p>

        <div style={{ border: '1px solid var(--border-light)', padding: '2rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem' }}>
          <h2>Brand Assets</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Download our official logos and brand guidelines.</p>
          <ul style={{ listStyle: 'none' }}>
            <li style={{ padding: '1rem 0', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Primary Logo (PNG)</span>
              <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}><Download size={14} /></button>
            </li>
            <li style={{ padding: '1rem 0', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Brand Guidelines (PDF)</span>
              <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}><Download size={14} /></button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Media;
