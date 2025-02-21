import { Route, Routes } from 'react-router-dom'
import './App.css'
import Loginup from './components/Loginup'


import Signup from './components/Signup'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Update from './components/Update'
import Hero from './components/Hero'
function App() {

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Hero/>}/>
      <Route path='/signup' element={<Signup/>} />
      <Route path='/login' element={<Loginup/>}/>
      <Route path='/home' element={<Home/>} />
      <Route path='/update/:id' element={<Update/>}/>
    </Routes>
    </>
  )
}

export default App
