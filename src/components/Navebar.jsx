import React from 'react'

function Navebar() {

    const name="Parvathi"
  return (
    <div>
        <header>
        <div class="container">
            <nav>
                <div class="logo">{name}</div>
                <ul class="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#portfolio">Portfolio</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#testimonials">Testimonials</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
                <button class="menu-btn">☰</button>
            </nav>
        </div>
    </header>
    </div>
  )
}

export default Navebar