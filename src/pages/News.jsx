import { Helmet } from 'react-helmet-async';
import { Calendar, ArrowRight } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    title: "Launch of Avendris Foundation",
    date: "July 1, 2026",
    excerpt: "We are proud to officially launch Avendris Foundation, dedicated to expanding economic opportunity through practical education, workforce training, and sustainable agriculture.",
    category: "Announcement"
  },
  {
    id: 2,
    title: "Introduction of the Workforce Pathway Model",
    date: "July 15, 2026",
    excerpt: "Avendris Foundation introduces its integrated workforce pathway model designed to close the skills gap and provide wrap-around support for underserved populations.",
    category: "Programs"
  },
  {
    id: 3,
    title: "Upcoming Community Agriculture Pilot",
    date: "August 5, 2026",
    excerpt: "Preparations are underway for our first community agriculture pilot program, focusing on climate-smart farming and sustainable food security initiatives.",
    category: "Initiatives"
  }
];

const News = () => {
  return (
    <div>
      <Helmet>
        <title>News & Updates - Avendris Foundation</title>
        <meta name="description" content="Read the latest updates on our programs, partnerships, and community impact." />
      </Helmet>
      
      {/* Hero Section */}
      <section className="section" style={{ background: '#05101a', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', background: 'linear-gradient(135deg, var(--secondary-light) 0%, var(--accent-color) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Stay Informed
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7' }}>
            Read the latest updates on our programs, partnerships, and community impact.
          </p>
        </div>
      </section>

      {/* News Feed */}
      <section className="section section-bg-light" style={{ padding: '5rem 0', minHeight: '50vh' }}>
        <div className="container">
          <div className="grid-3" style={{ gap: '2rem' }}>
            {newsItems.map(item => (
              <div key={item.id} style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}>
                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ background: 'var(--primary-light)', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '500' }}>
                      {item.category}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      <Calendar size={14} /> {item.date}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.4rem', color: 'var(--primary-color)', marginBottom: '1rem', lineHeight: '1.4' }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-main)', lineHeight: '1.7', marginBottom: '1.5rem', flexGrow: 1 }}>
                    {item.excerpt}
                  </p>
                  <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-color)', fontWeight: '600', textDecoration: 'none', marginTop: 'auto' }}>
                    Read More <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default News;
