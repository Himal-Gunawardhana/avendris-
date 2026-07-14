import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Users, Leaf, Activity } from 'lucide-react';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <h1>Empowering Communities. <br/>Sustaining Our Future.</h1>
            <p>
              Karekrest Industries is a U.S.-based organization dedicated to workforce development, sustainable agriculture, public health, and economic growth in underserved communities throughout Africa and the United States.
            </p>
            <div className={styles.heroActions}>
              <Link to="/programs" className="btn btn-primary">
                Explore Our Programs
                <ArrowRight size={18} style={{ marginLeft: '8px' }} />
              </Link>
              <Link to="/donate" className="btn btn-accent">
                Make a Donation
              </Link>
            </div>
          </div>
          <div className={styles.heroImageWrapper}>
            <img src="/hero.png" alt="High-tech greenhouse" className={styles.heroImage} />
          </div>
        </div>
      </section>

      {/* Impact Summary Section */}
      <section className="section section-bg-white">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Our Global Impact</h2>
            <p>We believe in scalable, sustainable solutions that drive long-term community economic development.</p>
          </div>
          <div className="grid-3">
            <div className={styles.impactCard}>
              <Users size={40} className={styles.icon} />
              <h3>Workforce Development</h3>
              <p>Equipping individuals with essential skills in healthcare, manufacturing, and technology to thrive in modern economies.</p>
            </div>
            <div className={styles.impactCard}>
              <Leaf size={40} className={styles.icon} />
              <h3>Sustainable Agriculture</h3>
              <p>Advancing food security and circular economy innovation to build resilient and thriving rural communities.</p>
            </div>
            <div className={styles.impactCard}>
              <Activity size={40} className={styles.icon} />
              <h3>Public Health</h3>
              <p>Improving health outcomes through education, clean water initiatives, and healthcare workforce training.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Initiatives */}
      <section className="section section-bg-dark">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Featured Initiatives</h2>
            <p>Highlighting our premier programs and research centers.</p>
          </div>
          <div className="grid-2">
            <div className={styles.initiativeCard}>
              <div className={styles.initiativeImageWrapper}>
                <img src="/agriculture.png" alt="Innovation" className={styles.initiativeImage} />
              </div>
              <div className={styles.initiativeContent}>
                <h3>National Center for Resource Recovery</h3>
                <p>Driving circular economy innovation, wastewater treatment advancements, and nutrient recovery for sustainable futures.</p>
                <Link to="/programs" className={styles.textLink}>Learn more <ArrowRight size={16} /></Link>
              </div>
            </div>
            <div className={styles.initiativeCard}>
              <div className={styles.initiativeImageWrapper}>
                <img src="/workforce.png" alt="Workforce" className={styles.initiativeImage} />
              </div>
              <div className={styles.initiativeContent}>
                <h3>Liberia Economic Development</h3>
                <p>Empowering youth and women through targeted entrepreneurship, agriculture, and public health programs.</p>
                <Link to="/programs" className={styles.textLink}>Learn more <ArrowRight size={16} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
