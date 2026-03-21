import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

function Navbar() {
  const { itemCount } = useCart()
  return (
    <nav className="bg-gray-900 text-white px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-xl font-bold">
          LLAVEROS<span className="text-green-400">.COM</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/shop" className="text-gray-300 hover:text-white transition">
            Tienda
          </Link>
          <Link to="/shop" className="text-gray-300 hover:text-white transition">
            Personalizar
          </Link>
          <Link to="/about" className="text-gray-300 hover:text-white transition">
            Nosotros
          </Link>
        </div>

        {/* Iconos */}
        <div className="flex items-center gap-3">
          <button className="bg-gray-700 hover:bg-gray-600 p-2 rounded-lg transition">
            🔍
          </button>
          <Link to="/cart" className="bg-gray-700 hover:bg-gray-600 p-2 rounded-lg transition relative">
          🛒
          <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
          {itemCount}
          </span>
          </Link>
          <button className="bg-blue-600 hover:bg-blue-500 p-2 rounded-lg transition">
            👤
          </button>
        </div>

      </div>
    </nav>
  )
}

export default Navbar