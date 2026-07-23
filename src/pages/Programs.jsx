import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { programsData } from '../data/programsData';

const Programs = () => {
  return (
    <div>
      <Helmet>
        <title>Our Programs - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation organizes its work through interconnected public-benefit program areas." />
      </Helmet>

      {/* Hero Section */}
      <section className="section" style={{ background: '#05101a', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', background: 'linear-gradient(135deg, var(--secondary-light) 0%, var(--accent-color) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Programs Designed to Work Together
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7', marginBottom: '2rem' }}>
            Our programs connect education, employment, health, enterprise, agriculture, and sustainability.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#areas" className="btn btn-primary" style={{ textDecoration: 'none' }}>View Program Areas</a>
            <Link to="/partnerships" className="btn btn-outline" style={{ textDecoration: 'none', color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>Discuss a Partnership</Link>
          </div>
        </div>
      </section>

      {/* Programs Overview Grid */}
      <section id="areas" className="section section-bg-light" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', marginInline: 'auto' }}>
            <h2 style={{ color: 'var(--primary-color)' }}>Program Areas</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
              Avendris Foundation organizes its work through interconnected public-benefit program areas. Specific projects may combine several program areas because community challenges rarely fit into a single category.
            </p>
          </div>
          
          <div className="grid-3" style={{ gap: '2rem' }}>
            {Object.entries(programsData).map(([key, prog]) => (
              <div key={key} style={{ background: 'white', padding: '2rem', borderRadius: '16px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem', color: 'var(--text-main)' }}>{prog.title}</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flexGrow: 1, lineHeight: '1.6' }}>{prog.description}</p>
                <Link to={`/programs/${key}`} className="btn btn-secondary" style={{ padding: '0.6rem 1rem', fontSize: '0.95rem', alignSelf: 'flex-start', textDecoration: 'none', background: 'var(--primary-light)', color: 'white', borderRadius: '6px' }}>
                  View Program Details <ArrowRight size={14} style={{ marginLeft: '6px' }} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Our Programs Work Together */}
      <section className="section section-bg-white" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', marginInline: 'auto' }}>
            <h2 style={{ color: 'var(--primary-color)' }}>How Our Programs Work Together</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
              Avendris Foundation's model is intentionally integrated. A single community project may combine several program areas to create broader and more durable benefit.
            </p>
          </div>
          <div className="grid-2" style={{ gap: '3rem' }}>
            <div style={{ background: 'var(--background-light)', padding: '2.5rem', borderRadius: '16px' }}>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Example: Community Agriculture and Enterprise Project</h3>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
                <li><strong>Agriculture training</strong> teaches production and soil practices.</li>
                <li><strong>Clean water education</strong> supports safe irrigation and household practices.</li>
                <li><strong>Entrepreneurship education</strong> helps participants calculate costs, pricing, and markets.</li>
                <li><strong>Workforce development</strong> builds communication, safety, and recordkeeping skills.</li>
                <li><strong>Youth programming</strong> creates leadership and career exposure.</li>
                <li><strong>Public health education</strong> links food production with nutrition and prevention.</li>
                <li><strong>Environmental education</strong> promotes composting, waste reduction, and responsible resource use.</li>
              </ul>
            </div>
            <div style={{ background: 'var(--background-light)', padding: '2.5rem', borderRadius: '16px' }}>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Example: Circular Economy Workforce Project</h3>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
                <li><strong>Community education</strong> identifies local waste challenges.</li>
                <li><strong>Technical training</strong> introduces safe sorting, processing, and maintenance concepts.</li>
                <li><strong>Entrepreneurship education</strong> examines viable products and customer demand.</li>
                <li><strong>Manufacturing education</strong> covers quality, documentation, and workplace safety.</li>
                <li><strong>Environmental oversight</strong> addresses emissions, waste handling, and community impact.</li>
                <li><strong>Employer and government partnerships</strong> support placement and responsible scaling.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Where We Work */}
      <section className="section section-bg-dark" style={{ background: '#05101a', color: 'white', padding: '6rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', marginInline: 'auto' }}>
            <h2 style={{ color: 'white', marginBottom: '1rem' }}>Where We Work</h2>
          </div>
          <div className="grid-2" style={{ gap: '4rem' }}>
            <div>
              <h3 style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', fontSize: '1.8rem' }}>United States Programs</h3>
              <p style={{ lineHeight: '1.7', marginBottom: '1.5rem', color: 'rgba(255,255,255,0.9)' }}>
                In the United States, Avendris Foundation plans to prioritize online and community-based education that helps immigrants, refugees, unemployed graduates, youth, and underserved adults strengthen workforce readiness, entrepreneurship skills, public health knowledge, and environmental awareness.
              </p>
              <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>Initial U.S. Delivery Model</h4>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.7', color: 'rgba(255,255,255,0.8)', marginBottom: '1.5rem' }}>
                <li>Self-paced online courses and live virtual workshops</li>
                <li>Short courses generally designed for four to eight weeks</li>
                <li>Career coaching and referral partnerships</li>
                <li>Digital certificates of completion that accurately describe learning</li>
                <li>Employer, college, nonprofit, and government partnerships</li>
                <li>Targeted community events and pilot programs</li>
              </ul>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', fontStyle: 'italic' }}>Avendris Foundation should begin with a limited number of programs and establish evidence of demand, completion, and outcomes before expanding.</p>
            </div>
            
            <div>
              <h3 style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', fontSize: '1.8rem' }}>Liberia Programs</h3>
              <p style={{ lineHeight: '1.7', marginBottom: '1.5rem', color: 'rgba(255,255,255,0.9)' }}>
                Avendris Foundation Liberia is being developed to support locally responsive education, agriculture, workforce, entrepreneurship, health, water, and environmental programs under U.S. nonprofit oversight.
              </p>
              <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>Liberia Program Priorities</h4>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.7', color: 'rgba(255,255,255,0.8)', marginBottom: '1.5rem' }}>
                <li>Agriculture and food-security training</li>
                <li>Youth and women's empowerment</li>
                <li>Workforce and vocational education</li>
                <li>Entrepreneurship and financial literacy</li>
                <li>Public health, sanitation, and clean water education</li>
                <li>Environmental sustainability and circular-economy education</li>
                <li>Community partnerships and rural development</li>
              </ul>
              <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>Demonstration and Training Center Concept</h4>
              <p style={{ lineHeight: '1.7', color: 'rgba(255,255,255,0.8)' }}>
                A future Liberia training center may include demonstration farming, classrooms, basic participant lodging, agricultural tools, small-scale resource-recovery demonstrations, transportation, and community meeting space. Development must proceed in phases based on legal status, land due diligence, environmental review, funding, insurance, Board approval, and demonstrated program demand.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Programs;
