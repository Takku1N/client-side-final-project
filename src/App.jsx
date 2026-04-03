
import { Routes, Route } from 'react-router-dom'
import './App.css'

import Navbar from './components/Navbar'
import HomePage from './pages/Home'
import GamePage from './pages/Game'
import GameDetailPage from './pages/GameDetail'

function App() {

  return (
    <>
      <Navbar />

      <main className='pt-20'>
        <Routes>
          <Route path='/' element={<HomePage />}/>
          <Route path='/games' element={<GamePage />}/>
          <Route path='/games/:id' element={<GameDetailPage />}/>
        </Routes> 
      </main>
    </>
  )
}

export default App
