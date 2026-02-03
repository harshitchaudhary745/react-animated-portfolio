import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Aos from 'aos'
import "aos/dist/aos.css"

function App() {
  useEffect(() => {
    Aos.init();

    return() =>{

    }
  },[])
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar></Navbar>
    <div className="container">
      <Home></Home>
      <Skills></Skills>
      <Projects></Projects>
      <Contact></Contact>
    </div>
    
    </>
  )
   
}

export default App
 