import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import BlackCard from './components/BlackCard'

function App() {

  return (
   <div>
    <div className='hero'>
      <Navbar/>
    </div>

    <div className='body'>
    <BlackCard />
    </div>
   </div>
  )
}

export default App
