import { Helmet } from 'react-helmet-async';
import { Scale, FileText, CheckCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Governance = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Governance & Compliance - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation is governed by an independent Board of Directors and is committed to compliance with IRS regulations and applicable laws." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>Governance & Compliance</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>Commitment to Integrity and Oversight</p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section section-bg-white" style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            Avendris Foundation is governed by an independent Board of Directors responsible for strategic direction, financial oversight, and ensuring that all activities advance the organization's charitable purpose. 
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginTop: '1.5rem' }}>
            The Foundation is committed to compliance with IRS regulations, state charitable solicitation laws, and applicable international laws.
          </p>
        </div>
      </section>

      {/* Key Policies Grid */}
      <section className="section" style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ color: 'var(--primary-color)', textAlign: 'center', marginBottom: '3rem' }}>Key Organizational Policies</h2>
          <div className="grid-2" style={{ gap: '2rem' }}>
            
            {/* Conflict of Interest */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <Scale size={28} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Conflict of Interest Policy</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Ensures that decisions made by the Board and officers are in the best interest of the Foundation and protect it from transactions that may benefit private interests.</p>
              </div>
            </div>

            {/* Whistleblower */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <ShieldCheck size={28} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Whistleblower Policy</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Provides a confidential mechanism for employees, volunteers, and partners to report suspected illegal activities, fraud, or violations of Foundation policies without fear of retaliation.</p>
              </div>
            </div>

            {/* Document Retention */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <FileText size={28} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Document Retention Policy</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Establishes guidelines for the systematic retention and destruction of documents to comply with legal requirements and ensure historical record-keeping.</p>
              </div>
            </div>

            {/* Gift Acceptance */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                <CheckCircle size={28} style={{ color: 'var(--accent-color)' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Gift Acceptance Policy</h3>
                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>Governs the types of donations the Foundation can accept, ensuring that all gifts align with our charitable mission and do not impose undue administrative or financial burdens.</p>
              </div>
            </div>

          </div>
          
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>
              For information regarding our inclusive practices, please view our <Link to="/nondiscrimination" style={{ color: 'var(--accent-color)' }}>Nondiscrimination Policy</Link>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Governance;
