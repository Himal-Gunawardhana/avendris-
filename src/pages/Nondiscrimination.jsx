import { Helmet } from 'react-helmet-async';
import { Shield } from 'lucide-react';

const Nondiscrimination = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Nondiscrimination Policy - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation is committed to providing an inclusive and welcoming environment for all members of our staff, clients, volunteers, subcontractors, vendors, and partners." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>Nondiscrimination Policy</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>Our Commitment to Inclusion</p>
        </div>
      </section>

      <section className="section section-bg-white" style={{ padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ background: 'var(--bg-light)', padding: '1.5rem', borderRadius: '50%', marginBottom: '2rem' }}>
              <Shield size={48} style={{ color: 'var(--accent-color)' }} />
            </div>
            
            <p style={{ fontSize: '1.15rem', lineHeight: '1.8', color: 'var(--text-main)', marginBottom: '1.5rem', textAlign: 'left' }}>
              Avendris Foundation does not and shall not discriminate on the basis of race, color, religion (creed), gender, gender expression, age, national origin (ancestry), disability, marital status, sexual orientation, or military status, in any of its activities or operations. 
            </p>
            
            <p style={{ fontSize: '1.15rem', lineHeight: '1.8', color: 'var(--text-main)', marginBottom: '1.5rem', textAlign: 'left' }}>
              These activities include, but are not limited to, hiring and firing of staff, selection of volunteers and vendors, and provision of services. 
            </p>
            
            <p style={{ fontSize: '1.15rem', lineHeight: '1.8', color: 'var(--primary-color)', fontWeight: '500', textAlign: 'left' }}>
              We are committed to providing an inclusive and welcoming environment for all members of our staff, clients, volunteers, subcontractors, vendors, and clients.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Nondiscrimination;
