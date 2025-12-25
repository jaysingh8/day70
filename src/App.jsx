import React from 'react'
import Nav from './components/Nav'
import Slidebar from './components/Slidebar'
import Boxes from './components/Boxes'
import Count from './components/Count'
import About from './components/About'

const App = () => {
  return (
    <div>
      <Nav/>
      <Slidebar />
      <Boxes />
      <Count/>
      <About />
    </div>
  )
}

export default App