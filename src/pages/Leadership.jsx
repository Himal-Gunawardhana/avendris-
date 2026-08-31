import { Helmet } from 'react-helmet-async';
import { UserCircle } from 'lucide-react';

const Leadership = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Leadership & Board of Directors - Avendris Foundation</title>
        <meta name="description" content="The Board of Directors maintains independent oversight of the Foundation’s strategic direction, financial management, and executive leadership." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>Leadership & Board of Directors</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>Guiding the Mission of Avendris Foundation</p>
        </div>
      </section>

      <section className="section section-bg-white" style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <p style={{ fontSize: '1.15rem', lineHeight: '1.8' }}>
            The Board of Directors maintains independent oversight of the Foundation’s strategic direction, financial management, and executive leadership.
          </p>
        </div>
      </section>

      {/* Placeholder Grid for Board Members */}
      <section className="section" style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ color: 'var(--primary-color)', textAlign: 'center', marginBottom: '3rem' }}>Board of Directors</h2>
          
          <div className="grid-3" style={{ gap: '2rem' }}>
            
            {/* Member Placeholder 1 */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ marginBottom: '1.5rem', color: '#cbd5e1' }}>
                <UserCircle size={100} strokeWidth={1} />
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Board Member</h3>
              <p style={{ margin: 0, color: 'var(--accent-color)', fontWeight: '500', marginBottom: '1rem' }}>Title / Role</p>
              <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Professional biography and background information will be published upon formal appointment.
              </p>
            </div>

            {/* Member Placeholder 2 */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ marginBottom: '1.5rem', color: '#cbd5e1' }}>
                <UserCircle size={100} strokeWidth={1} />
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Board Member</h3>
              <p style={{ margin: 0, color: 'var(--accent-color)', fontWeight: '500', marginBottom: '1rem' }}>Title / Role</p>
              <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Professional biography and background information will be published upon formal appointment.
              </p>
            </div>

            {/* Member Placeholder 3 */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ marginBottom: '1.5rem', color: '#cbd5e1' }}>
                <UserCircle size={100} strokeWidth={1} />
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Board Member</h3>
              <p style={{ margin: 0, color: 'var(--accent-color)', fontWeight: '500', marginBottom: '1rem' }}>Title / Role</p>
              <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Professional biography and background information will be published upon formal appointment.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Placeholder Grid for Executive Leadership */}
      <section className="section section-bg-white" style={{ padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ color: 'var(--primary-color)', textAlign: 'center', marginBottom: '3rem' }}>Executive Leadership</h2>
          
          <div className="grid-3" style={{ gap: '2rem', justifyContent: 'center' }}>
            
            {/* Leadership Placeholder 1 */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', border: '1px solid #eee', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ marginBottom: '1.5rem', color: '#cbd5e1' }}>
                <UserCircle size={100} strokeWidth={1} />
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Executive Leader</h3>
              <p style={{ margin: 0, color: 'var(--accent-color)', fontWeight: '500', marginBottom: '1rem' }}>Executive Director</p>
              <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Professional biography and background information will be published here.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Leadership;
