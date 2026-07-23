import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const Donate = () => {
  return (
    <div>
      <Helmet>
        <title>Donate - Avendris Foundation</title>
        <meta name="description" content="Invest in practical opportunity. Your support can help expand access to education, training, and sustainable development." />
      </Helmet>
      
      {/* Hero Section */}
      <section className="section" style={{ background: '#05101a', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', background: 'linear-gradient(135deg, var(--secondary-light) 0%, var(--accent-color) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Invest in Practical Opportunity
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7', marginBottom: '2rem' }}>
            Your support can help expand access to education, training, community partnerships, and sustainable development.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#donate" className="btn btn-primary" style={{ textDecoration: 'none' }}>Make a Donation</a>
            <Link to="/contact" className="btn btn-outline" style={{ textDecoration: 'none', color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>Discuss Major Support</Link>
          </div>
        </div>
      </section>

      {/* Content */}
      <section id="donate" className="section section-bg-light" style={{ padding: '5rem 0' }}>
        <div className="container">
          
          <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', marginInline: 'auto' }}>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
              Donations may support workforce education, youth programming, agriculture and food security, entrepreneurship, public health education, clean water awareness, environmental sustainability, program equipment, technology, participant scholarships, and organizational capacity.
            </p>
          </div>

          <div className="grid-2" style={{ gap: '3rem', marginBottom: '4rem' }}>
            <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Donation Use and Accountability</h2>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8', color: 'var(--text-main)', fontSize: '1.1rem' }}>
                <li>Donations are used for Board-approved charitable and educational purposes.</li>
                <li>Restricted gifts are tracked and used only for the accepted restriction.</li>
                <li>Avendris Foundation may decline gifts that create legal, ethical, financial, or reputational risk.</li>
                <li>Donors do not receive ownership, control, or private economic benefit from charitable gifts.</li>
                <li>The organization will provide acknowledgments consistent with applicable law.</li>
              </ul>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ background: 'var(--background-light)', padding: '2.5rem', borderRadius: '16px' }}>
                <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Tax Status Disclosure</h2>
                <p style={{ lineHeight: '1.8', color: 'var(--text-main)', fontSize: '1.1rem', margin: 0 }}>
                  Avendris Foundation is a Minnesota nonprofit corporation organized for charitable and educational purposes. Federal tax-exempt recognition is pending. Donors should consult their tax advisor regarding deductibility.
                </p>
              </div>
              <div style={{ background: 'var(--primary-light)', padding: '2.5rem', borderRadius: '16px', color: 'white', textAlign: 'center' }}>
                <h3 style={{ color: 'white', marginBottom: '1rem' }}>Questions?</h3>
                <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '0.5rem' }}>Donation inquiries:</p>
                <a href="mailto:admin@avedrisfoundation.com" style={{ color: 'var(--accent-color)', fontWeight: '600', fontSize: '1.1rem' }}>admin@avedrisfoundation.com</a>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', background: 'white', padding: '4rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-md)' }}>
            <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Secure Online Giving</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Our secure donation portal is currently being established.</p>
            <Link to="/contact" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}>Contact Us to Pledge Support</Link>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Donate;
