import React from 'react'
import './About.css'
import { portfolioData } from '../../data/portfolioData'
import { useNavigate } from "react-router-dom";
const About = () => {
  const navigate = useNavigate();
  return (
    
    <div className="about-container">
      <div className="about-parent-card">
        <div className="about-left about-child-card animate-left-panel">
          <img className="about-left-top animate-left-img" src='/author2.png' alt="Profile" />
          <div className="about-left-bottom">
            <h2 className="animate-left-heading">Education</h2>
            <p className="animate-left-para">Bachelor of Technology in Computer Science and Engineering, with a current aggregate of <span>88.00%</span> from <span>2024 to 2028</span></p>
            <div className="university-container animate-left-uni">
              <img src="/universityLogo.jpg" alt="" />
              <h4>UTTARANCHAL UNIVERSITY.</h4><br />
            </div>
          </div>
        </div>
        <div className="about-right about-child-card animate-right-panel">
          <div className="about-right-top">
            <h1 className="animate-right-heading">ABOUT ME</h1>
            <p className="animate-right-para">
              I'm a Computer Science undergraduate and full-stack developer targeting Software Engineer roles. I build production web platforms with React, Node.js, Express.js, and PostgreSQL, with a focus on reliable user experiences and secure backend systems.<br/>
              My recent work includes a multi-tenant B2B invoicing and accounting platform with tenant isolation, RBAC, and transaction-safe ledger workflows, as well as Algo Arena, a coding-contest platform with asynchronous code judging.<br />
              I also enjoy solving data-structures and algorithms problems, collaborating on technical events through UUCSC, and continuously improving the way software is built and delivered.
            </p>
            <div className="right-top-button-container">
              <button className="resume-download animate-btn-1"><a target='_blank' rel='noopener noreferrer' href={portfolioData.resume}>Download Resume</a></button>
              <button className="resume-download animate-btn-2" onClick={() => navigate("/contact")} >Get in Touch </button>
            </div>
          </div>
          <div className="about-right-bottom">
              {portfolioData.socialMedia.map((each, idx) => (
                <a href={each.link} className='social-media-icons-link' target='_blank' rel='noopener noreferrer' key={each.name}><img src={each.logo} className={`social-media-icons animate-icon-${idx + 1}`} alt={each.name} /></a>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
