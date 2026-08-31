import { Helmet } from 'react-helmet-async';
import { FileText, Download, Calendar } from 'lucide-react';

const FinancialTransparency = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Financial Transparency - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation is committed to financial transparency and accountability." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>Financial Transparency</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>Accountability to Our Partners and Communities</p>
        </div>
      </section>

      <section className="section" style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          
          <div style={{ background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', marginBottom: '3rem' }}>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-main)', marginBottom: '1.5rem' }}>
              Avendris Foundation is committed to transparency and strict financial accountability. Because our 501(c)(3) public charity exemption is recently effective, our initial financial filings and audits will be posted as soon as they are completed and filed with appropriate regulatory authorities.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--primary-color)', fontWeight: '500', background: 'var(--bg-light)', padding: '1rem 1.5rem', borderRadius: '8px' }}>
              <Calendar size={20} />
              <span>Avendris Foundation operates on a calendar fiscal year.</span>
            </div>
          </div>

          <div className="grid-2" style={{ gap: '2rem' }}>
            
            {/* Form 990 */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', border: '1px solid #eee', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
                <FileText size={24} style={{ color: 'var(--accent-color)' }} />
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>IRS Form 990</h3>
              <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', marginBottom: '1.5rem', flex: 1 }}>
                Our annual information returns filed with the Internal Revenue Service will be posted here.
              </p>
              <div style={{ padding: '0.5rem 1rem', background: '#f1f5f9', borderRadius: '20px', color: '#64748b', fontSize: '0.85rem', fontWeight: '500' }}>
                Pending Initial Filing
              </div>
            </div>

            {/* Audited Financials */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', border: '1px solid #eee', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
                <FileText size={24} style={{ color: 'var(--accent-color)' }} />
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Audited Financials</h3>
              <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', marginBottom: '1.5rem', flex: 1 }}>
                Independent audit reports will be published following the conclusion of our first full fiscal year.
              </p>
              <div style={{ padding: '0.5rem 1rem', background: '#f1f5f9', borderRadius: '20px', color: '#64748b', fontSize: '0.85rem', fontWeight: '500' }}>
                Pending First Audit
              </div>
            </div>

            {/* Annual Reports */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', border: '1px solid #eee', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gridColumn: '1 / -1' }}>
              <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
                <Download size={24} style={{ color: 'var(--accent-color)' }} />
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Annual Reports</h3>
              <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', marginBottom: '1.5rem', maxWidth: '500px' }}>
                Comprehensive summaries of our programmatic impact and financial health will be available here annually.
              </p>
              <div style={{ padding: '0.5rem 1rem', background: '#f1f5f9', borderRadius: '20px', color: '#64748b', fontSize: '0.85rem', fontWeight: '500' }}>
                Pending First Year
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
};

export default FinancialTransparency;
