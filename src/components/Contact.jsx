import React from 'react'

function Contact() {
  return (

    <section id="contact" class="contact section">
    <div className="container">
        <h2 className="section-title" style={{"textAlign": "center"}}>Get In Touch</h2>
        <div className="contact-info">
            <div className="contact-details">
                <div className="contact-item">
                    <div className="contact-icon">📍</div>
                    <div>
                        <h4>Location</h4>
                        <p>San Francisco, CA</p>
                    </div>
                </div>
                <div className="contact-item">
                    <div className="contact-icon">📧</div>
                    <div>
                        <h4>Email</h4>
                        <p>parvathi@gmail.com</p>
                    </div>
                </div>
                <div className="contact-item">
                    <div className="contact-icon">📱</div>
                    <div>
                        <h4>Phone</h4>
                        <p>+91 7306452189</p>
                    </div>
                </div>
            </div>
        </div>
        <div className="contact-form">
            <form>
                <div className="form-group">
                    <input type="text" className="form-control" placeholder="Your Name" required/>
                </div>
                <div className="form-group">
                    <input type="email" className="form-control" placeholder="Your Email" required/>
                </div>
                <div className="form-group">
                    <input type="text" className="form-control" placeholder="Subject"/>
                </div>
                <div className="form-group">
                    <textarea className="form-control" placeholder="Your Message" required></textarea>
                </div>
                <button type="submit" className="submit-btn">Send Message</button>
            </form>
            <div className="social-links">
                <a href="#" className="social-link">FB</a>
                <a href="#" className="social-link">TW</a>
                <a href="#" className="social-link">IG</a>
                <a href="#" className="social-link">LI</a>
            </div>
        </div>
    </div>
</section>
  )
}

export default Contact