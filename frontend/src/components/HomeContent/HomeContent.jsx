import React, { useEffect, useState } from 'react'
import './HomeContent.css'
import { Link } from 'react-router-dom'
import { portfolioData } from '../../data/portfolioData';


const HomeContent = () => {
    const [show, setShow] = useState(window.innerWidth > 892);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 892);


    // Update visibility and about text on resize
    useEffect(() => {
        const handleResize = () => {
            setShow(window.innerWidth > 892);
            setIsMobile(window.innerWidth <= 892);
        };
        window.addEventListener('resize', handleResize);
        handleResize()
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Mobile Layout
    if (isMobile) {
        return (
            <div className="mobile-home-container">
                <div className="mobile-content">
                    <h1 className="mobile-author">Vikas Gudi</h1>
                    <div className="mobile-headline">Software Engineer & Full-Stack Developer</div>
                    <p className="mobile-intro">
                        I build reliable web platforms with React, Node.js, Express.js, and PostgreSQL.
                    </p>
                    <p className="mobile-focus">Focused on secure, scalable backend systems and polished user experiences.</p>
                    <div className="mobile-skills">
                        <span className="mobile-skill">React</span>
                        <span className="mobile-skill">Node.js</span>
                        <span className="mobile-skill">Express</span>
                        <span className="mobile-skill">PostgreSQL</span>
                        <span className="mobile-skill">REST APIs</span>
                    </div>

                    <Link to='/projects'>
                        <button className="mobile-explore-button">Explore My Work</button>
                    </Link>
                </div>
            </div>
        );
    }

    // Desktop Layout (existing)
    if (!show) return null;

    return (
        <div>
            <div className="left-slide-in left-hero">
                <div className="hero-author-img">
                    <div className="hero-details ">
                        <img src="/author.png" alt="" />
                        <h1>VIKAS<br />GUDI</h1>
                    </div>


                </div>
                <div className="hero-skills">
                    <span>• Software Engineer • React <br /> • Node.js • PostgreSQL • REST APIs</span>
                </div>
                <div className="hero-links">
                    <a target="_blank" rel="noopener noreferrer" href={portfolioData.resume}>Resume</a>
                    <a target="_blank" rel="noopener noreferrer" href="https://github.com/Gudi-Vikas">GitHub</a>
                    <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/vikas-gudi">linkedIn</a>
                </div>
                <h3>Open to software engineering opportunities</h3>
            </div>
            <div className="about right-slide-in">
                <>
                    <span className="headline">Software Engineer & Full-Stack Developer</span>
                    <br />
                    I build production web platforms with React, Node.js, Express.js, and PostgreSQL.
                    <br /><br />
                    Focused on secure, scalable systems with strong user experiences.
                    <br /><br />
                    <span className="skills">• React • Node.js • Express.js<br /> • PostgreSQL • REST APIs</span>
                    <br />
                    <Link to='/projects'> <button className='explore-button'>Explore My Work</button></Link>
                </>
            </div>
        </div>
    )
}

export default HomeContent
