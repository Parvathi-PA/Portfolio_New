import React from 'react'
import Navebar from './components/Navebar'
import Header from './components/Header' 
import Hero from './components/Hero'
import Contact from './components/Contact'
import Footer from './components/Footer'
import About from './components/About'
import Prtfolio from './components/Prtfolio'

function App() {
   const personName="Parvathi P A"
   const profileTitle="full stack Developer"
  return (
    <div>
      <Header personName={personName}></Header>
      <Navebar></Navebar>
      <Hero personName={personName} profileTitle={profileTitle}></Hero>
      <About></About>
      <Prtfolio></Prtfolio>
      <Contact></Contact>
      <Footer></Footer>
      
    </div>
  )
}

export default App