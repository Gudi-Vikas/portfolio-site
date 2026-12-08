import React, { useEffect, useState } from 'react'
import './HomeContent.css'
import { Link } from 'react-router-dom'
import { portfolioData } from '../../data/portfolioData';


const HomeContent = () => {
    const [viewportWidth, setViewportWidth] = useState(window.innerWidth);
    const isMobile = viewportWidth <= 600;
    const isTablet = viewportWidth > 600 && viewportWidth <= 1024;
    const show = viewportWidth > 1024;


    // Update visibility and about text on resize
    useEffect(() => {
        const handleResize = () => {
            setViewportWidth(window.innerWidth);
        };
        window.addEventListener('resize', handleResize);
        handleResize()
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Mobile Layout
    if (isMobile) {
        return (
            <div className="mobile-home-container">
                <section className="mobile-content">
                    <header className="mobile-profile-header">
                        <img src="/author.png" alt="Vikas Gudi" className="mobile-avatar" />
                        <div className="mobile-profile-meta">
                            <p className="mobile-author">Vikas Gudi</p>
                            <span className="mobile-availability">Open to software engineering opportunities</span>
                        </div>
                    </header>

                    <p className="mobile-eyebrow">Software Engineer &amp; Full-Stack Developer</p>
                    <h1 className="mobile-headline">Building reliable products from interface to infrastructure.</h1>
                    <p className="mobile-intro">
                        I build production web platforms with React, Node.js, Express.js, and PostgreSQL — focused on secure data boundaries, async workflows, and polished user experiences.
                    </p>

                    <div className="mobile-proof-points" aria-label="Selected results">
                        {portfolioData.proofPoints.map((point) => (
                            <div className="mobile-proof-point" key={point.label}>
                                <strong>{point.value}</strong>
                                <span>{point.label}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mobile-skills" aria-label="Core technologies">
                        <span className="mobile-skill">React</span>
                        <span className="mobile-skill">Node.js</span>
                        <span className="mobile-skill">Express</span>
                        <span className="mobile-skill">PostgreSQL</span>
                        <span className="mobile-skill">REST APIs</span>
                    </div>

                    <div className="mobile-actions">
                        <Link to='/projects' className="mobile-primary-action">Explore My Work</Link>
                        <Link to='/experience' className="mobile-secondary-action">My Experience</Link>
                    </div>

                    <nav className="mobile-links" aria-label="External profiles">
                        <a target="_blank" rel="noopener noreferrer" href={portfolioData.resume}>Resume</a>
                        <a target="_blank" rel="noopener noreferrer" href="https://github.com/Gudi-Vikas">GitHub</a>
                        <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/vikas-gudi">LinkedIn</a>
                        <a target="_blank" rel="noopener noreferrer" href="https://leetcode.com/u/retryForever/">LeetCode</a>
                    </nav>
                </section>
            </div>
        );
    }

    if (isTablet) {
        return (
            <div className="tablet-home-container">
                <section className="tablet-home-card">
                    <aside className="tablet-profile-panel">
                        <img src="/author.png" alt="Vikas Gudi" />
                        <p>Vikas Gudi</p>
                        <span>Open to software engineering opportunities</span>
                    </aside>
                    <div className="tablet-home-content">
                        <p className="tablet-eyebrow">Software Engineer &amp; Full-Stack Developer</p>
                        <h1>Building reliable products from interface to infrastructure.</h1>
                        <p className="tablet-intro">I build production web platforms with React, Node.js, Express.js, and PostgreSQL - with a focus on secure data boundaries, asynchronous workflows, and polished user experiences.</p>
                        <div className="tablet-proof-points" aria-label="Selected results">
                            {portfolioData.proofPoints.map((point) => (
                                <div className="tablet-proof-point" key={point.label}><strong>{point.value}</strong><span>{point.label}</span></div>
                            ))}
                        </div>
                        <div className="tablet-actions">
                            <Link to="/projects" className="tablet-primary-action">Explore my work</Link>
                            <Link to="/experience" className="tablet-secondary-action">View experience</Link>
                        </div>
                        <div className="tablet-links">
                            <a target="_blank" rel="noopener noreferrer" href={portfolioData.resume}>Resume</a>
                            <a target="_blank" rel="noopener noreferrer" href="https://github.com/Gudi-Vikas">GitHub</a>
                            <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/vikas-gudi">LinkedIn</a>
                            <a target="_blank" rel="noopener noreferrer" href="https://leetcode.com/u/retryForever/">LeetCode</a>
                        </div>
                    </div>
                </section>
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
                        <img src="/author.png" alt="Vikas Gudi — Software Engineer & Full-Stack Developer" />
                        <h1>VIKAS<br />GUDI</h1>
                    </div>


                </div>
                <div className="hero-skills">
                    <span>• Software Engineer • React <br /> • Node.js • PostgreSQL • REST APIs</span>
                </div>
                <div className="hero-links">
                    <a target="_blank" rel="noopener noreferrer" href={portfolioData.resume}>Resume</a>
                    <a target="_blank" rel="noopener noreferrer" href="https://github.com/Gudi-Vikas">GitHub</a>
                    <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/vikas-gudi">LinkedIn</a>
                    <a target="_blank" rel="noopener noreferrer" href="https://leetcode.com/u/retryForever/">LeetCode</a>
                </div>
                <h3>Open to software engineering opportunities</h3>
            </div>
            <div className="about right-slide-in">
                <>
                    <h2 className="headline">Software Engineer &amp; Full-Stack Developer</h2>
                    <br />
                    I build production web platforms with React, Node.js, Express.js, and PostgreSQL.
                    <br /><br />
                    Focused on secure, scalable systems with strong user experiences.
                    <br /><br />
                    <div className="proof-points" aria-label="Selected results">
                        {portfolioData.proofPoints.map((point) => (
                            <div className="proof-point" key={point.label}><strong>{point.value}</strong><span>{point.label}</span></div>
                        ))}
                    </div>
                    <span className="skills">• React • Node.js • Express.js<br /> • PostgreSQL • REST APIs</span>
                    <br />
                    <Link to='/projects'> <button className='explore-button'>Explore My Work</button></Link>
                </>
            </div>
        </div>
    )
}

export default HomeContent
