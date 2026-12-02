import { useState } from 'react';
import { Code2, BookOpen, Mail, Linkedin, Github, FileText, ChevronDown, Briefcase, ExternalLink } from 'lucide-react';
import './App.css';
import MongoDB from './assets/MongoDB.png'
import Symbotic from './assets/Symbotic.png'
import UKG from './assets/UKG.png';
import Microsoft from './assets/Microsoft.png';
import UMass from './assets/UMass.png';
import resumePdf from './assets/resume.pdf';
import RLpaper from './assets/rl pick and place paper.pdf';

const tabs = [
  { id: 'about', icon: <BookOpen size={16} />, label: 'About' },
  { id: 'experience', icon: <Briefcase size={16} />, label: 'Experience' },
  { id: 'projects', icon: <Code2 size={16} />, label: 'Projects' },
];

const projects = [
  {
    name: 'AOC 2026',
    description: "Advent of Code 2026 Challenge.",
    tech: ['Python', 'Rust'],
    url: 'https://github.com/neha-kotturu/aoc26',
    category: 'Programming Challenges',
  },
  {
    name: 'Security Risks in the Reuse of Agent Skills',
    description: "MSR 2027 Mining Challenge using GitSkills dataset.",
    tech: ['Python', 'YARA'],
    url: 'https://github.com/neha-kotturu/msr-challenge',
    category: 'Research',
  },
  {
    name: 'Reinforcement Learning for Robotic Object Grasping and Placement',
    description: 'RL agent to master robotic grasping and object manipulation across diverse 3D shapes.',
    tech: ['Python'],
    url: RLpaper,
    category: 'Research',
  },
  {
    name: 'AOC 2025',
    description: "Advent of Code 2025 Challenge.",
    tech: ['Python'],
    url: 'https://github.com/neha-kotturu/aoc25',
    category: 'Programming Challenges',
  },
  {
    name: 'Cavemanomics',
    description: 'Full-stack bartering site where users can trade items.',
    tech: ['React.js', 'Express.js', 'PostgreSQL', 'Supabase'],
    url: 'https://github.com/neha-kotturu/cavemanomics',
    category: 'Web App',
  },
  {
    name: 'Squaredle Player',
    description: 'Automated solver for the Squaredle game using web scraping and browser automation.',
    tech: ['Python', 'Selenium', 'BeautifulSoup'],
    url: "https://github.com/neha-kotturu/squaredle-player",
    category: 'Automation',
  },
  {
    name: 'News Classification AI',
    description: 'Fine-tuned ML models for categorizing news headlines and content.',
    tech: ['Python', 'LLMs', 'Microsoft Copilot'],
    url: "https://github.com/AI-Studio-News-Copilot/microsoft-news-copilot",
    category: 'AI/ML',
  },
  {
    name: 'Witchistry',
    description: 'Chemistry-based 3D game where players forage for plants and complete chemistry challenges.',
    tech: ['C#', 'Unity', 'ConvAI'],
    url: "https://github.com/neha-kotturu/witchistry",
    category: 'Game Dev',
  },
];

const experiences = [
  {
    company: "MongoDB",
    role: "SWE Intern",
    period: "Jun 2026 - Aug 2026",
    description: [
      "Worked on search infrastructure in mongot, adding OpenTelemetry tracing across $search and $vectorSearch execution paths to investigate query latency.",
      "Developed a Double Metaphone analyzer for phonetic search matching, allowing queries to match terms based on pronunciation rather than exact spelling.",
      "Built performance-testing tooling to standardize index state and automate regression detection."
    ],
    logo: MongoDB,
  },
  {
    company: "Symbotic",
    role: "Co-op",
    period: "Jan 2026 - May 2026",
    description: [
      "Worked on Breakpack and Symmicro, debugging distributed service failures and restoring automated bot recovery workflows.",
      "Built an orchestration tool consolidating four local services into one workflow, reducing setup and execution time by 92%.",
      "Helped design the initial architecture and integration contracts for a new tote-planning module."
    ],
    logo: Symbotic,
  },
  {
    company: "UKG",
    role: "SWE Intern",
    period: "May 2025 - Aug 2025",
    description: [
      "Expanded a Terraform-based observability platform, increasing critical microservice monitoring coverage by 65%.",
      "Configured global GCP load balancers for multi-region traffic distribution, reducing regional failover time by 30%.",
      "Developed DNS-based tenant routing to direct customers to isolated application pods, reducing misrouted traffic by 40%."
    ],
    logo: UKG
  },
  {
    company: "Microsoft",
    role: "AI Studio Intern",
    period: "Sept 2024 - Dec 2024",
    description: [
      "Experimented with text classification models and LLMs to categorize news content with over 97% accuracy.",
      "Built a custom Microsoft Copilot agent for interactive news summarization and classification."
    ],
    logo: Microsoft
  },
  {
    company: "UMass IT Salesforce",
    role: "Salesforce Intern",
    period: "May 2024 - May 2025",
    description: [
      "Developed custom Salesforce Flows and Apex classes to automate business processes and data integrations.",
      "Built FormAssembly forms for university departments and resolved 300+ support requests from faculty and staff."
    ],
    logo: UMass
  },
  {
    company: "UMass IT ESD",
    role: "Enterprise Applications Support Intern",
    period: "Feb 2024 - May 2024",
    description: [
      "Performed regression testing across 140+ SPIRE features following software updates.",
      "Improved internal documentation through 20+ new KnowledgeBase articles, 200+ revisions, and instructional videos."
    ],
    logo: UMass
  },
  {
    company: "UMass IT Service Desk",
    role: "Student Consultant I",
    period: "Oct 2023 - May 2024",
    description: [
      "Provided technical support to students, faculty, and alumni through in-person assistance, ServiceNow, and Bomgar.",
      "Handled 250+ support tickets involving hardware, software, and account-related issues."
    ],
    logo: UMass
  }
];

