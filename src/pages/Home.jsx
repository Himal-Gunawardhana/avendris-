import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Users, Leaf, Activity } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>Home - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation is a U.S. charitable nonprofit dedicated to expanding economic opportunity through practical education, workforce training, and sustainable agriculture." />
      </Helmet>
      
      {/* Premium Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Building Stronger Communities <br />
              <span className={styles.textGradient}>
                Through Education, Workforce Development, Sustainable Agriculture, Public Health, Entrepreneurship, and Circular Economy Innovation.
              </span>
            </h1>
            <p>
              Avendris Foundation is a U.S. charitable nonprofit dedicated to expanding economic opportunity through practical education, workforce training, research, partnerships, and community development in the United States, Liberia, and underserved African communities.
            </p>
            <div className={styles.heroActions}>
              <p style={{ fontSize: '1.1rem', margin: 0, color: 'rgba(255,255,255,0.9)' }}>
                Please <Link to="/contact" style={{ color: 'var(--accent-color)', fontWeight: '600', textDecoration: 'none', borderBottom: '1px solid var(--accent-color)', paddingBottom: '2px' }}>contact us</Link> for more information.
              </p>
            </div>
          </div>
          <div className={styles.heroImageWrapper}>
            <img src="/hero.png" alt="High-tech greenhouse" className={styles.heroImage} />
          </div>
        </div>
      </section>

      {/* Premium Mission & Vision Section */}
      <section className={styles.missionVisionSection}>
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem' }}>
            <div className={styles.glassCard}>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem', fontSize: '2rem' }}>Our Mission</h2>
              <p style={{ fontSize: '1.15rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
                Advance public benefit through education, workforce pathways, sustainable agriculture, entrepreneurship, manufacturing education, environmental stewardship, clean water education, and community resilience.
              </p>
            </div>
            <div className={styles.glassCard}>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem', fontSize: '2rem' }}>Our Vision</h2>
              <p style={{ fontSize: '1.15rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
                Communities where individuals gain practical skills, meaningful employment, healthier environments, and sustainable economic opportunity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Summary Section */}
      <section className="section section-bg-white" style={{ padding: '6rem 0' }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Our Global Impact</h2>
            <p>We believe in scalable, sustainable solutions that drive long-term community economic development.</p>
          </div>
          <div className="grid-3" style={{ marginTop: '4rem' }}>
            <div className={styles.impactCard}>
              <div className={styles.iconWrapper}>
                <Users size={32} className={styles.icon} />
              </div>
              <h3>Workforce Development</h3>
              <p>Equipping individuals with essential skills in healthcare, manufacturing, and technology to thrive in modern economies.</p>
            </div>
            <div className={styles.impactCard}>
              <div className={styles.iconWrapper}>
                <Leaf size={32} className={styles.icon} />
              </div>
              <h3>Sustainable Agriculture</h3>
              <p>Advancing food security and circular economy innovation to build resilient and thriving rural communities.</p>
            </div>
            <div className={styles.impactCard}>
              <div className={styles.iconWrapper}>
                <Activity size={32} className={styles.icon} />
              </div>
              <h3>Public Health</h3>
              <p>Improving health outcomes through education, clean water initiatives, and healthcare workforce training.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Initiatives */}
      <section className="section section-bg-dark" style={{ background: '#05101a', padding: '6rem 0' }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 style={{ color: 'white' }}>Featured Initiatives</h2>
            <p>Highlighting our premier programs and research centers.</p>
          </div>
          <div className="grid-2" style={{ gap: '3rem', marginTop: '4rem' }}>
            <div className={styles.initiativeCard}>
              <div className={styles.initiativeImageWrapper}>
                <img src="/agriculture.png" alt="Innovation" className={styles.initiativeImage} />
              </div>
              <div className={styles.initiativeContent}>
                <h3>National Center for Resource Recovery</h3>
                <p>Driving circular economy innovation, wastewater treatment advancements, and nutrient recovery for sustainable futures.</p>
                <Link to="/contact" className={styles.textLink}>
                  Contact Us <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className={styles.initiativeCard}>
              <div className={styles.initiativeImageWrapper}>
                <img src="/workforce.png" alt="Workforce" className={styles.initiativeImage} />
              </div>
              <div className={styles.initiativeContent}>
                <h3>Liberia Economic Development</h3>
                <p>Empowering youth and women through targeted entrepreneurship, agriculture, and public health programs.</p>
                <Link to="/contact" className={styles.textLink}>
                  Contact Us <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
