import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Hero from './components/Hero'
import About from './components/About'
import Choice from './components/Choice'
import Services from './components/Services'
import Testimonal from './components/Testimonal'
import Blog from './components/Blog'
import Contacts from './components/Contacts'
import Follow from './components/Follow'
import Footer from './components/Footer'



function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex flex-col items-center justify-center ">
     <Hero />
      <About />
      <Choice />
      <Services />
      <Testimonal />
      <Blog />
      <Contacts />
      <Follow />
      <Footer/>
    </main>
  )
}

export default App
