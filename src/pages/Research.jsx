import { Link } from 'react-router-dom';

const Research = () => {
  return (
    <div className="section section-bg-white" style={{ minHeight: '70vh' }}>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ marginBottom: '1rem' }}>Research & Innovation</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '3rem' }}>
            Driving technological advancements in resource recovery, circular economy, and sustainable agriculture through robust university and industry partnerships.
          </p>
        </div>

        <div style={{ background: 'var(--primary-color)', color: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
          <h2 style={{ color: 'white' }}>National Center for Resource Recovery and Circular Economy Innovation (NCRRCEI)</h2>
          <p style={{ maxWidth: '700px', margin: '0 auto 2rem', color: 'rgba(255,255,255,0.9)' }}>
            Our flagship research center dedicated to scalable pilot projects, technology demonstrations, and commercialization pathways for wastewater innovation and nutrient recovery.
          </p>
          <p style={{ marginTop: '1.5rem', fontSize: '1.1rem' }}>Please <Link to="/contact" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>contact us</Link> for more information.</p>
        </div>
      </div>
    </div>
  );
};

export default Research;
