const Contact = () => {
  return (
    <div className="section section-bg-light" style={{ minHeight: '70vh' }}>
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>Contact Us</h1>
        
        <div className="grid-2">
          <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Send an Inquiry</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Inquiry Type</label>
                <select style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
                  <option>General Contact</option>
                  <option>Media Contact</option>
                  <option>Partnership Inquiry</option>
                  <option>Grant Inquiry</option>
                  <option>Volunteer Inquiry</option>
                </select>
              </div>
              <div className="grid-2" style={{ gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>First Name</label>
                  <input type="text" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Last Name</label>
                  <input type="text" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email Address</label>
                <input type="email" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
                <textarea rows="5" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Submit Message</button>
            </form>
          </div>
          
          <div>
            <div style={{ background: 'var(--primary-color)', color: 'white', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
              <h2 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '1.5rem' }}>Global Headquarters</h2>
              <p style={{ marginBottom: '1rem', color: 'rgba(255,255,255,0.8)' }}>
                123 Foundation Way, Suite 400<br/>
                Washington, DC 20001<br/>
                United States
              </p>
              <p style={{ marginBottom: '1rem', color: 'rgba(255,255,255,0.8)' }}>
                <strong>Phone:</strong> +1 (800) 123-4567<br/>
                <strong>Email:</strong> contact@karekrest.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
