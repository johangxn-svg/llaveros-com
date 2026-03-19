import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<h1 className="text-3xl font-bold p-10">Tienda 🛍️</h1>} />
          <Route path="*" element={<h1 className="text-3xl font-bold p-10">404 - No encontrado</h1>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App