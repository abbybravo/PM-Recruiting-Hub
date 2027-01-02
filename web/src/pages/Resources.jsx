
import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  FileText,
  MessageCircle,
  Search,
  Sparkles,
} from 'lucide-react'
import './Resources.css'

const resourceSections = [
  {
    id: 'networking',
    number: '01',
    title: 'Networking',
    description: 'Build connections with outreach templates, follow-ups, and coffee chat guidance.',
    detail: 'Templates organized by who you are contacting and where you are reaching out.',
    icon: MessageCircle,
  },
  {
    id: 'resume',
    number: '02',
    title: 'Resume & Cover Letter',
    description: 'Create application materials that communicate your impact and potential.',
    detail: 'Resume templates, cover letter guidance, and PM-focused examples.',
    icon: FileText,
  },
  {
    id: 'interviews',
    number: '03',
    title: 'Interview Preparation',
    description: 'Practice the questions, frameworks, and skills used in product interviews.',
    detail: 'Product sense, execution, strategy, behavioral, and technical preparation.',
    icon: BriefcaseBusiness,
  },
  {
    id: 'faq',
    number: '04',
    title: 'Frequently Asked Questions',
    description: 'Find answers to common questions about breaking into product and recruiting.',
    detail: 'A searchable knowledge base for your product career journey.',
    icon: BookOpen,
  },
]

const faqs = [
  {
    category: 'Breaking into PM',
    question: 'What does a PM intern actually do?',
    answer: 'Day-to-day responsibilities vary by company and team, but common activities include talking to users and synthesizing feedback, writing product requirement documents or feature specifications, working with engineering and design, analyzing usage data, and presenting recommendations. Most internships give you ownership of a well-scoped project rather than responsibility for an entire product.',
  },
  {
    category: 'Breaking into PM',
    question: 'How do I get PM experience as an engineering student?',
    answer: 'You do not need a PM title to build relevant experience. Lead a technical project end-to-end, take on product-adjacent responsibilities in student organizations, build something with real users, and seek cross-functional exposure during internships. Focus on being able to explain a decision you made, a tradeoff you considered, and an outcome you drove.',
  },
  {
    category: 'Breaking into PM',
    question: 'Do I need a CS or business degree?',
    answer: 'No single degree is required. Engineering and computer science backgrounds can demonstrate technical fluency; business backgrounds can demonstrate market and strategy skills; and design, humanities, and social science backgrounds can bring valuable user empathy and communication skills. What matters is demonstrating structured problem-solving, technical literacy, user empathy, and the ability to influence without direct authority.',
  },
  {
    category: 'Applications & Recruiting',
    question: 'When should I apply for PM internships?',
    answer: 'Many internships for the following summer open between August and November, although some open earlier. APM programs often recruit in a similar window, while new-grad opportunities vary by company. Apply early when possible because some employers review applications on a rolling basis. Always check the individual company posting for its actual timeline.',
  },
  {
    category: 'Applications & Recruiting',
    question: 'How should I prepare before applications open?',
    answer: 'Prepare an updated resume, identify projects and experiences that demonstrate product skills, research companies and teams, build relationships with people in the industry, and practice explaining your impact. Keep a tracker of applications, deadlines, and follow-ups.',
  },
  {
    category: 'Resume & Experience',
    question: 'What makes a strong PM resume?',
    answer: 'Strong PM resumes emphasize ownership, measurable impact, and decision-making. Show how you identified a problem, made a decision, worked with others, and produced an outcome. Include relevant technical, business, leadership, and independent project experience.',
  },
  {
    category: 'Interviews',
    question: 'What types of questions are asked in PM interviews?',
    answer: 'Common categories include product sense, product execution, analytical thinking, strategy, prioritization, behavioral questions, and technical discussions. The exact interview format varies by company, role, and team. Check the company profile for company-specific information and reported candidate experiences.',
  },
]


