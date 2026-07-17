import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const faqs = [
    {
      q: "Is Avendris Foundation a registered 501(c)(3)?",
      a: "Yes, Avendris Foundation is a registered 501(c)(3) charitable nonprofit organization."
    },
    {
      q: "Where do your programs operate?",
      a: "We operate primarily in the United States and Liberia, with expanding initiatives across underserved communities in West Africa."
    },
    {
      q: "How are donations utilized?",
      a: "Donations directly fund our on-the-ground programs, including workforce training bootcamps, agricultural pilot projects, and clean water infrastructure."
    }
  ];

  return (
    <div className="section section-bg-light" style={{ minHeight: '80vh' }}>
      <Helmet>
        <title>Frequently Asked Questions - Avendris Foundation</title>
        <meta name="description" content="Answers to common questions about Avendris Foundation." />
      </Helmet>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>Frequently Asked Questions</h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
              <h3 style={{ marginBottom: '1rem', color: 'var(--primary-color)' }}>{faq.q}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{faq.a}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <p>Have more questions? Please <Link to="/contact" style={{ color: 'var(--accent-color)', fontWeight: '600' }}>contact us</Link>.</p>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
