const About = () => {
  return (
    <div className="section section-bg-white" style={{ minHeight: '70vh' }}>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>About Karekrest Industries</h1>
        
        <div style={{ marginBottom: '3rem' }}>
          <h2>Our Mission</h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>
            To catalyze sustainable economic growth, foster public health, and empower underserved communities globally through innovative education, research, and targeted workforce development.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2>Our Vision</h2>
          <p>
            A world where every community has the infrastructure, education, and resources to build resilient, thriving economies.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2>Core Values</h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
            <li style={{ marginBottom: '0.5rem' }}><strong>Sustainability:</strong> Ensuring long-term environmental and economic viability.</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>Empowerment:</strong> Equipping individuals with tools to uplift their communities.</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>Innovation:</strong> Driving research and technology to solve complex global challenges.</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>Integrity:</strong> Upholding the highest standards of governance and transparency.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
