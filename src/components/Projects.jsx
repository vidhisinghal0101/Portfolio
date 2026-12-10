import React from 'react';
import { FaUsers } from 'react-icons/fa';
import './Projects.css';
import dawnboxImg from '../assets/dawnbox.png';
import budgetBuddyImg from '../assets/budgetbuddy.png';
import housePredImg from '../assets/house-prediction.jpg';
import toxionImg from '../assets/toxion.jpg';
import SectionParallax from './SectionParallax';

const projectsData = [
  {
    id: 1,
    title: 'Budget Buddy',
    tech: 'React 18 · Vite · Tailwind CSS · Recharts · Node.js · Express · Prisma ORM · PostgreSQL (Neon) · JWT',
    description: [
      'Built and deployed a full-stack finance app with React (Vercel), Express (Render), and PostgreSQL (Neon)',
      'Implemented JWT authentication, role-based access control, and transaction CRUD with filtering, search, and pagination',
      'Built interactive analytics dashboards using Recharts with budget tracking and visual spending alerts',
    ],
    image: budgetBuddyImg,
    links: [
      { text: 'GitHub', url: 'https://github.com/vidhisinghal0101/Budget_Buddy' },
      { text: 'Live Demo', url: 'https://budget-buddy-two-sandy.vercel.app/' }
    ]
  },
  {
    id: 2,
    title: 'DawnBox',
    tech: 'Next.js · Tailwind CSS · Zustand · FastAPI · LangGraph · SQLAlchemy · Groq (Llama 3.1) · PostgreSQL · JWT',
    description: [
      'Built and deployed a full-stack developer productivity app aggregating GitHub and Gmail notifications into a unified AI-curated feed',
      'Designed a multi-step LangGraph pipeline using Groq\'s Llama 3.1 to score urgency, assign action tags, and generate morning briefings',
      'Implemented JWT auth with FastAPI and async SQLAlchemy ORM for secure, efficient backend data handling',
    ],
    image: dawnboxImg,
    links: [
      { text: 'GitHub', url: 'https://github.com/vidhisinghal0101/DawnBox.git' },
      { text: 'Live Demo', url: 'https://dawn-box.vercel.app/' }
    ]
  },
  {
    id: 3,
    title: 'House Price Prediction',
    tech: 'Python · scikit-learn · Pandas · NumPy · Streamlit · LangGraph · HuggingFace · TF-IDF',
    description: [
      'Built an end-to-end ML system that predicts house prices and generates AI-driven BUY/HOLD/AVOID recommendations using market data and comparable properties',
    ],
    image: housePredImg,
    group: true,
    links: [
      { text: 'GitHub', url: 'https://github.com/vidhisinghal0101/house-price-prediction-ml.git' },
      { text: 'Live Demo', url: 'https://house-price-prediction-ml-p-9.streamlit.app/' },
    ]
  },
  {
    id: 4,
    title: 'Toxion',
    tech: 'Python · PyTorch · PyTorch Geometric · RDKit · scikit-learn · XGBoost · Streamlit · Captum',
    description: [
      'Built a multitask toxicity classification system on Tox21 (12 endpoints) featuring fingerprint/descriptor baselines, GNN and message-passing networks, hybrid fusion models, calibration tools, and an interactive Streamlit demo',
    ],
    image: toxionImg,
    group: true,
    links: [
      { text: 'GitHub', url: 'https://github.com/ElusiveParadox/toxion.git' },
    ]
  }
];

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <SectionParallax />
      <div className="container">
        <div className="section-header reveal reveal-up">
          <div className="section-bg-text">PROJECTS</div>
          <h2 className="section-title text-gradient">Projects</h2>
        </div>

        <div className="project-grid reveal reveal-up">
          {projectsData.map((project, idx) => (
            <div key={project.id} className={`project-card-wrapper ${idx % 2 === 0 ? 'parallax-down' : 'parallax-up'}`}>
              <div className="project-card glass-panel">
                <div className="project-img-container">
                  <img src={project.image} alt={project.title} className="project-img" />
                  {project.group && (
                    <span className="group-badge">
                      <FaUsers /> Group Project
                    </span>
                  )}
                </div>
                <div className="project-info">
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-tech-container">
                    {project.tech.split(' · ').map((tech, i) => (
                      <span key={i} className="project-tech-pill">{tech}</span>
                    ))}
                  </div>
                  <ul className="project-desc">
                    {Array.isArray(project.description)
                      ? project.description.map((point, i) => <li key={i}>{point}</li>)
                      : <li>{project.description}</li>}
                  </ul>
                  <div className="project-links">
                    {project.links.map((link, index) => (
                      <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="project-link" onClick={e => e.stopPropagation()}>
                        {link.text} →
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
