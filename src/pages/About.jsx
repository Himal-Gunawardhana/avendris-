import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div>
      <Helmet>
        <title>About Us - Avendris Foundation</title>
        <meta name="description" content="Avendris Foundation exists to turn education, training, partnerships, and community knowledge into practical opportunity." />
      </Helmet>

      {/* Hero Section */}
      <section className="section" style={{ background: '#05101a', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', background: 'linear-gradient(135deg, var(--secondary-light) 0%, var(--accent-color) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Built for Public Benefit
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7', marginBottom: '2rem' }}>
            Avendris Foundation exists to turn education, training, partnerships, and community knowledge into practical opportunity.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#story" className="btn btn-primary" style={{ textDecoration: 'none' }}>Read Our Story</a>
            <a href="#leadership" className="btn btn-outline" style={{ textDecoration: 'none', color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>Meet Our Leadership</a>
          </div>
        </div>
      </section>

      {/* About & Approach */}
      <section className="section section-bg-white">
        <div className="container">
          <div className="grid-2" style={{ gap: '4rem' }}>
            <div>
              <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>About Avendris Foundation</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-main)', marginBottom: '1rem' }}>
                Avendris Foundation is a nonprofit organization focused on workforce development, sustainable agriculture, entrepreneurship, manufacturing education, public health awareness, clean water education, environmental sustainability, youth empowerment, and community economic development. The organization is designed to serve public charitable and educational purposes rather than private commercial interests.
              </p>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
                Our approach connects education with immediate community needs. We seek to help participants gain practical knowledge, build confidence, strengthen employability, start or improve responsible enterprises, and contribute to healthier and more resilient communities.
              </p>
            </div>
            <div style={{ background: 'var(--background-light)', padding: '2.5rem', borderRadius: '16px' }}>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>What Makes Our Approach Different</h3>
              <ul style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--text-main)', paddingLeft: '1.2rem', margin: 0 }}>
                <li style={{ marginBottom: '0.8rem' }}>Integrated programs rather than disconnected projects.</li>
                <li style={{ marginBottom: '0.8rem' }}>Practical training that can be applied in communities and workplaces.</li>
                <li style={{ marginBottom: '0.8rem' }}>Local partnerships and community participation.</li>
                <li style={{ marginBottom: '0.8rem' }}>Measurable outcomes and documented public benefit.</li>
                <li style={{ marginBottom: '0.8rem' }}>Strong governance, conflict-of-interest controls, and financial accountability.</li>
                <li>A long-term sustainability strategy that does not depend on a single donor or grant.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section id="story" className="section section-bg-light">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ color: 'var(--primary-color)' }}>Our Story</h2>
          </div>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-main)', marginBottom: '1.5rem' }}>
            Avendris Foundation was created from a simple but difficult reality: education alone does not always lead to employment, stability, or opportunity. Many graduates, immigrants, rural youth, women, and aspiring entrepreneurs have knowledge and ambition but lack access to practical experience, trusted guidance, equipment, networks, and pathways into work.
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-main)', marginBottom: '1.5rem' }}>
            Founder Simon Paye experienced this gap personally. After studying Biomedical Science, he encountered the same challenge faced by many graduates: earning a degree did not automatically create a clear career pathway. He later pursued nursing and built experience in healthcare, public health, operations, entrepreneurship, and community development. Those experiences shaped the belief that education must be connected to practical skills, real community needs, and measurable economic opportunity.
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
            Avendris Foundation therefore brings together workforce development, agriculture, entrepreneurship, public health education, environmental sustainability, and community partnerships. The goal is not to create temporary activity. The goal is to help people build capabilities that remain useful after a specific project or grant ends.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section section-bg-white">
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem', marginBottom: '4rem' }}>
            <div style={{ background: '#05101a', color: 'white', padding: '3rem', borderRadius: '16px' }}>
              <h2 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>Mission</h2>
              <p style={{ fontSize: '1.15rem', lineHeight: '1.7' }}>
                Avendris Foundation exists to advance workforce development, sustainable agriculture, entrepreneurship, manufacturing education, environmental sustainability, clean water awareness, public health education, and economic opportunity in the United States, Liberia, and underserved African communities through education, training, innovation, partnerships, and community-based development programs.
              </p>
            </div>
            <div style={{ background: '#05101a', color: 'white', padding: '3rem', borderRadius: '16px' }}>
              <h2 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>Vision</h2>
              <p style={{ fontSize: '1.15rem', lineHeight: '1.7' }}>
                Avendris Foundation envisions thriving communities where individuals and families have access to practical education, workforce training, entrepreneurship opportunities, sustainable agriculture, healthcare awareness, clean water education, and long-term economic pathways that strengthen families and communities.
              </p>
            </div>
          </div>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ color: 'var(--primary-color)', textAlign: 'center', marginBottom: '2rem' }}>Core Values</h2>
            <div className="grid-2" style={{ gap: '2rem' }}>
              <div>
                <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>Public Benefit</h4>
                <p style={{ color: 'var(--text-muted)' }}>Programs must create a clear and documented benefit for communities and participants.</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>Integrity</h4>
                <p style={{ color: 'var(--text-muted)' }}>Decisions must be honest, transparent, and consistent with nonprofit law and donor restrictions.</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>Opportunity</h4>
                <p style={{ color: 'var(--text-muted)' }}>People deserve practical pathways to develop their abilities and contribute to their communities.</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>Accountability</h4>
                <p style={{ color: 'var(--text-muted)' }}>Programs, finances, partnerships, and outcomes must be documented and reviewed.</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>Local Participation</h4>
                <p style={{ color: 'var(--text-muted)' }}>Communities should help shape the programs intended to serve them.</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>Sustainability</h4>
                <p style={{ color: 'var(--text-muted)' }}>Programs should build long-term capacity rather than dependence.</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>Respect</h4>
                <p style={{ color: 'var(--text-muted)' }}>Participants, partners, staff, volunteers, and communities must be treated with dignity.</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>Innovation With Responsibility</h4>
                <p style={{ color: 'var(--text-muted)' }}>New approaches must be evaluated for safety, legality, affordability, and public value.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Board */}
      <section id="leadership" className="section section-bg-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', marginInline: 'auto' }}>
            <h2 style={{ color: 'var(--primary-color)' }}>Board of Directors</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
              The Board of Directors provides fiduciary, strategic, and legal oversight. Board service is a responsibility to the organization and the public, not an ownership interest or personal benefit.
            </p>
          </div>
          
          <div className="grid-2" style={{ gap: '3rem', marginBottom: '4rem' }}>
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ marginBottom: '0.2rem', color: 'var(--text-main)' }}>Simon Paye</h3>
              <p style={{ color: 'var(--secondary-color)', fontWeight: '600', marginBottom: '0.5rem' }}>Founder, Board Chair & Executive Director</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Location: United States</p>
              <p style={{ color: 'var(--text-main)', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                Simon Paye is the Founder, Board Chair, and Executive Director of Avendris Foundation. Originally from Liberia, he immigrated to the United States in 2008. His educational and professional journey spans biomedical science, nursing, public health, healthcare operations, entrepreneurship, regulatory compliance, workforce development, and community-based planning.
              </p>
              <p style={{ color: 'var(--text-main)', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                He founded Avendris Foundation to help address barriers faced by unemployed graduates, immigrants, refugees, women, youth, rural communities, and aspiring entrepreneurs. As Executive Director, Simon is responsible for implementing Board-approved strategy, subject to independent oversight and conflict-of-interest requirements.
              </p>
              <div style={{ background: 'rgba(230,157,69,0.1)', padding: '1.5rem', borderRadius: '8px', borderLeft: '4px solid var(--accent-color)' }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Founder Governance Statement</h4>
                <p style={{ fontSize: '0.95rem', margin: 0, color: 'var(--text-muted)' }}>Avendris Foundation is not owned by its founder. Its assets must remain dedicated to charitable and educational purposes. The Founder and Executive Director may not use the organization to enrich himself, family members, related companies, or other insiders. Any transaction involving an affiliated person or company must serve a documented charitable purpose, use fair-market terms, receive independent Board review and approval, and comply with the organization's conflict-of-interest and procurement policies.</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ background: 'white', padding: '2rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                <h3 style={{ marginBottom: '0.2rem', color: 'var(--text-main)' }}>Farsina Princess Farmah</h3>
                <p style={{ color: 'var(--secondary-color)', fontWeight: '600', marginBottom: '0.5rem' }}>Director of Community Development & Women's Empowerment</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Location: Liberia</p>
                <p style={{ color: 'var(--text-main)', margin: 0 }}>Guides community engagement, women's leadership, grassroots partnerships, inclusion, and community-responsive program design.</p>
              </div>
              
              <div style={{ background: 'white', padding: '2rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                <h3 style={{ marginBottom: '0.2rem', color: 'var(--text-main)' }}>Josephus T. Wehyee</h3>
                <p style={{ color: 'var(--secondary-color)', fontWeight: '600', marginBottom: '0.5rem' }}>Director of Agriculture & Sustainability</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Location: Liberia</p>
                <p style={{ color: 'var(--text-main)', margin: 0 }}>Supports agriculture, food security, climate-smart farming, sustainability, and rural-development strategy.</p>
              </div>

              <div style={{ background: 'white', padding: '2rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                <h3 style={{ marginBottom: '0.2rem', color: 'var(--text-main)' }}>Daikai Yorwatei</h3>
                <p style={{ color: 'var(--secondary-color)', fontWeight: '600', marginBottom: '0.5rem' }}>Director of Government & Community Partnerships</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Location: Liberia</p>
                <p style={{ color: 'var(--text-main)', margin: 0 }}>Supports government relations, stakeholder coordination, public administration, and community partnership development.</p>
              </div>
            </div>
          </div>
          
          <div className="grid-2" style={{ gap: '3rem' }}>
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Advisory Council</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Advisors provide non-fiduciary expertise and recommendations. Advisors do not exercise Board authority unless they are separately elected as voting directors.</p>
              
              <h4 style={{ marginBottom: '0.2rem', color: 'var(--text-main)', fontSize: '1.2rem' }}>Cyrus B. Bartuah</h4>
              <p style={{ color: 'var(--secondary-color)', fontWeight: '600', marginBottom: '1rem' }}>Senior Advisor, Liberia Operations</p>
              <p style={{ color: 'var(--text-main)', margin: 0, lineHeight: '1.7' }}>Cyrus B. Bartuah advises on operational planning, local coordination, stakeholder engagement, and program implementation in Liberia. His advisory role is subject to written scope, confidentiality requirements, conflict-of-interest standards, and Board-approved authority limits.</p>
            </div>
            
            <div style={{ background: 'var(--primary-light)', padding: '2.5rem', borderRadius: '16px', color: 'white' }}>
              <h3 style={{ color: 'white', marginBottom: '1.5rem' }}>Board Development Priorities</h3>
              <p style={{ color: 'rgba(255,255,255,0.9)', margin: 0, lineHeight: '1.8' }}>
                To strengthen independence and technical oversight, Avendris Foundation should continue recruiting directors with expertise in nonprofit governance, accounting or audit, law and compliance, healthcare, workforce development, education, fundraising, agriculture, international development, and economic development. Final appointments should be documented through formal Board action.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Governance & Accountability */}
      <section className="section section-bg-white">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', marginInline: 'auto' }}>
            <h2 style={{ color: 'var(--primary-color)', fontSize: '2.5rem', marginBottom: '1rem' }}>Governance and Accountability</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>
              Independent Oversight. Responsible Stewardship. <br />
              Strong governance protects the mission, participants, donors, partners, and the public.
            </p>
          </div>
          
          <div className="grid-2" style={{ gap: '3rem' }}>
            <div>
              <h3 style={{ color: 'var(--secondary-color)', marginBottom: '1.5rem' }}>Governance Commitments</h3>
              <ul style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--text-main)', paddingLeft: '1.2rem', margin: 0 }}>
                <li style={{ marginBottom: '0.5rem' }}>Independent Board oversight and documented Board decisions.</li>
                <li style={{ marginBottom: '0.5rem' }}>Annual conflict-of-interest disclosures and recusal procedures.</li>
                <li style={{ marginBottom: '0.5rem' }}>Written procurement, reimbursement, financial-control, whistleblower, document-retention, and gift-acceptance policies.</li>
                <li style={{ marginBottom: '0.5rem' }}>Board review of budgets, financial statements, major contracts, executive compensation, and related-party transactions.</li>
                <li style={{ marginBottom: '0.5rem' }}>Segregation of financial duties appropriate to organizational size.</li>
                <li style={{ marginBottom: '0.5rem' }}>Restricted-fund tracking and grant-compliance systems.</li>
                <li style={{ marginBottom: '0.5rem' }}>Written agreements for partnerships, vendors, equipment use, international activities, and data handling.</li>
                <li>Timely reporting to government agencies, funders, donors, and the Board.</li>
              </ul>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ background: 'var(--background-light)', padding: '2rem', borderRadius: '16px' }}>
                <h4 style={{ color: 'var(--text-main)', marginBottom: '1rem' }}>Related-Party Transactions</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0, lineHeight: '1.7' }}>
                  Any relationship involving KareKrest Management, AuroraGreens, a founder-related company, a Board member, an officer, an employee, or a family member must be evaluated under the conflict-of-interest policy. The transaction must serve a public charitable purpose, be supported by written documentation, use fair-market pricing, avoid excessive benefit, and be approved by disinterested Board members.
                </p>
              </div>
              <div style={{ background: 'var(--background-light)', padding: '2rem', borderRadius: '16px' }}>
                <h4 style={{ color: 'var(--text-main)', marginBottom: '1rem' }}>International Accountability</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0, lineHeight: '1.7' }}>
                  Programs in Liberia or other countries must remain subject to U.S. Board oversight, written budgets, anti-corruption controls, sanctions screening where appropriate, documented expenditures, bank and cash controls, vendor due diligence, inventory records, program reports, and verification that funds and equipment are used exclusively for approved charitable purposes.
                </p>
              </div>
            </div>
          </div>
          
          <div style={{ marginTop: '4rem', background: '#05101a', color: 'white', padding: '3rem', borderRadius: '16px' }}>
            <h3 style={{ color: 'var(--accent-color)', marginBottom: '2rem', textAlign: 'center' }}>Transparency Documents</h3>
            <div className="grid-2" style={{ gap: '1rem' }}>
              <ul style={{ lineHeight: '2', paddingLeft: '2rem', margin: 0, color: 'rgba(255,255,255,0.9)' }}>
                <li>Articles of Incorporation and Bylaws</li>
                <li>Conflict-of-Interest Policy</li>
                <li>Board-approved annual budget</li>
                <li>Annual reports and impact summaries</li>
              </ul>
              <ul style={{ lineHeight: '2', paddingLeft: '2rem', margin: 0, color: 'rgba(255,255,255,0.9)' }}>
                <li>IRS determination letter when issued</li>
                <li>Form 990 filings when required and available</li>
                <li>Audited or independently reviewed financial statements when required</li>
                <li>Whistleblower and document-retention policies</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
