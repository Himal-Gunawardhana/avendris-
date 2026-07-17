import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const ProgramDetail = ({ title, description, needStatement, objectives, activities, impact, metrics, partners, funding, reportLink }) => {
  return (
    <div>
      <Helmet>
        <title>{title} - Avendris Foundation</title>
        <meta name="description" content={description} />
      </Helmet>

      {/* Hero */}
      <section className="section section-bg-dark" style={{ textAlign: 'center', padding: '6rem 0' }}>
        <div className="container">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>{title}</h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', color: 'rgba(255,255,255,0.9)' }}>
            {description}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section section-bg-white">
        <div className="container" style={{ maxWidth: '900px' }}>
          
          <div style={{ marginBottom: '3rem' }}>
            <h2>Need Statement</h2>
            <p>{needStatement}</p>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2>Objectives</h2>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              {objectives?.map((obj, i) => <li key={i}>{obj}</li>)}
            </ul>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2>Activities</h2>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              {activities?.map((act, i) => <li key={i}>{act}</li>)}
            </ul>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2>Community Impact</h2>
            <p>{impact}</p>
          </div>

          <div className="grid-2" style={{ marginBottom: '3rem', gap: '2rem' }}>
            <div style={{ background: 'var(--background-light)', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
              <h3>Metrics & Outcomes</h3>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
                {metrics?.map((m, i) => <li key={i}>{m}</li>)}
              </ul>
            </div>
            <div style={{ background: 'var(--background-light)', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
              <h3>Key Partners</h3>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
                {partners?.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          </div>

          <div style={{ marginBottom: '3rem', padding: '2rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)' }}>
            <h2>Funding Priorities</h2>
            <p style={{ marginBottom: '1.5rem' }}>{funding}</p>
            <p><strong>Please <Link to="/contact" style={{ color: 'var(--accent-color)' }}>contact us</Link> for detailed funding opportunities or to request our latest Annual Report.</strong></p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default ProgramDetail;
