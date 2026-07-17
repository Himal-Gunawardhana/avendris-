import { Helmet } from 'react-helmet-async';

const Privacy = () => {
  return (
    <div className="section section-bg-white" style={{ minHeight: '80vh' }}>
      <Helmet>
        <title>Privacy Policy - Avendris Foundation</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '2rem' }}>Privacy Policy</h1>
        <div style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
          <p style={{ marginBottom: '1.5rem' }}>Last Updated: January 1, 2026</p>
          <p style={{ marginBottom: '1.5rem' }}>
            Avendris Foundation ("we", "us", or "our") respects your privacy and is committed to protecting it through our compliance with this policy. This policy describes the types of information we may collect from you or that you may provide when you visit our website and our practices for collecting, using, maintaining, protecting, and disclosing that information.
          </p>
          <h2 style={{ color: 'var(--text-main)', margin: '2rem 0 1rem' }}>Information We Collect</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            We collect several types of information from and about users of our Website, including information by which you may be personally identified, such as name, postal address, e-mail address, or telephone number ("personal information").
          </p>
          <h2 style={{ color: 'var(--text-main)', margin: '2rem 0 1rem' }}>How We Use Your Information</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            We use information that we collect about you or that you provide to us, including any personal information, to present our Website and its contents to you, to provide you with information, products, or services that you request from us, and to fulfill any other purpose for which you provide it.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
