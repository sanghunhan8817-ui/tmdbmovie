
import {Routes, Route} from 'react-router-dom'
import Header from './components/Header'
import Home from './routes/Home'
import Drama from './routes/Drama'
import Comedy from './routes/comedy'

import './App.css'

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/drama" element={<Drama />} />
        <Route path="/comedy" element={<Comedy />} />
      </Routes>
    </>
  )
}

export default App
