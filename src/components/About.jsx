import React from 'react'

import profilepic from "../assets/images/profilepic.jpg"

function About() {
  return (
   <section id="about" className="about section">
        <div className="container">
            <div className="about-content">
                <div className="about-image">
                    <img src={profilepic} alt="About Me"/>
                </div>
                <div className="about-text">
                    <h2 className="section-title">About Me</h2>
                    <p>I'm a passionate designer and developer with 5+ years of experience creating digital products for clients worldwide. I specialize in UI/UX design, responsive web development, and brand identity.</p>
                    <p>My approach combines creative thinking with technical expertise to deliver solutions that not only look great but also perform exceptionally.</p>
                    
                    <div className="skills">
                        <div className="skill-item">
                            <div className="skill-name">
                                <span>UI/UX Design</span>
                                <span>90%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{"width": "90%"}}></div>
                            </div>
                        </div>
                        <div className="skill-item">
                            <div className="skill-name">
                                <span>Web Development</span>
                                <span>85%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{"width": "90%"}}></div>
                            </div>
                        </div>
                        <div className="skill-item">
                            <div className="skill-name">
                                <span>Graphic Design</span>
                                <span>75%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{"width": "90%"}}></div>
                            </div>
                        </div>
                        <div className="skill-item">
                            <div className="skill-name">
                                <span>Brand Strategy</span>
                                <span>80%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{"width": "90%"}}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

  )
}

export default About