import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Users, Leaf, Activity, Briefcase, TrendingUp } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>Home - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation expands access to workforce training, entrepreneurship education, sustainable agriculture, public health awareness, environmental education, and community economic development." />
      </Helmet>
      
      {/* Premium Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Practical Skills. <br />
              <span className={styles.textGradient}>
                Stronger Communities. Sustainable Opportunity.
              </span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '2rem', maxWidth: '700px', lineHeight: '1.7' }}>
              Avendris Foundation expands access to workforce training, entrepreneurship education, sustainable agriculture, public health awareness, environmental education, and community economic development in the United States, Liberia, and underserved African communities.
            </p>
            <div className={styles.heroActions}>
              <Link to="/programs" className="btn btn-primary" style={{ textDecoration: 'none', padding: '0.8rem 1.5rem', borderRadius: '8px', fontWeight: '600' }}>Explore Our Programs</Link>
              <Link to="/donate" className="btn btn-outline" style={{ textDecoration: 'none', color: 'white', borderColor: 'rgba(255,255,255,0.3)', padding: '0.8rem 1.5rem', borderRadius: '8px', fontWeight: '600' }}>Support the Mission</Link>
            </div>
          </div>
          <div className={styles.heroImageWrapper}>
            <img src="/hero.png" alt="Avendris Foundation impact" className={styles.heroImage} />
          </div>
        </div>
      </section>

      {/* Identity & Focus Section */}
      <section className={styles.missionVisionSection}>
        <div className="container">
          <div className="grid-3" style={{ gap: '2.5rem' }}>
            <div className={styles.glassCard}>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem', fontSize: '1.75rem' }}>Who We Are</h2>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
                Avendris Foundation is an independent U.S.-based nonprofit organization created to help individuals and communities build practical pathways toward employment, entrepreneurship, health, resilience, and long-term economic opportunity. We design educational and community-based programs that respond to real barriers, including unemployment, limited access to technical training, food insecurity, weak rural infrastructure, environmental waste, limited public health information, and lack of business support.
              </p>
            </div>
            
            <div className={styles.glassCard}>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem', fontSize: '1.75rem' }}>What We Do</h2>
              <ul style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--text-main)', paddingLeft: '1.2rem', margin: 0 }}>
                <li style={{ marginBottom: '0.5rem' }}>Prepare people for employment through practical workforce and vocational education.</li>
                <li style={{ marginBottom: '0.5rem' }}>Support entrepreneurs with business education, mentoring, and market-readiness training.</li>
                <li style={{ marginBottom: '0.5rem' }}>Advance sustainable agriculture, food security, aquaculture, and climate-smart farming education.</li>
                <li style={{ marginBottom: '0.5rem' }}>Promote manufacturing, industrial, and circular-economy education.</li>
                <li style={{ marginBottom: '0.5rem' }}>Provide public health, clean water, sanitation, and environmental awareness programs.</li>
                <li>Create pathways for youth, immigrants, refugees, unemployed graduates, women, and underserved communities.</li>
              </ul>
            </div>

            <div className={styles.glassCard}>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem', fontSize: '1.75rem' }}>Our Geographic Focus</h2>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
                Our work is designed for communities in the United States and Liberia, with the potential to support mission-aligned partnerships in other underserved African communities. Each initiative must be locally relevant, measurable, financially responsible, and approved through appropriate governance processes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Priorities */}
      <section className="section section-bg-white" style={{ padding: '6rem 0' }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Featured Priorities</h2>
            <p>Practical pathways for individual growth and community resilience.</p>
          </div>
          <div className="grid-3" style={{ marginTop: '4rem' }}>
            <div className={styles.impactCard}>
              <div className={styles.iconWrapper}>
                <Briefcase size={32} className={styles.icon} />
              </div>
              <h3>Workforce Advancement</h3>
              <p>Career education, short courses, certificates, coaching, and job-placement support.</p>
            </div>
            <div className={styles.impactCard}>
              <div className={styles.iconWrapper}>
                <Leaf size={32} className={styles.icon} />
              </div>
              <h3>Sustainable Communities</h3>
              <p>Agriculture, clean water, resource recovery, environmental stewardship, and community resilience.</p>
            </div>
            <div className={styles.impactCard}>
              <div className={styles.iconWrapper}>
                <TrendingUp size={32} className={styles.icon} />
              </div>
              <h3>Economic Opportunity</h3>
              <p>Entrepreneurship, small-business education, local partnerships, and responsible earned-income models.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA Section */}
      <section className="section section-bg-dark" style={{ background: '#05101a', padding: '6rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h2 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '2.2rem' }}>Building Sustainable Pathways</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '3rem' }}>
            Communities do not become stronger through isolated projects. They become stronger when education, workforce preparation, agriculture, entrepreneurship, public health, and environmental responsibility reinforce one another. Avendris Foundation brings these elements together to create practical, accountable, and sustainable pathways for community advancement.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/programs" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', textDecoration: 'none' }}>Explore Programs</Link>
            <Link to="/partnerships" className="btn btn-secondary" style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', textDecoration: 'none' }}>Become a Partner</Link>
            <Link to="/volunteer" className="btn btn-secondary" style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', textDecoration: 'none' }}>Volunteer</Link>
            <Link to="/donate" className="btn btn-secondary" style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', textDecoration: 'none' }}>Donate</Link>
            <Link to="/contact" className="btn btn-secondary" style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', textDecoration: 'none' }}>Contact Us</Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
