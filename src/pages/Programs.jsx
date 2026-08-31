import { Helmet } from 'react-helmet-async';
import { Briefcase, TrendingUp, Leaf, Cpu, Recycle, HeartPulse, Users, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Programs = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>What We Do - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation develops and supports workforce initiatives designed around practical skills and measurable economic outcomes." />
      </Helmet>

      {/* Hero Section */}
      <section className="section bg-primary text-white" style={{ background: 'var(--primary-color)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h1 style={{ marginBottom: '1rem', color: 'white' }}>What We Do</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, color: 'white' }}>Program Pathways for Economic Mobility</p>
        </div>
      </section>

      {/* Policy Disclaimer */}
      <section style={{ background: '#fff3cd', borderBottom: '1px solid #ffeeba', padding: '1.5rem 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#856404' }}>
          <AlertTriangle size={24} />
          <p style={{ margin: 0, fontWeight: '500', fontSize: '0.95rem' }}>
            Avendris Foundation does not promise employment, financing, certification, or business success unless there is a specific authorized program that supports that claim.
          </p>
        </div>
      </section>

      {/* Programs List */}
      <section className="section" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem' }}>
            
            {/* Workforce Development */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                  <Briefcase size={28} style={{ color: 'var(--primary-color)' }} />
                </div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-color)' }}>Workforce Development</h2>
              </div>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                <strong>Skills That Lead Somewhere.</strong> Avendris Foundation develops and supports workforce initiatives designed around practical skills and measurable employment outcomes. Programs may include career exploration, vocational training, technical instruction, healthcare career pathways, manufacturing skills, digital skills, entrepreneurship, soft skills, job readiness, financial literacy, employer engagement, internships, apprenticeships, mentorship, and job-placement partnerships.
              </p>
              <div>
                <h4 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>Measurable Outcomes</h4>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.95rem', color: 'var(--text-light)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem' }}>
                  <li>Enrollment</li><li>Completion</li><li>Credentials earned</li><li>Employment placement</li><li>Wage progression</li><li>Job retention</li><li>Apprenticeships & internships</li><li>Business creation</li><li>Participant income improvement</li><li>Employer satisfaction</li>
                </ul>
              </div>
            </div>

            {/* Entrepreneurship */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                  <TrendingUp size={28} style={{ color: 'var(--primary-color)' }} />
                </div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-color)' }}>Entrepreneurship & Economic Mobility</h2>
              </div>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                <strong>Build Viable Enterprises.</strong> Not every participant's pathway will be traditional employment. Avendris Foundation supports entrepreneurship education to help qualified participants understand what it takes to build viable enterprises. Programming may include business planning, market research, customer discovery, financial literacy, bookkeeping fundamentals, pricing, sales, procurement readiness, compliance, digital commerce, marketing, operations, funding readiness, and sustainability.
              </p>
              <div>
                <h4 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>Measurable Outcomes</h4>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.95rem', color: 'var(--text-light)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem' }}>
                  <li>Business knowledge gained</li><li>Business plans completed</li><li>Enterprises launched</li><li>Revenue/customer milestones</li><li>Mentor engagement</li><li>Procurement readiness</li>
                </ul>
              </div>
            </div>

            {/* Sustainable Agriculture */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                  <Leaf size={28} style={{ color: 'var(--primary-color)' }} />
                </div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-color)' }}>Sustainable Agriculture & Food Systems</h2>
              </div>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                <strong>Food Security Meets Economic Development.</strong> Agriculture can be both a food-security strategy and an economic-development strategy. Through CERI, Avendris Foundation may support educational programs involving sustainable farming, climate-smart agriculture, aquaculture, soil health, food production, agricultural processing education, agribusiness, post-harvest management, agricultural entrepreneurship, resource efficiency, and demonstration farming.
              </p>
              <div>
                <h4 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>Measurable Outcomes</h4>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.95rem', color: 'var(--text-light)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem' }}>
                  <li>Farmers or learners trained</li><li>Production knowledge gained</li><li>Productivity improvements</li><li>Agribusiness ventures supported</li><li>Food-security indicators</li><li>Post-harvest loss reduction</li>
                </ul>
              </div>
            </div>

            {/* Manufacturing & Technical Education */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                  <Cpu size={28} style={{ color: 'var(--primary-color)' }} />
                </div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-color)' }}>Manufacturing & Technical Education</h2>
              </div>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                <strong>Learn How Things Are Made, Maintained, and Improved.</strong> Modern economies require people who understand how things are made, maintained, processed, repaired, and improved. Avendris Foundation supports education and workforce pathways involving manufacturing fundamentals, equipment operation, maintenance awareness, industrial safety, processing systems, automation awareness, production workflows, entrepreneurship, and technical career exploration.
              </p>
              <div>
                <h4 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>Measurable Outcomes</h4>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.95rem', color: 'var(--text-light)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem' }}>
                  <li>Participants trained</li><li>Industry-recognized skills</li><li>Employer partnerships</li><li>Work-based learning</li><li>Technical projects completed</li><li>Employment outcomes</li>
                </ul>
              </div>
            </div>

            {/* Environmental Sustainability */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                  <Recycle size={28} style={{ color: 'var(--primary-color)' }} />
                </div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-color)' }}>Environmental Sustainability & Circular Economy</h2>
              </div>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                <strong>Turn Environmental Challenges into Learning and Opportunity.</strong> Environmental challenges can also become opportunities for education, workforce development, entrepreneurship, and community improvement. Avendris Foundation may provide education and demonstrations related to waste reduction, recycling, resource recovery, sustainable agriculture, renewable systems, water stewardship, circular production, environmental awareness, climate resilience, and sustainable enterprise development.
              </p>
              <div>
                <h4 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>Measurable Outcomes</h4>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.95rem', color: 'var(--text-light)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem' }}>
                  <li>Participants trained</li><li>Resource-recovery projects</li><li>Environmental literacy gains</li><li>Green workforce pathways</li><li>Community sustainability</li><li>Partnerships established</li>
                </ul>
              </div>
            </div>

            {/* Public Health & Community Education */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                  <HeartPulse size={28} style={{ color: 'var(--primary-color)' }} />
                </div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-color)' }}>Public Health & Community Education</h2>
              </div>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                <strong>Health Literacy Supports Economic Participation.</strong> Healthy communities are better positioned to learn, work, build businesses, and participate fully in economic life. Avendris Foundation may support nonclinical public-health education involving prevention awareness, health literacy, community wellness, sanitation awareness, clean-water education, healthcare workforce pathways, and connections to appropriate community resources.
              </p>
              <div>
                <h4 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>Measurable Outcomes</h4>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.95rem', color: 'var(--text-light)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem' }}>
                  <li>People reached</li><li>Education sessions delivered</li><li>Knowledge gains</li><li>Referral connections</li><li>Healthcare workforce</li><li>Community partner engagement</li>
                </ul>
              </div>
            </div>

            {/* Youth Skills & Economic Opportunity */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '50%' }}>
                  <Users size={28} style={{ color: 'var(--primary-color)' }} />
                </div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-color)' }}>Youth Skills & Economic Opportunity</h2>
              </div>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                <strong>Practical Pathways for the Next Generation.</strong> Young people need more than inspiration. They need exposure, skills, mentors, practical experiences, and pathways. Avendris Foundation may support career exploration, STEM exposure, entrepreneurship, financial literacy, technical skills, agriculture education, manufacturing exposure, mentorship, leadership development, digital literacy, internships, and workforce preparation.
              </p>
              <div>
                <h4 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>Measurable Outcomes</h4>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.95rem', color: 'var(--text-light)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem' }}>
                  <li>Youth served</li><li>Program completion</li><li>Career exposure</li><li>Mentor matches</li><li>Internships/learning</li><li>Skills gained</li>
                </ul>
              </div>
            </div>

          </div>
          
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
             <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>Learn where these programs operate:</p>
             <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/united-states" className="btn btn-primary">United States</Link>
                <Link to="/global-liberia" className="btn btn-primary">Liberia & Global</Link>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