const interviewTopics = [
  {
    id: 'product-sense',
    title: 'Product Sense',
    description: 'Understand users, identify meaningful problems, and develop product ideas.',
    evaluates: 'User empathy, creativity, problem identification, product intuition, and prioritization.',
    approach: 'Start by clarifying the goal and target audience. Identify user pain points, prioritize one, propose a solution, and explain how you would measure success.',
    questions: [
      {
        question: 'How would you improve a product you use every day?',
        focus: 'Product improvement',
      },
      {
        question: 'Design a product for an underserved user group.',
        focus: 'Product design',
      },
      {
        question: 'How would you improve the onboarding experience for a new user?',
        focus: 'User experience',
      },
    ],
  },
  {
    id: 'execution',
    title: 'Product Execution',
    description: 'Make decisions, prioritize features, and deliver measurable product outcomes.',
    evaluates: 'Prioritization, decision-making, metrics, structured problem-solving, and execution.',
    approach: 'Clarify the objective, identify constraints, define success metrics, compare options, and explain your recommendation.',
    questions: [
      {
        question: 'How would you prioritize competing feature requests?',
        focus: 'Prioritization',
      },
      {
        question: 'A product metric dropped. How would you investigate?',
        focus: 'Problem-solving',
      },
      {
        question: 'You have limited engineering resources. How do you decide what to build?',
        focus: 'Resource allocation',
      },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics & Metrics',
    description: 'Use data to understand product performance and make informed decisions.',
    evaluates: 'Quantitative reasoning, metric selection, analytical thinking, and interpretation.',
    approach: 'Define the business or user goal first. Select a primary metric, consider supporting and guardrail metrics, segment the data, and explain what you would investigate next.',
    questions: [
      {
        question: 'How would you measure the success of a new feature?',
        focus: 'Success metrics',
      },
      {
        question: 'Daily active users increased, but retention declined. What might be happening?',
        focus: 'Metric interpretation',
      },
      {
        question: 'How would you determine whether a product experiment was successful?',
        focus: 'Experimentation',
      },
    ],
  },
  {
    id: 'strategy',
    title: 'Product Strategy',
    description: 'Evaluate markets, competition, business models, and long-term direction.',
    evaluates: 'Market understanding, strategic thinking, business judgment, and tradeoff analysis.',
    approach: "Define the company's objective, assess users and market conditions, evaluate alternatives, and make a recommendation with clear tradeoffs.",
    questions: [
      {
        question: 'Should a company expand into a new market?',
        focus: 'Market expansion',
      },
      {
        question: 'How would you evaluate a competitor entering your market?',
        focus: 'Competitive strategy',
      },
      {
        question: 'A product is growing quickly but losing money. What would you recommend?',
        focus: 'Business judgment',
      },
    ],
  },
  {
    id: 'behavioral',
    title: 'Behavioral & Leadership',
    description: 'Show how you collaborate, influence others, navigate challenges, and take ownership.',
    evaluates: 'Communication, leadership, conflict resolution, adaptability, and accountability.',
    approach: 'Use a clear story structure: Situation, Task, Action, Result, and Reflection. Focus especially on your own decisions and contributions.',
    questions: [
      {
        question: 'Tell me about a time you influenced someone without authority.',
        focus: 'Influence',
      },
      {
        question: 'Describe a project that did not go as planned.',
        focus: 'Adaptability',
      },
      {
        question: 'Tell me about a disagreement with a teammate and how you handled it.',
        focus: 'Conflict resolution',
      },
    ],
  },
  {
    id: 'technical-program',
    title: 'Technical & Program Management',
    description: 'Navigate technical tradeoffs, cross-functional dependencies, risks, and delivery.',
    evaluates: 'Technical fluency, systems thinking, risk management, communication, and execution.',
    approach: 'Clarify requirements and constraints, break the work into dependencies, identify risks and owners, establish milestones, and communicate tradeoffs.',
    questions: [
      {
        question: 'How would you manage a project with changing requirements?',
        focus: 'Change management',
      },
      {
        question: 'How do you communicate a technical risk to nontechnical stakeholders?',
        focus: 'Stakeholder communication',
      },
      {
        question: 'A critical dependency is delayed. How would you get the project back on track?',
        focus: 'Risk and dependency management',
      },
    ],
  },
]



const networkingTemplates = {
  audiences: [
    { value: 'recruiter', label: 'Recruiter' },
    { value: 'alumni', label: 'University alumni' },
    { value: 'pm', label: 'Product manager' },
    { value: 'hiring-manager', label: 'Hiring manager' },
    { value: 'peer', label: 'Fellow student or peer' },
  ],
  purposes: [
    { value: 'introduction', label: 'Introduce myself' },
    { value: 'coffee-chat', label: 'Request a coffee chat' },
    { value: 'follow-up', label: 'Follow up' },
    { value: 'thank-you', label: 'Say thank you' },
    { value: 'referral', label: 'Ask about a referral' },
  ],
  platforms: [
    { value: 'linkedin-connection', label: 'LinkedIn connection note' },
    { value: 'linkedin-message', label: 'LinkedIn message' },
    { value: 'email', label: 'Email' },
  ],
}


/* edit this later */
function buildNetworkingMessage(audience, purpose, platform) {
  const isAlumni = audience === 'alumni'

  const alumniIntroduction =
    "I'm also a [University] alum, and it's great to connect with someone who shares that university background."

  const messages = {
    introduction: `Hi [Name],

I came across your profile and wanted to reach out. I'm currently [brief introduction about yourself] and exploring opportunities in product management.

I'd love to connect and learn more about your experience at [Company]. Thanks for your time!`,

    'coffee-chat': `Hi [Name],

I'm [Your Name], a [year / major / current role] interested in product management. I came across your experience at [Company] and would love to hear more about your journey into product.

Would you be available for a 15–20 minute conversation sometime in the next couple of weeks? I'd love to hear about your experience and any advice you might have.

Thank you!`,

    'follow-up': `Hi [Name],

I wanted to follow up on my previous message regarding [topic / opportunity]. I'm still very interested and would appreciate the opportunity to hear your perspective.

Thank you, and I look forward to hearing from you!`,

    'thank-you': `Hi [Name],

Thank you again for taking the time to speak with me. I really appreciated hearing about your experience and your perspective on [specific topic discussed].

Your advice about [specific takeaway] was especially helpful. I hope we can stay in touch!`,

    referral: `Hi [Name],

I've been learning more about opportunities at [Company], particularly [role / team]. I'd appreciate your perspective on the application process and what the team looks for in candidates.

Would you feel comfortable referring me for the role? I'd be happy to share my resume and any additional information that would be helpful.

Thank you for your time!`,
  }

  const body = messages[purpose]

  if (platform === 'linkedin-connection') {
    return {
      subject: '',
      body: isAlumni
        ? `Hi [Name]! I'm also a [University] alum, currently [brief background] and interested in product management. I'd love to connect and learn about your experience at [Company].`
        : `Hi [Name]! I'm [Your Name], a [brief background] interested in product management. I'd love to connect and learn from your experience at [Company].`,
    }
  }

  // Add the shared university connection to EVERY alumni message.
  const personalizedBody = isAlumni
    ? body.replace('Hi [Name],\n\n', `Hi [Name],\n\n${alumniIntroduction}\n\n`)
    : body

  if (platform === 'email') {
    const subjects = {
      introduction: isAlumni
        ? '[University] Alum | Introduction'
        : 'Introduction | [Your Name]',
      'coffee-chat': isAlumni
        ? '[University] Alum | Coffee Chat Request'
        : 'Coffee Chat Request | [Your Name]',
      'follow-up': 'Following Up | [Topic]',
      'thank-you': 'Thank You | [Your Name]',
      referral: 'Seeking Advice | [Company / Role]',
    }

    return {
      subject: subjects[purpose],
      body: personalizedBody.replace(
        /^Hi \[Name\],\n\n/,
        '',
      ).replace(/\n\n$/, '').replace(/^/, 'Hi [Name],\n\n') +
        '\n\nBest,\n[Your Name]',
    }
  }

  return {
    subject: '',
    body: personalizedBody,
  }
}





function Resources() {
  const [expandedInterviewQuestion, setExpandedInterviewQuestion] = useState(null)
  const [activeSection, setActiveSection] = useState('overview')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All questions')
  const [expandedFaq, setExpandedFaq] = useState(null)

  const [networkingAudience, setNetworkingAudience] = useState('recruiter')
  const [networkingPurpose, setNetworkingPurpose] = useState('introduction')
  const [networkingPlatform, setNetworkingPlatform] = useState('linkedin-message')
  const [copyStatus, setCopyStatus] = useState('')

  const networkingMessage = buildNetworkingMessage(
    networkingAudience,
    networkingPurpose,
    networkingPlatform,
  )

  const categories = useMemo(
    () => ['All questions', ...new Set(faqs.map((faq) => faq.category))],
    [],
  )

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesCategory =
        category === 'All questions' || faq.category === category

      const matchesSearch =
        `${faq.question} ${faq.answer} ${faq.category}`
          .toLowerCase()
          .includes(search.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [category, search])

  const selected = resourceSections.find(
    (section) => section.id === activeSection,
  )
  

  return (
    <main className="resources-page">
      {activeSection === 'overview' ? (
        <>
          <section className="resources-hero">
            <div className="resources-eyebrow">
              <span />
              THE PMRH TOOLKIT
            </div>

            <h1>
              Build your skills.
              <br />
              <span>Make your move.</span>
            </h1>

            <p>
              Practical resources to help you build connections, strengthen
              your applications, and prepare for your next opportunity.
            </p>

            <div className="resources-hero-note">
              <Sparkles size={17} />
              Your product career toolkit, all in one place.
            </div>
          </section>

          <section className="resources-directory">
            <div className="resources-section-heading">
              <div>
                <span className="resources-eyebrow">EXPLORE THE TOOLKIT</span>
                <h2>Where do you want to start?</h2>
              </div>
              <span className="resources-count">04 COLLECTIONS</span>
            </div>

            <div className="resources-grid">
              {resourceSections.map((section) => {
                const Icon = section.icon

                return (
                  <button
                    className={`resource-card resource-card-${section.id}`}
                    key={section.id}
                    onClick={() => {
                      setActiveSection(section.id)
                      setSearch('')
                      setCategory('All questions')
                      setExpandedFaq(null)
                    }}
                  >
                    <div className="resource-card-top">
                      <span>{section.number} / 04</span>
                      <Icon size={23} strokeWidth={1.5} />
                    </div>

                    <div className="resource-card-content">
                      <h3>{section.title}</h3>
                      <p>{section.description}</p>
                    </div>

                    <div className="resource-card-bottom">
                      <span>EXPLORE RESOURCES</span>
                      <ArrowUpRight size={18} />
                    </div>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="resources-featured">
            <div>
              <span className="resources-eyebrow">A LITTLE GUIDANCE GOES A LONG WAY</span>
              <h2>
                You don't have to
                <br />
                figure it out alone.
              </h2>
              <p>
                Whether you're writing your first outreach message or
                preparing for a final interview, start with the tools
                that help you take the next step.
              </p>
            </div>
            <div className="resources-featured-mark">R.</div>
          </section>
        </>
      ) : (
        <>
          <button
            className="resources-back"
            onClick={() => setActiveSection('overview')}
          >
            <ArrowLeft size={16} />
            All resources
          </button>

          <section className="resources-subpage-heading">
            <span className="resources-eyebrow">
              {selected?.number} / 04 · RESOURCE COLLECTION
            </span>
            <h1>{selected?.title}</h1>
            <p>{selected?.description}</p>
          </section>

          {activeSection === 'faq' && (
            <section className="faq-content">
              <div className="faq-controls">
                <label className="faq-search">
                  <Search size={18} />
                  <input
                    type="search"
                    placeholder="Search questions..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </label>

                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  aria-label="Filter FAQ category"
                >
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="faq-list">
                {filteredFaqs.map((faq, index) => (
                  <article className="faq-item" key={faq.question}>
                    <button
                      className="faq-question"
                      onClick={() =>
                        setExpandedFaq(
                          expandedFaq === index ? null : index,
                        )
                      }
                      aria-expanded={expandedFaq === index}
                    >
                      <span>
                        <small>{faq.category}</small>
                        {faq.question}
                      </span>
                      <span className="faq-toggle">
                        {expandedFaq === index ? '−' : '+'}
                      </span>
                    </button>

                    {expandedFaq === index && (
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </article>
                ))}

                {filteredFaqs.length === 0 && (
                  <div className="faq-empty">
                    <Search size={24} />
                    <h3>No matching questions</h3>
                    <p>Try a different search or category.</p>
                  </div>
                )}
              </div>

              <div className="faq-ask-ai">
                <Sparkles size={22} />
                <div>
                  <h3>Have a more specific question?</h3>
                  <p>
                    Ask AI can help you work through questions that need
                    more context about your goals and experience.
                  </p>
                </div>
              </div>
            </section>
          )}

          
          {activeSection === 'interviews' && (
            <section className="interview-library">
              <div className="interview-intro">
                <div>
                  <span className="resources-eyebrow">PREPARE WITH PURPOSE</span>
                  <h2>Know the question. Understand the thinking.</h2>
                  <p>
                    Explore common product and program management interview
                    categories, understand what interviewers are evaluating,
                    and practice approaching questions with structure.
                  </p>
                </div>
                <BriefcaseBusiness size={42} strokeWidth={1.2} />
              </div>

              <div className="interview-guidance">
                <Sparkles size={21} />
                <div>
                  <strong>Before you start</strong>
                  <p>
                    There isn't one perfect answer to most PM interview questions.
                    Interviewers want to understand how you think, make decisions,
                    communicate, and respond to new information.
                  </p>
                </div>
              </div>

              <div className="interview-library-heading">
                <div>
                  <span className="resources-eyebrow">THE QUESTION LIBRARY</span>
                  <h2>Choose an interview category.</h2>
                </div>
                <span>06 CATEGORIES</span>
              </div>

              <div className="interview-category-list">
                {interviewTopics.map((topic, index) => (
                  <article className="interview-category" key={topic.id}>
                    <div className="interview-category-header">
                      <span className="interview-category-number">
                        0{index + 1}
                      </span>
                      <div>
                        <h3>{topic.title}</h3>
                        <p>{topic.description}</p>
                      </div>
                      <span className="interview-question-count">
                        {topic.questions.length} QUESTIONS
                      </span>
                    </div>

                    <div className="interview-category-details">
                      <div>
                        <span>WHAT INTERVIEWERS EVALUATE</span>
                        <p>{topic.evaluates}</p>
                      </div>
                      <div>
                        <span>HOW TO APPROACH IT</span>
                        <p>{topic.approach}</p>
                      </div>
                    </div>

                    <div className="interview-practice">
                      <span className="interview-practice-label">
                        PRACTICE QUESTIONS
                      </span>

                      {topic.questions.map((item, questionIndex) => {
                        const questionId = `${topic.id}-${questionIndex}`
                        const isExpanded = expandedInterviewQuestion === questionId

                        return (
                          <div className="interview-question" key={questionId}>
                            <button
                              onClick={() =>
                                setExpandedInterviewQuestion(
                                  isExpanded ? null : questionId,
                                )
                              }
                              aria-expanded={isExpanded}
                            >
                              <span>
                                <small>{item.focus}</small>
                                {item.question}
                              </span>
                              <span className="interview-question-toggle">
                                {isExpanded ? '−' : '+'}
                              </span>
                            </button>

                            {isExpanded && (
                              <div className="interview-question-detail">
                                <p>
                                  Think through the problem out loud. Clarify
                                  assumptions, explain your reasoning, and make
                                  your recommendation explicit.
                                </p>
                                <span>There may be multiple valid approaches.</span>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </article>
                ))}
              </div>

              <div className="interview-company-note">
                <div>
                  <span className="resources-eyebrow">TAKE YOUR PREP FURTHER</span>
                  <h3>Preparing for a specific company?</h3>
                  <p>
                    Company profiles will include recruiting timelines, interview
                    formats, and candidate-reported questions and experiences.
                    Those reports will be clearly distinguished from official
                    company information.
                  </p>
                </div>
                <ArrowUpRight size={24} />
              </div>
            </section>
          )}
          
          {activeSection === 'networking' && (
            <section className="networking-builder">
              <div className="networking-intro">
                <div>
                  <span className="resources-eyebrow">MAKE THE FIRST CONNECTION</span>
                  <h2>Good conversations start somewhere.</h2>
                  <p>
                    Choose who you're reaching out to, what you want to accomplish,
                    and where you're sending your message. We'll help you get started.
                  </p>
                </div>
                <MessageCircle size={42} strokeWidth={1.2} />
              </div>

              <div className="networking-workspace">
                <div className="networking-options">
                  <label>
                    <span>01 · WHO ARE YOU CONTACTING?</span>
                    <select
                      value={networkingAudience}
                      onChange={(event) => {
                        setNetworkingAudience(event.target.value)
                        setCopyStatus('')
                      }}
                    >
                      {networkingTemplates.audiences.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    <span>02 · WHAT'S YOUR GOAL?</span>
                    <select
                      value={networkingPurpose}
                      onChange={(event) => {
                        setNetworkingPurpose(event.target.value)
                        setCopyStatus('')
                      }}
                    >
                      {networkingTemplates.purposes.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    <span>03 · WHERE ARE YOU SENDING IT?</span>
                    <select
                      value={networkingPlatform}
                      onChange={(event) => {
                        setNetworkingPlatform(event.target.value)
                        setCopyStatus('')
                      }}
                    >
                      {networkingTemplates.platforms.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="networking-tip">
                    <Sparkles size={18} />
                    <p>
                      <strong>Quick tip</strong>
                      Personalize the placeholders before sending. Mention something
                      specific about the person's experience or work.
                    </p>
                  </div>
                </div>

                <div className="networking-preview">
                  <div className="networking-preview-top">
                    <div>
                      <span className="resources-eyebrow">YOUR MESSAGE</span>
                      <h3>Ready when you are.</h3>
                    </div>
                    <span className="networking-preview-label">
                      {networkingPlatform === 'email'
                        ? 'EMAIL'
                        : networkingPlatform === 'linkedin-connection'
                          ? 'CONNECTION NOTE'
                          : 'LINKEDIN'}
                    </span>
                  </div>

                  {networkingMessage.subject && (
                    <div className="networking-subject">
                      <span>Subject</span>
                      <p>{networkingMessage.subject}</p>
                    </div>
                  )}

                  <textarea
                    className="networking-message"
                    value={networkingMessage.body}
                    readOnly
                    aria-label="Generated networking message"
                  />

                  <div className="networking-preview-bottom">
                    <span>Replace bracketed text with your details.</span>
                    <button
                      onClick={async () => {
                        try {
                          const textToCopy = networkingMessage.subject
                            ? `Subject: ${networkingMessage.subject}\n\n${networkingMessage.body}`
                            : networkingMessage.body

                          await navigator.clipboard.writeText(textToCopy)
                          setCopyStatus('Copied to clipboard!')
                        } catch {
                          setCopyStatus('Copy unavailable. Select and copy the text instead.')
                        }
                      }}
                    >
                      {copyStatus || 'Copy message'}
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}


          
          {activeSection === 'resume' && (
            <section className="resume-toolkit">
              <div className="resume-intro">
                <div>
                  <span className="resources-eyebrow">MAKE YOUR EXPERIENCE COUNT</span>
                  <h2>Your experience is valuable. Make sure your resume shows it.</h2>
                  <p>
                    Learn how to communicate your impact, translate your experience
                    into product-relevant skills, and build application materials
                    that make sense for the role you're pursuing.
                  </p>
                </div>
                <FileText size={42} strokeWidth={1.2} />
              </div>

              <div className="resume-resource-links">
                <a
                  href="https://careerservices.fas.harvard.edu/resources/create-a-strong-resume/"
                  target="_blank"
                  rel="noreferrer"
                  className="resume-resource-card"
                >
                  <span>01 · EXTERNAL RESOURCE</span>
                  <h3>Harvard Resume Guide</h3>
                  <p>Guidance on resume structure, writing, formatting, and cover letters.</p>
                  <strong>EXPLORE GUIDE <ArrowUpRight size={16} /></strong>
                </a>

                <a
                  href="https://careerservices.fas.harvard.edu/resources/category/resume-cv-cover-letter-templates/"
                  target="_blank"
                  rel="noreferrer"
                  className="resume-resource-card"
                >
                  <span>02 · TEMPLATES</span>
                  <h3>Harvard Resume Templates</h3>
                  <p>Browse bullet-point and paragraph templates, plus technology and engineering examples.</p>
                  <strong>VIEW TEMPLATES <ArrowUpRight size={16} /></strong>
                </a>

                <a
                  href="https://careerservices.fas.harvard.edu/channels/create-a-resume-cv-or-cover-letter/posts/"
                  target="_blank"
                  rel="noreferrer"
                  className="resume-resource-card"
                >
                  <span>03 · APPLICATION MATERIALS</span>
                  <h3>Cover Letter Resources</h3>
                  <p>Learn how to communicate your fit for a specific role and organization.</p>
                  <strong>EXPLORE RESOURCES <ArrowUpRight size={16} /></strong>
                </a>
              </div>

              <div className="resume-section-block">
                <div className="resume-block-heading">
                  <span className="resources-eyebrow">01 / RESUME FUNDAMENTALS</span>
                  <h2>What makes a strong PM resume?</h2>
                  <p>
                    Your resume should demonstrate more than what you were assigned.
                    It should show how you think, what you contributed, and what changed
                    because of your work.
                  </p>
                </div>

                <div className="resume-principles">
                  <article>
                    <span>01</span>
                    <h3>Lead with impact</h3>
                    <p>Prioritize outcomes and accomplishments over lists of responsibilities.</p>
                  </article>
                  <article>
                    <span>02</span>
                    <h3>Quantify honestly</h3>
                    <p>Use metrics, scope, frequency, and scale when they genuinely support the story.</p>
                  </article>
                  <article>
                    <span>03</span>
                    <h3>Show ownership</h3>
                    <p>Explain what you drove, improved, organized, analyzed, or delivered.</p>
                  </article>
                  <article>
                    <span>04</span>
                    <h3>Tailor your story</h3>
                    <p>Emphasize the experiences and skills most relevant to the position.</p>
                  </article>
                </div>
              </div>

              <div className="resume-section-block resume-bullet-block">
                <div className="resume-block-heading">
                  <span className="resources-eyebrow">02 / BULLET POINT WORKSHOP</span>
                  <h2>Turn responsibilities into results.</h2>
                  <p>
                    A useful starting structure is action + context + outcome.
                    Not every bullet needs all three in the same order, but the reader
                    should understand your contribution.
                  </p>
                </div>

                <div className="resume-bullet-example">
                  <div className="resume-bullet-weak">
                    <span>LESS EFFECTIVE</span>
                    <p>Responsible for coordinating meetings and tracking project updates.</p>
                  </div>
                  <div className="resume-bullet-strong">
                    <span>MORE IMPACTFUL</span>
                    <p>
                      Coordinated cross-functional project updates and tracked
                      milestones to improve visibility into deliverables and
                      outstanding dependencies.
                    </p>
                  </div>
                </div>

                <div className="resume-formula">
                  <strong>BUILD YOUR BULLET</strong>
                  <div>
                    <span>Action verb</span>
                    <ArrowUpRight size={15} />
                    <span>What you did</span>
                    <ArrowUpRight size={15} />
                    <span>Scope or context</span>
                    <ArrowUpRight size={15} />
                    <span>Result or impact</span>
                  </div>
                  <p>
                    Add a metric when you can support it. Never manufacture a number
                    just to make a bullet look impressive.
                  </p>
                </div>
              </div>

              <div className="resume-section-block">
                <div className="resume-block-heading">
                  <span className="resources-eyebrow">03 / EXPERIENCE BEYOND JOB TITLES</span>
                  <h2>Product skills can come from anywhere.</h2>
                  <p>
                    You don't need a previous PM title to demonstrate product
                    management potential. Consider how your experiences show:
                  </p>
                </div>

                <div className="resume-experience-grid">
                  <article>
                    <h3>Engineering & technical work</h3>
                    <p>Problem-solving, technical fluency, tradeoffs, testing, and execution.</p>
                  </article>
                  <article>
                    <h3>Student organizations</h3>
                    <p>Leadership, stakeholder management, operations, and community building.</p>
                  </article>
                  <article>
                    <h3>Independent projects</h3>
                    <p>User research, prioritization, prototyping, iteration, and product thinking.</p>
                  </article>
                  <article>
                    <h3>Customer-facing work</h3>
                    <p>Customer empathy, requirements gathering, communication, and delivery.</p>
                  </article>
                </div>
              </div>

              <div className="resume-section-block resume-cover-letter">
                <div className="resume-block-heading">
                  <span className="resources-eyebrow">04 / COVER LETTERS</span>
                  <h2>Connect your experience to the opportunity.</h2>
                  <p>
                    A cover letter shouldn't repeat your resume. It should explain
                    why this role, why this organization, and why your experience
                    makes you a compelling candidate.
                  </p>
                </div>

                <div className="cover-letter-structure">
                  <article>
                    <span>01 · OPENING</span>
                    <h3>Why this role?</h3>
                    <p>Identify the position and explain what draws you to the opportunity.</p>
                  </article>
                  <article>
                    <span>02 · YOUR EXPERIENCE</span>
                    <h3>Why you?</h3>
                    <p>Connect one or two relevant experiences to the team's needs.</p>
                  </article>
                  <article>
                    <span>03 · CLOSING</span>
                    <h3>What comes next?</h3>
                    <p>Reinforce your interest and close professionally.</p>
                  </article>
                </div>
              </div>

              <div className="resume-section-block resume-checklist-block">
                <div className="resume-block-heading">
                  <span className="resources-eyebrow">05 / FINAL REVIEW</span>
                  <h2>Before you hit submit.</h2>
                  <p>Use this checklist to review your application materials.</p>
                </div>

                <div className="resume-checklist">
                  {[
                    'My resume is tailored to the position.',
                    'My bullets emphasize outcomes, not just responsibilities.',
                    'My metrics are accurate and defensible.',
                    'My strongest and most relevant experience is easy to find.',
                    'My formatting, dates, and headings are consistent.',
                    'I checked spelling, grammar, and contact information.',
                    'My resume and cover letter tell a consistent story.',
                    'I reviewed the final PDF before submitting.',
                  ].map((item) => (
                    <label key={item}>
                      <input type="checkbox" />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}
    </main>
  )
}

export default Resources
