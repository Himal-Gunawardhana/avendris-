import { Helmet } from 'react-helmet-async';
import { Heart, CreditCard, Shield, Lock } from 'lucide-react';
import { useState } from 'react';

const Donate = () => {
  const [amount, setAmount] = useState('50');
  const [type, setType] = useState('one-time');

  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Support Our Mission - Avendris Foundation</title>
        <meta name="description" content="Your support helps Avendris Foundation build the people, programs, equipment, partnerships, and institutional capacity required to create sustainable economic opportunity." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>Support Our Mission</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white', maxWidth: '800px', margin: '0 auto' }}>
            Your support helps Avendris Foundation build the people, programs, equipment, partnerships, and institutional capacity required to create sustainable economic opportunity.
          </p>
        </div>
      </section>

      <section className="section" style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '4rem', alignItems: 'flex-start' }}>
            
            {/* Donation Form */}
            <div style={{ background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem', textAlign: 'center' }}>Make a Contribution</h2>
              
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <button 
                  onClick={() => setType('one-time')}
                  style={{ flex: 1, padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--primary-color)', background: type === 'one-time' ? 'var(--primary-color)' : 'white', color: type === 'one-time' ? 'white' : 'var(--primary-color)', fontWeight: '600', cursor: 'pointer' }}
                >
                  One-Time
                </button>
                <button 
                  onClick={() => setType('monthly')}
                  style={{ flex: 1, padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--primary-color)', background: type === 'monthly' ? 'var(--primary-color)' : 'white', color: type === 'monthly' ? 'white' : 'var(--primary-color)', fontWeight: '600', cursor: 'pointer' }}
                >
                  Monthly
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
                {['25', '50', '100', '250', '500', '1000'].map(val => (
                  <button 
                    key={val}
                    onClick={() => setAmount(val)}
                    style={{ padding: '1rem', borderRadius: '8px', border: '1px solid #ddd', background: amount === val ? 'var(--accent-color)' : 'white', color: amount === val ? 'white' : 'var(--text-main)', fontWeight: '600', cursor: 'pointer' }}
                  >
                    ${val}
                  </button>
                ))}
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Custom Amount ($)</label>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1.1rem' }}
                />
              </div>
              
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Designation</label>
                <select style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', background: 'white' }}>
                  <option>Area of Greatest Need</option>
                  <option>Workforce Education</option>
                  <option>Youth Programming</option>
                  <option>Entrepreneurship Development</option>
                  <option>Sustainable Agriculture</option>
                  <option>Technical Training</option>
                  <option>International Development</option>
                </select>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginTop: '0.5rem' }}>*Designations are restricted to authorized Avendris Foundation programs.</p>
              </div>

              <button className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                <Lock size={18} /> Continue to Secure Payment
              </button>
              
              <div style={{ textAlign: 'center', marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                <Shield size={16} /> <span>Secure, encrypted transaction</span>
              </div>
            </div>

            {/* Context & Legal */}
            <div>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>How Your Support Helps</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                Donations may support workforce education, youth programming, entrepreneurship development, sustainable agriculture, technical training, instructional equipment, community education, program evaluation, international development, and organizational capacity.
              </p>
              
              <div style={{ background: '#e2e8f0', padding: '2rem', borderRadius: '12px', marginTop: '3rem' }}>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>DONATION DISCLOSURE</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--text-main)', fontStyle: 'italic' }}>
                  "Avendris Foundation is recognized by the Internal Revenue Service as an organization exempt from federal income tax under Section 501(c)(3) of the Internal Revenue Code. Contributions are deductible to the extent permitted by law."
                </p>
              </div>
              
              <div style={{ marginTop: '3rem' }}>
                <h4 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Other Ways to Give</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-main)' }}>
                  <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #ddd' }}>Donor-Advised Funds</li>
                  <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #ddd' }}>Wire Transfers</li>
                  <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #ddd' }}>Corporate Matching Gifts</li>
                  <li style={{ padding: '0.75rem 0' }}>Bequests and Planned Giving</li>
                </ul>
                <p style={{ marginTop: '1rem', fontSize: '0.95rem', color: 'var(--text-light)' }}>Please <a href="/contact" style={{ color: 'var(--accent-color)' }}>contact us</a> for details on alternative giving methods.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;
