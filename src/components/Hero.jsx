import React from 'react'
import profilepic from "../assets/images/profilepic.jpg"

function Hero(props) {
  return (
    <section id="home" class="hero">
        <div class="container">
            <div class="hero-content">
                <h1>I'm {props.personName}<br/>{props.profileTitle}</h1>
                <p>Specialized in creating elegant designs for digital products and experiences that people love to use.</p>
                <a href="#contact" class="btn">Let's Talk</a>
            </div>
            <img src={profilepic} alt="Hero Image" class="hero-image"/>
        </div>
    </section>
  )
}

export default Hero