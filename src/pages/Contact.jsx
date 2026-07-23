import { Helmet } from 'react-helmet-async';
import { Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div>
      <Helmet>
        <title>Contact Us - Avendris Foundation</title>
        <meta name="description" content="Contact Avendris Foundation for general, partnership, and program inquiries." />
      </Helmet>
      
      {/* Hero Section */}
      <section className="section" style={{ background: '#05101a', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', background: 'linear-gradient(135deg, var(--secondary-light) 0%, var(--accent-color) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Contact Us
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7' }}>
            For General, Partnership, and Program Inquiries
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section section-bg-light" style={{ padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="grid-2" style={{ gap: '3rem' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ background: 'var(--primary-light)', padding: '0.75rem', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={24} />
                  </div>
                  <h2 style={{ color: 'var(--primary-color)', margin: 0 }}>Email</h2>
                </div>
                <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', marginBottom: '1rem' }}>Our primary point of contact for all inquiries:</p>
                <a href="mailto:admin@avedrisfoundation.com" style={{ color: 'var(--accent-color)', fontSize: '1.2rem', fontWeight: 'bold', textDecoration: 'none' }}>
                  admin@avedrisfoundation.com
                </a>
              </div>

              <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ background: 'var(--primary-light)', padding: '0.75rem', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={24} />
                  </div>
                  <h2 style={{ color: 'var(--primary-color)', margin: 0 }}>Mailing Address</h2>
                </div>
                <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', lineHeight: '1.8', margin: 0 }}>
                  Avendris Foundation<br />
                  202 N Cedar Ave, Suite 1<br />
                  Owatonna, MN 55060<br />
                  United States
                </p>
              </div>
            </div>

            <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Send a Message</h2>
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Name</label>
                  <input type="text" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-light)', fontSize: '1rem' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Email</label>
                  <input type="email" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-light)', fontSize: '1rem' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Inquiry Type</label>
                  <select style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-light)', fontSize: '1rem', background: 'white' }}>
                    <option>General Inquiry</option>
                    <option>Partnership</option>
                    <option>Volunteer</option>
                    <option>Donation</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Message</label>
                  <textarea rows="4" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-light)', fontSize: '1rem', resize: 'vertical' }}></textarea>
                </div>
                
                <div style={{ background: 'var(--background-light)', padding: '1rem', borderRadius: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <strong>Contact Form Notice:</strong> By submitting your information, you agree that Avendris Foundation may contact you regarding your inquiry. We do not sell your information.
                </div>

                <button type="submit" className="btn btn-primary" style={{ padding: '1rem', fontSize: '1.1rem', borderRadius: '8px', border: 'none', cursor: 'pointer' }}>Submit Inquiry</button>
              </form>
            </div>

          </div>
        </div>
      </section>
      
    </div>
  );
};

export default Contact;
