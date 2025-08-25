import React from 'react'
import picture from "../assets/images/pic.jpeg"

function Prtfolio() {
  return (
     <section id="portfolio" class="portfolio section">
        <div className="container">
            <h2 className="section-title" style={{"textAlign": "center"}}>My Portfolio</h2>
            <div className="portfolio-filter">
                <button className="filter-btn active">All</button>
                <button className="filter-btn">Web Design</button>
                <button className="filter-btn">UI/UX</button>
                <button className="filter-btn">Branding</button>
            </div>
            <div className="portfolio-grid">
                <div className="portfolio-item">
                    <div className="portfolio-image">
                        <img src={picture} alt="Project 1"/>
                    </div>
                    <div className="portfolio-info">
                        <span className="portfolio-category">Web Design</span>
                        <h3>E-commerce Website</h3>
                        <p className="portfolio-description">Designed and developed a responsive e-commerce platform with modern UI and seamless user experience.</p>
                        <a href="#" className="portfolio-link">View Project</a>
                    </div>
                </div>
                <div className="portfolio-item">
                    <div className="portfolio-image">
                        <img src={picture} alt="Project 2"/>
                    </div>
                    <div className="portfolio-info">
                        <span className="portfolio-category">UI/UX</span>
                        <h3>Finance Mobile App</h3>
                        <p className="portfolio-description">Created intuitive UI/UX design for a personal finance management application, focusing on simplicity and functionality.</p>
                        <a href="#" className="portfolio-link">View Project</a>
                    </div>
                </div>
                <div className="portfolio-item">
                    <div className="portfolio-image">
                        <img src={picture} alt="Project 3"/>
                    </div>
                    <div className="portfolio-info">
                        <span className="portfolio-category">Branding</span>
                        <h3>Restaurant Rebrand</h3>
                        <p className="portfolio-description">Complete rebranding project for a high-end restaurant, including logo design, color palette, and marketing materials.</p>
                        <a href="#" className="portfolio-link">View Project</a>
                    </div>
                </div>
            </div>
        </div>
    </section>

  )
}

export default Prtfolio