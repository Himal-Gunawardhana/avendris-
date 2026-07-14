import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Programs = () => {
  const programs = [
    { title: 'Workforce Development', desc: 'Comprehensive training programs in healthcare, manufacturing, and tech.' },
    { title: 'Sustainable Agriculture', desc: 'Advancing food security and circular economy techniques.' },
    { title: 'Public Health Education', desc: 'Community-led health initiatives and clean water education.' },
    { title: 'Liberia Programs', desc: 'Targeted economic development and youth empowerment in West Africa.' },
    { title: 'Entrepreneurship', desc: 'Incubators and funding for small business development.' },
    { title: 'Environmental Sustainability', desc: 'Wastewater innovation and activated carbon research.' },
  ];

  return (
    <div className="section section-bg-light" style={{ minHeight: '70vh' }}>
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Our Programs</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '700px', marginInline: 'auto' }}>
          Karekrest Industries operates across multiple sectors to deliver holistic, integrated solutions for community economic development.
        </p>
        
        <div className="grid-3">
          {programs.map((prog, idx) => (
            <div key={idx} style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{prog.title}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{prog.desc}</p>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>Please <Link to="/contact" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>contact us</Link> for more information.</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Programs;
