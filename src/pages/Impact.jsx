import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Activity, TrendingUp, Users } from 'lucide-react';

const Impact = () => {
  return (
    <div className="section section-bg-white" style={{ minHeight: '80vh' }}>
      <Helmet>
        <title>Our Impact - Avendris Foundation</title>
        <meta name="description" content="Review the measurable impact of Avendris Foundation across workforce development, sustainable agriculture, and public health." />
      </Helmet>
      <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1>Measuring Our Impact</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto' }}>
            We believe in data-driven outcomes. Our programs are continuously monitored and evaluated to ensure we are delivering tangible, scalable results to the communities we serve.
          </p>
        </div>

        <div className="grid-3" style={{ marginBottom: '4rem' }}>
          <div style={{ textAlign: 'center', padding: '2rem', background: 'var(--background-light)', borderRadius: 'var(--radius-md)' }}>
            <Users size={48} style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }} />
            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>15,000+</h2>
            <p style={{ color: 'var(--text-muted)' }}>Individuals Trained</p>
          </div>
          <div style={{ textAlign: 'center', padding: '2rem', background: 'var(--background-light)', borderRadius: 'var(--radius-md)' }}>
            <TrendingUp size={48} style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }} />
            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>$40M+</h2>
            <p style={{ color: 'var(--text-muted)' }}>Economic Value Generated</p>
          </div>
          <div style={{ textAlign: 'center', padding: '2rem', background: 'var(--background-light)', borderRadius: 'var(--radius-md)' }}>
            <Activity size={48} style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }} />
            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>50+</h2>
            <p style={{ color: 'var(--text-muted)' }}>Community Partners</p>
          </div>
        </div>

        <div style={{ background: 'var(--primary-color)', color: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)' }}>
          <h2 style={{ color: 'white', marginBottom: '1rem' }}>Annual Impact Reports</h2>
          <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '2rem', maxWidth: '700px' }}>
            Transparency is central to our mission. Detailed breakdowns of our program outcomes, financial allocations, and longitudinal studies are available in our annual reporting.
          </p>
          <Link to="/resources" className="btn btn-secondary">
            View Annual Reports
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Impact;
