import { Helmet } from 'react-helmet-async';

const Terms = () => {
  return (
    <div className="section section-bg-white" style={{ minHeight: '80vh' }}>
      <Helmet>
        <title>Terms of Use - Avendris Foundation</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '2rem' }}>Terms of Use</h1>
        <div style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
          <p style={{ marginBottom: '1.5rem' }}>Last Updated: January 1, 2026</p>
          <p style={{ marginBottom: '1.5rem' }}>
            Welcome to the Avendris Foundation website. These Terms of Use govern your access to and use of our website. By accessing or using the website, you agree to be bound by these Terms and our Privacy Policy.
          </p>
          <h2 style={{ color: 'var(--text-main)', margin: '2rem 0 1rem' }}>Intellectual Property Rights</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            The Website and its entire contents, features, and functionality are owned by Avendris Foundation, its licensors, or other providers of such material and are protected by United States and international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
          </p>
          <h2 style={{ color: 'var(--text-main)', margin: '2rem 0 1rem' }}>Prohibited Uses</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            You may use the Website only for lawful purposes and in accordance with these Terms of Use. You agree not to use the Website in any way that violates any applicable federal, state, local, or international law or regulation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
