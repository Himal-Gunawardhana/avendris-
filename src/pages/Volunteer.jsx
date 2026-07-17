import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { HeartHandshake } from 'lucide-react';

const Volunteer = () => {
  return (
    <div className="section section-bg-light" style={{ minHeight: '80vh' }}>
      <Helmet>
        <title>Volunteer With Us - Avendris Foundation</title>
        <meta name="description" content="Join Avendris Foundation as a volunteer and make a tangible impact in workforce development and sustainability." />
      </Helmet>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <HeartHandshake size={64} color="var(--primary-light)" style={{ marginBottom: '1rem' }} />
          <h1>Make a Difference</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>
            Volunteers are the backbone of our community outreach programs. Whether you have technical skills to teach, or just time to give, there is a place for you here.
          </p>
        </div>

        <div style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', textAlign: 'center' }}>
          <h2>Current Opportunities</h2>
          <ul style={{ listStyle: 'none', margin: '2rem 0', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ padding: '1rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)' }}>
              <strong>Mentorship Program:</strong> Guide young entrepreneurs in our Liberia initiative (Remote).
            </li>
            <li style={{ padding: '1rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)' }}>
              <strong>Event Coordination:</strong> Assist with organizing community health fairs and clean water workshops.
            </li>
            <li style={{ padding: '1rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)' }}>
              <strong>Administrative Support:</strong> Help our core team with grant writing and operations.
            </li>
          </ul>
          
          <p style={{ marginBottom: '2rem' }}>Ready to join us?</p>
          <Link to="/contact" className="btn btn-primary">
            Apply to Volunteer
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Volunteer;
