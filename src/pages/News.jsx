import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const News = () => {
  const articles = [
    { title: 'Avendris Foundation Launches New Workforce Initiative', date: 'October 12, 2026', category: 'Programs' },
    { title: 'Partnership with State University Expanded for Ag Research', date: 'September 28, 2026', category: 'Partnerships' },
    { title: 'Annual Gala Raises Record Funds for Clean Water Projects', date: 'August 15, 2026', category: 'Events' },
    { title: 'CEO Appointed to National Advisory Board on Circular Economy', date: 'July 22, 2026', category: 'Leadership' }
  ];

  return (
    <div className="section section-bg-light" style={{ minHeight: '80vh' }}>
      <Helmet>
        <title>News & Updates - Avendris Foundation</title>
        <meta name="description" content="Stay up to date with the latest news, press releases, and updates from Avendris Foundation." />
      </Helmet>
      <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>News & Updates</h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {articles.map((article, idx) => (
            <div key={idx} style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--secondary-color)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {article.category}
              </span>
              <h3 style={{ margin: '0.5rem 0' }}>{article.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>{article.date}</p>
              <Link to="/contact" style={{ color: 'var(--primary-light)', fontWeight: '500' }}>Read Full Article &rarr;</Link>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>For media inquiries, please visit our <Link to="/media" style={{ textDecoration: 'underline' }}>Media Center</Link>.</p>
        </div>
      </div>
    </div>
  );
};

export default News;
