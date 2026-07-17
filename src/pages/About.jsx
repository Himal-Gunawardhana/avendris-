import { Helmet } from 'react-helmet-async';

const About = () => {
  return (
    <div className="section section-bg-white" style={{ minHeight: '70vh' }}>
      <Helmet>
        <title>About Us - Avendris Foundation</title>
        <meta name="description" content="Learn about Avendris Foundation's mission, vision, core values, strategic priorities, and commitment to transparency and governance." />
      </Helmet>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>About Avendris Foundation</h1>
        
        <div style={{ marginBottom: '3rem' }}>
          <h2>Why Avendris Exists</h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>
            To catalyze sustainable economic growth, foster public health, and empower underserved communities globally through innovative education, research, and targeted workforce development.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2>Strategic Priorities</h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
            <li><strong>Economic Mobility:</strong> Closing the skills gap in high-demand industries like manufacturing and healthcare.</li>
            <li><strong>Environmental Stewardship:</strong> Promoting circular economy innovation and sustainable agriculture practices.</li>
            <li><strong>Community Health:</strong> Improving outcomes through clean water education and healthcare training.</li>
            <li><strong>Global Partnerships:</strong> Fostering collaboration between universities, governments, and private industry.</li>
          </ul>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2>Governance Overview</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Avendris Foundation operates under the highest standards of accountability and ethical conduct. Our policies and procedures are designed to ensure strict compliance with IRS 501(c)(3) regulations and alignment with our charitable purpose.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2>Board of Directors</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Our Board brings together distinguished leaders from academia, industry, public health, and international development to provide strategic oversight and fiduciary responsibility.
          </p>
        </div>

        <div style={{ marginBottom: '3rem', padding: '2rem', background: 'var(--background-light)', borderRadius: 'var(--radius-md)' }}>
          <h2>Transparency Commitment</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            We believe trust is earned through transparency. We publish our annual reports, audited financials, and impact metrics to ensure our donors, partners, and the communities we serve have complete visibility into our operations.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
