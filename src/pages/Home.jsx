import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Leaf, TrendingUp, Cpu, HeartPulse, Users, Recycle } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>Home - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation helps underserved individuals and communities build sustainable economic futures through practical education, workforce development, entrepreneurship, technology, and community-based economic development." />
      </Helmet>
      
      {/* Premium Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Skills. Opportunity. <br />
              <span className={styles.textGradient}>
                Economic Independence.
              </span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'rgba(255, 255, 255, 0.9)', marginBottom: '1.5rem', maxWidth: '750px', lineHeight: '1.7' }}>
              Avendris Foundation helps underserved individuals and communities build sustainable economic futures through practical education, workforce development, entrepreneurship, technology, and community-based economic development.
            </p>
            <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '2.5rem', maxWidth: '750px', lineHeight: '1.7' }}>
              Through CERI - the Community Economic Resilience Initiative - we connect training to the people, tools, employers, partnerships, and opportunities needed to turn knowledge into lasting economic progress.
            </p>
            <div className={styles.heroActions}>
              <Link to="/ceri" className="btn btn-primary" style={{ textDecoration: 'none', padding: '0.8rem 1.5rem', borderRadius: '8px', fontWeight: '600' }}>Explore CERI</Link>
              <Link to="/partnerships" className="btn btn-outline" style={{ textDecoration: 'none', color: 'white', borderColor: 'rgba(255,255,255,0.3)', padding: '0.8rem 1.5rem', borderRadius: '8px', fontWeight: '600' }}>Partner With Avendris</Link>
              <Link to="/donate" className="btn btn-outline" style={{ textDecoration: 'none', color: 'white', borderColor: 'rgba(255,255,255,0.3)', padding: '0.8rem 1.5rem', borderRadius: '8px', fontWeight: '600' }}>Support Our Mission</Link>
            </div>
          </div>
          <div className={styles.heroImageWrapper}>
            <img src="/hero.png" alt="Avendris Foundation impact" className={styles.heroImage} />
          </div>
        </div>
      </section>

      {/* Why Avendris Exists */}
      <section className="section section-bg-white" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className={styles.sectionHeader} style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ color: 'var(--primary-color)' }}>Economic Opportunity Should Not Depend on Where You Start</h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginTop: '1.5rem' }}>
              Millions of people possess talent, determination, and ambition but lack access to practical training, professional networks, modern equipment, financing knowledge, employers, mentorship, or viable pathways into economic opportunity.
            </p>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginTop: '1rem' }}>
              Avendris Foundation works to close that gap. We focus on building practical pathways that help people move from learning to skills, from skills to opportunity, and from opportunity to sustainable income and economic resilience.
            </p>
          </div>
        </div>
      </section>

      {/* Required CERI Visual */}
      <section style={{ background: '#f8f9fa', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h3 style={{ color: 'var(--accent-color)', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '1rem' }}>The Core Pathway</h3>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '1.25rem', fontWeight: '600', color: 'var(--primary-color)' }}>
            <span>LEARN</span> <ArrowRight size={20} style={{ color: 'var(--accent-color)' }} /> 
            <span>BUILD</span> <ArrowRight size={20} style={{ color: 'var(--accent-color)' }} /> 
            <span>EARN</span> <ArrowRight size={20} style={{ color: 'var(--accent-color)' }} /> 
            <span>SUSTAIN</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginTop: '1.5rem', fontSize: '1.1rem', color: 'var(--text-light)' }}>
            <span>Skills</span> <ArrowRight size={16} /> 
            <span>Resources</span> <ArrowRight size={16} /> 
            <span>Opportunity</span> <ArrowRight size={16} /> 
            <span>Economic Resilience</span>
          </div>
        </div>
      </section>

      {/* CERI Backbone Section */}
      <section className="section" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <div>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>CERI: The Backbone of Avendris Foundation</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1rem' }}>
                Training alone does not automatically produce economic opportunity. A person may complete a course and still lack equipment. A farmer may understand improved production but lack access to modern systems. A young entrepreneur may understand business fundamentals but lack mentorship or market access. A workforce graduate may possess skills but lack employer connections.
              </p>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
                CERI is designed to bridge those gaps by linking education to equipment, technology, mentors, employers, partners, applied projects, and pathways into productive economic activity.
              </p>
              <Link to="/ceri" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                Learn More About CERI <ArrowRight size={18} />
              </Link>
            </div>
            <div style={{ background: 'var(--bg-light)', padding: '3rem', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Where CERI Operates</h3>
              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <img src="https://flagcdn.com/w40/us.png" alt="US" style={{ width: '24px' }}/> United States
                </h4>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>Avendris Foundation supports workforce advancement and economic mobility for underserved individuals and communities, including people facing barriers to employment and entrepreneurship.</p>
                <Link to="/united-states" style={{ fontSize: '0.9rem', color: 'var(--accent-color)', textDecoration: 'underline', marginTop: '0.5rem', display: 'inline-block' }}>Explore U.S. Initiatives</Link>
              </div>
              <div>
                <h4 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <img src="https://flagcdn.com/w40/lr.png" alt="Liberia" style={{ width: '24px' }}/> Liberia & Global
                </h4>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>Avendris applies the same CERI framework internationally through locally responsive workforce training, agriculture, entrepreneurship, sustainability, technical education, and community economic-development initiatives.</p>
                <Link to="/global-liberia" style={{ fontSize: '0.9rem', color: 'var(--accent-color)', textDecoration: 'underline', marginTop: '0.5rem', display: 'inline-block' }}>Explore Global Initiatives</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Economic Development Pathways */}
      <section className="section section-bg-white" style={{ padding: '6rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 style={{ color: 'var(--primary-color)' }}>Economic Development Pathways</h2>
            <p>Practical programs that build capacity and economic resilience.</p>
          </div>
          <div className="grid-3" style={{ marginTop: '4rem', gap: '2rem' }}>
            <div className={styles.impactCard} style={{ background: 'white' }}>
              <div className={styles.iconWrapper}><Briefcase size={28} className={styles.icon} /></div>
              <h3>Workforce Development</h3>
              <p>Practical education and career preparation designed to connect individuals with employment and economic mobility.</p>
            </div>
            <div className={styles.impactCard} style={{ background: 'white' }}>
              <div className={styles.iconWrapper}><TrendingUp size={28} className={styles.icon} /></div>
              <h3>Entrepreneurship</h3>
              <p>Business education, financial literacy, mentorship, commercialization knowledge, and practical enterprise development.</p>
            </div>
            <div className={styles.impactCard} style={{ background: 'white' }}>
              <div className={styles.iconWrapper}><Leaf size={28} className={styles.icon} /></div>
              <h3>Sustainable Agriculture</h3>
              <p>Education in agriculture, food systems, aquaculture, climate-smart farming, agribusiness, and agricultural entrepreneurship.</p>
            </div>
            <div className={styles.impactCard} style={{ background: 'white' }}>
              <div className={styles.iconWrapper}><Cpu size={28} className={styles.icon} /></div>
              <h3>Manufacturing & Technical</h3>
              <p>Hands-on exposure to manufacturing processes, equipment, production systems, maintenance, technical careers, and industrial skills.</p>
            </div>
            <div className={styles.impactCard} style={{ background: 'white' }}>
              <div className={styles.iconWrapper}><Recycle size={28} className={styles.icon} /></div>
              <h3>Environmental & Circular Economy</h3>
              <p>Education and demonstrations focused on waste reduction, resource recovery, sustainable production, and circular economic systems.</p>
            </div>
            <div className={styles.impactCard} style={{ background: 'white' }}>
              <div className={styles.iconWrapper}><HeartPulse size={28} className={styles.icon} /></div>
              <h3>Community Health Education</h3>
              <p>Nonclinical education promoting health awareness, prevention, workforce pathways, community wellness, and public-health literacy.</p>
            </div>
            <div className={styles.impactCard} style={{ background: 'white' }}>
              <div className={styles.iconWrapper}><Users size={28} className={styles.icon} /></div>
              <h3>Youth Economic Opportunity</h3>
              <p>Career exploration, entrepreneurship, STEM exposure, mentorship, financial literacy, workforce preparation, and practical skills.</p>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/programs" className="btn btn-primary" style={{ padding: '0.8rem 2rem' }}>View All Program Pathways</Link>
          </div>
        </div>
      </section>

      {/* Closing / Institutional Strength */}
      <section className="section section-bg-dark" style={{ background: '#05101a', padding: '6rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h2 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '2.2rem' }}>Nonprofit Purpose. Enterprise-Level Execution.</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '3rem' }}>
            Avendris Foundation combines public-benefit mission with disciplined management, strong internal controls, modern infrastructure, and measurable performance.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/partnerships" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', textDecoration: 'none' }}>Become a Partner</Link>
            <Link to="/donate" className="btn btn-secondary" style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', textDecoration: 'none' }}>Support Our Mission</Link>
            <Link to="/contact" className="btn btn-secondary" style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', textDecoration: 'none' }}>Connect With Us</Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
