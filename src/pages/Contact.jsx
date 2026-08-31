import { Helmet } from 'react-helmet-async';
import { Mail, MapPin, Building, Info } from 'lucide-react';

const Contact = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Contact Us - Avendris Foundation</title>
        <meta name="description" content="Contact Avendris Foundation for general inquiries, partnership opportunities, or media requests." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>Contact Us</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>Get in touch with Avendris Foundation</p>
        </div>
      </section>

      <section className="section" style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '4rem' }}>
            
            {/* Contact Information */}
            <div>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Get In Touch</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-main)', marginBottom: '2.5rem' }}>
                We welcome inquiries regarding partnerships, charitable programs, media requests, or general information about Avendris Foundation's initiatives.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                    <Building size={24} style={{ color: 'var(--accent-color)' }} />
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)', fontSize: '1.1rem' }}>Official Mailing Address</h3>
                    <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>
                      Avendris Foundation<br />
                      202 N Cedar Ave Ste Num 1<br />
                      Owatonna, MN 55060
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                    <Mail size={24} style={{ color: 'var(--accent-color)' }} />
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)', fontSize: '1.1rem' }}>General Inquiries</h3>
                    <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>
                      info@avendrisfoundation.org
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                    <Info size={24} style={{ color: 'var(--accent-color)' }} />
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)', fontSize: '1.1rem' }}>Media & Press</h3>
                    <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.6' }}>
                      media@avendrisfoundation.org
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div style={{ background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '2rem' }}>Send a Message</h3>
              <form>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Name</label>
                  <input type="text" id="name" style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '1rem' }} placeholder="Your name" />
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Email Address</label>
                  <input type="email" id="email" style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '1rem' }} placeholder="your@email.com" />
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="subject" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Subject</label>
                  <select id="subject" style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '1rem', background: 'white' }}>
                    <option>General Inquiry</option>
                    <option>Partnership Opportunities</option>
                    <option>Donation Question</option>
                    <option>Media Request</option>
                    <option>Program Information</option>
                  </select>
                </div>
                
                <div style={{ marginBottom: '2rem' }}>
                  <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Message</label>
                  <textarea id="message" rows="5" style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '1rem', resize: 'vertical' }} placeholder="How can we help you?"></textarea>
                </div>
                
                <button type="button" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>
                  Submit Message
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
