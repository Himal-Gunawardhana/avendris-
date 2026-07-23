import { useState } from 'react';
import { Helmet } from 'react-helmet-async';

const faqs = [
  {
    question: "What is Avendris Foundation?",
    answer: "Avendris Foundation is a U.S.-based nonprofit organization focused on workforce development, sustainable agriculture, entrepreneurship, manufacturing education, public health awareness, clean water education, environmental sustainability, youth empowerment, and community economic development."
  },
  {
    question: "Where does Avendris Foundation work?",
    answer: "The organization is developing programs in the United States and Liberia, with future mission-aligned partnerships possible in other underserved African communities."
  },
  {
    question: "Is Avendris Foundation a grantmaking foundation?",
    answer: "No. Avendris Foundation is primarily an operating nonprofit that designs and delivers public-benefit programs. It should not be described as a grantmaking organization unless the Board later establishes a formal and legally compliant grantmaking program."
  },
  {
    question: "Who can participate in programs?",
    answer: "Eligibility varies by program. Priority populations may include youth, women, immigrants, refugees, unemployed graduates, farmers, entrepreneurs, rural communities, and other underserved groups."
  },
  {
    question: "Does a course guarantee a job or license?",
    answer: "No. Courses and certificates document participation or learning. They do not guarantee employment, professional licensure, accreditation, financing, or business success."
  },
  {
    question: "How is the organization governed?",
    answer: "A Board of Directors provides fiduciary and strategic oversight. The organization uses conflict-of-interest, financial-control, procurement, documentation, and reporting policies."
  },
  {
    question: "Can businesses partner with Avendris Foundation?",
    answer: "Yes, when the relationship supports a charitable purpose, uses written terms, provides fair value, protects participants, and does not create prohibited private benefit."
  },
  {
    question: "How are Liberia programs supervised?",
    answer: "Liberia activities must operate under written authority, approved budgets, financial controls, program reporting, equipment records, anti-corruption safeguards, and oversight by the U.S. Board."
  },
  {
    question: "How can I volunteer or partner?",
    answer: "Contact admin@avedrisfoundation.com with your background, organization, area of interest, and proposed contribution."
  },
  {
    question: "How can I support the mission?",
    answer: "You may donate, volunteer, provide technical expertise, sponsor a program, host training, refer participants, or develop a mission-aligned partnership."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleOpen = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      <Helmet>
        <title>FAQ - Avendris Foundation</title>
        <meta name="description" content="Frequently Asked Questions about Avendris Foundation's programs, governance, and operations." />
      </Helmet>
      
      {/* Hero Section */}
      <section className="section" style={{ background: '#05101a', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', background: 'linear-gradient(135deg, var(--secondary-light) 0%, var(--accent-color) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Frequently Asked Questions
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7' }}>
            Learn more about our operations, eligibility, governance, and partnerships.
          </p>
        </div>
      </section>

      {/* Accordion */}
      <section className="section section-bg-light" style={{ padding: '5rem 0', minHeight: '50vh' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                style={{ 
                  background: 'white', 
                  borderRadius: '12px', 
                  border: '1px solid var(--border-light)', 
                  boxShadow: 'var(--shadow-sm)',
                  overflow: 'hidden'
                }}
              >
                <button 
                  onClick={() => toggleOpen(index)}
                  style={{
                    width: '100%',
                    padding: '1.5rem',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    fontSize: '1.15rem',
                    fontWeight: '600',
                    color: 'var(--primary-color)'
                  }}
                >
                  {faq.question}
                  <span style={{ fontSize: '1.5rem', transition: 'transform 0.3s ease', transform: openIndex === index ? 'rotate(180deg)' : 'none' }}>
                    ▼
                  </span>
                </button>
                {openIndex === index && (
                  <div style={{ padding: '0 1.5rem 1.5rem', color: 'var(--text-main)', lineHeight: '1.7', fontSize: '1.1rem' }}>
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default FAQ;
