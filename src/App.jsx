import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Link, Route, Routes } from 'react-router'
import Login from './Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>App</h1>

    <Link to="/login">
      Login</Link>
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  )
}

export default App
