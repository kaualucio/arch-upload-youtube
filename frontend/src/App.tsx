import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import UploadPage from './pages/Upload'
import Player from './pages/Player'
import './index.css'

function App() {
  return (
    <div className="app-main">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/video/:id" element={<Player />} />
      </Routes>
    </div>
  )
}

export default App
