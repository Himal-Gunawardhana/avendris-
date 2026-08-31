import { Helmet } from 'react-helmet-async';
import { Users, Globe2, Building } from 'lucide-react';

const Impact = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Impact - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation measures success not just by activities conducted, but by the measurable changes those activities create in individuals, communities, and institutions." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>Measuring What Matters</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>Tracking Sustainable Change and Economic Opportunity</p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section section-bg-white" style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--primary-color)', fontWeight: '500' }}>
            Avendris Foundation should not measure success primarily by how many activities it conducts. The Foundation should increasingly measure what changes because the activities occurred.
          </p>
        </div>
      </section>

      {/* Impact Categories */}
      <section className="section" style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <div className="grid-3" style={{ gap: '2rem' }}>
            
            {/* Participant Outcomes */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                  <Users size={28} style={{ color: 'var(--accent-color)' }} />
                </div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-color)' }}>Participant Outcomes</h2>
              </div>
              <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '1.05rem', color: 'var(--text-main)', lineHeight: '1.8', flex: 1 }}>
                <li>Enrollment</li>
                <li>Completion</li>
                <li>Skills gained</li>
                <li>Credentials</li>
                <li>Employment</li>
                <li>Retention</li>
                <li>Wage progression</li>
                <li>Business formation</li>
                <li>Income improvement</li>
              </ul>
            </div>

            {/* Community Outcomes */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                  <Globe2 size={28} style={{ color: 'var(--accent-color)' }} />
                </div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-color)' }}>Community Outcomes</h2>
              </div>
              <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '1.05rem', color: 'var(--text-main)', lineHeight: '1.8', flex: 1 }}>
                <li>Jobs supported</li>
                <li>Employers engaged</li>
                <li>Businesses supported</li>
                <li>Farmers trained</li>
                <li>Youth served</li>
                <li>Communities reached</li>
                <li>Training infrastructure created</li>
              </ul>
            </div>

            {/* Institutional Outcomes */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                  <Building size={28} style={{ color: 'var(--accent-color)' }} />
                </div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-color)' }}>Institutional Outcomes</h2>
              </div>
              <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '1.05rem', color: 'var(--text-main)', lineHeight: '1.8', flex: 1 }}>
                <li>Funding leveraged</li>
                <li>Cost per participant</li>
                <li>Staff productivity</li>
                <li>Partner retention</li>
                <li>Program sustainability</li>
                <li>Compliance performance</li>
                <li>Data quality</li>
                <li>Audit readiness</li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;
