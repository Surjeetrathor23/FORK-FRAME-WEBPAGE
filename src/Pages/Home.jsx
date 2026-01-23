import React from 'react'
import Hero from '../Components/Hero'
import About from '../Components/About'
import Menu from '../Components/Menu'
import Reservation from '../Components/Reservation'

function Home() {
  return (
    <div>
      <Hero/>
      <About/>
      <Menu/>
      <Reservation/>
    </div>
  )
}

export default Home
