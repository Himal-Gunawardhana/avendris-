import { Helmet } from 'react-helmet-async';
import { Download, FileText, Video } from 'lucide-react';

const Resources = () => {
  return (
    <div className="section section-bg-white" style={{ minHeight: '80vh' }}>
      <Helmet>
        <title>Resource Center - Avendris Foundation</title>
        <meta name="description" content="Download annual reports, program brochures, and training manuals from Avendris Foundation." />
      </Helmet>
      <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Resource Center</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '4rem' }}>
          Access our library of reports, guidelines, and educational materials.
        </p>
        
        <div className="grid-2" style={{ gap: '2rem' }}>
          <div style={{ border: '1px solid var(--border-light)', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={24} color="var(--primary-light)" /> Annual Reports
            </h2>
            <ul style={{ listStyle: 'none' }}>
              <li style={{ padding: '1rem 0', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between' }}>
                <span>2025 Impact Report (PDF)</span>
                <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}><Download size={14} /></button>
              </li>
              <li style={{ padding: '1rem 0', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between' }}>
                <span>2024 Impact Report (PDF)</span>
                <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}><Download size={14} /></button>
              </li>
            </ul>
          </div>

          <div style={{ border: '1px solid var(--border-light)', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Video size={24} color="var(--primary-light)" /> Training Materials
            </h2>
            <ul style={{ listStyle: 'none' }}>
              <li style={{ padding: '1rem 0', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between' }}>
                <span>Workforce Basics Guide (PDF)</span>
                <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}><Download size={14} /></button>
              </li>
              <li style={{ padding: '1rem 0', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between' }}>
                <span>Agri-Tech Webinar Recording</span>
                <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>Watch</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
