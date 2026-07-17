import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { programsData } from '../data/programsData';

const Programs = () => {
  return (
    <div className="section section-bg-light" style={{ minHeight: '70vh' }}>
      <Helmet>
        <title>Our Programs - Avendris Foundation</title>
        <meta name="description" content="Explore Avendris Foundation's core programs in workforce development, sustainable agriculture, entrepreneurship, and public health." />
      </Helmet>
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Our Programs</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '700px', marginInline: 'auto' }}>
          Avendris Foundation operates across multiple sectors to deliver holistic, integrated solutions for community economic development.
        </p>
        
        <div className="grid-3">
          {Object.entries(programsData).map(([key, prog]) => (
            <div key={key} style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{prog.title}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flexGrow: 1 }}>{prog.description}</p>
              <Link to={`/programs/${key}`} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', alignSelf: 'flex-start' }}>
                View Program <ArrowRight size={14} style={{ marginLeft: '4px' }} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Programs;