export default function App() {
  const [tab, setTab] = useState('about');
  const [expandedExp, setExpandedExp] = useState(null);

  const toggleExpand = (index) => {
    setExpandedExp(expandedExp === index ? null : index);
  };

  return (
    <main className="container">
      <div className="header-section">
        <h1 className="title">
          Hi, I'm Neha.
        </h1>

        <p className="subtitle">
          MSCS @ UMass Amherst · Incoming SWE 2 @ MongoDB
        </p>

        <nav className="tabs" aria-label="Portfolio sections">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-current={tab === t.id ? 'page' : undefined}
              className={tab === t.id ? 'active' : ''}
              onClick={() => setTab(t.id)}>
              {t.icon} {t.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="content-section">
        {tab === 'about' && (
          <section className="about">
            <div className="about-content">
              <div className="about-text">
                <section className="about-section">
                  <h3>Education</h3>
                  <p>MS in Computer Science with AI Concentration (current), UMass Amherst</p>
                  <p>BS in Computer Science, minor in Mathematics, UMass Amherst</p>
                </section>

                <section className="about-section">
                  <h3>Skills</h3>
                  <div className="skills-grid">
                    <div className="skill-category">
                      <h4>Languages</h4>
                      <div className="skill-blocks">
                        {['Python', 'Java', 'C#', 'C', 'JavaScript', 'TypeScript'].map((skill) => (
                          <span key={skill} className="skill-block">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="skill-category">
                      <h4>Web & Application Development</h4>
                      <div className="skill-blocks">
                        {['HTML/CSS', 'React.js', 'Next.js', 'Express.js', 'Tailwind CSS', 'REST APIs', 'Microservices'].map((skill) => (
                          <span key={skill} className="skill-block">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="skill-category">
                      <h4>Tools</h4>
                      <div className="skill-blocks">
                        {['Terraform', 'Datadog', 'Salesforce', 'Google Cloud Platform', 'RabbitMQ', 'Microsoft SSMS', 'OpenTelemetry'].map((skill) => (
                          <span key={skill} className="skill-block">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="skill-category">
                      <h4>AI/ML</h4>
                      <div className="skill-blocks">
                        {['PyTorch', 'TensorFlow', 'Scikit-Learn', 'NLP'].map((skill) => (
                          <span key={skill} className="skill-block">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
            <div className="contact-bar">
              <div className="contact-line"></div>
              <div className="contact-icons">
                <a href="mailto:nekotturu@gmail.com" aria-label="Email">
                  <Mail size={20} />
                </a>
                <a href="https://www.linkedin.com/in/neha-kotturu" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
                <a href="https://github.com/neha-kotturu" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github size={20} />
                </a>
                <a href={resumePdf} target="_blank" rel="noopener noreferrer" aria-label="Resume">
                  <FileText size={20} />
                </a>
              </div>
            </div>
          </section>
        )}

        {tab === 'experience' && (
          <section className="experience-section">
            {experiences.map((exp, index) => (
              <article className="experience-entry" key={exp.company}>
                <p className="experience-date">{exp.period}</p>
                <div className="experience-card">
                  <div className="experience-header">
                    <div className="company-logo">
                      <img src={exp.logo} alt="" />
                    </div>
                    <div className="experience-summary">
                      <button
                        type="button"
                        className="experience-toggle"
                        aria-expanded={expandedExp === index}
                        onClick={() => toggleExpand(index)}>
                        <span>
                          <span className="experience-company">{exp.company}</span>
                          <span className="experience-subheader">
                            <span className="experience-role">{exp.role}</span>
                            <span className="experience-period-mobile">{exp.period}</span>
                          </span>
                        </span>
                        <ChevronDown size={18} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  {expandedExp === index && (
                    <div className="experience-description">
                      <ul>
                        {exp.description.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </section>
        )}

        {tab === 'projects' && (
          <section className="projects-showcase" aria-label="Projects">
            {projects.map((project) => (
              <a
                key={project.name}
                className="project-card"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer">
                <span className="project-category">{project.category}</span>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech-stack">
                  {project.tech.map((technology) => (
                    <span key={technology} className="tech-pill">{technology}</span>
                  ))}
                </div>
                <span className="project-link">View project <ExternalLink size={15} aria-hidden="true" /></span>
              </a>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}