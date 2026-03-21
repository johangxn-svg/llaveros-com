import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const products = [
  { id: 1, name: 'Llavero metálico grabado', price: 350, category: 'Metálico', icon: '🔑', bg: 'from-blue-100 to-blue-200' },
  { id: 2, name: 'Llavero acrílico foto', price: 450, category: 'Acrílico', icon: '✨', bg: 'from-green-100 to-green-200' },
  { id: 3, name: 'Llavero de madera', price: 280, category: 'Madera', icon: '🪵', bg: 'from-gray-700 to-gray-900' },
  { id: 4, name: 'Llavero sublimado', price: 400, category: 'Sublimado', icon: '🎨', bg: 'from-blue-50 to-blue-100' },
  { id: 5, name: 'Llavero metálico premium', price: 550, category: 'Metálico', icon: '⭐', bg: 'from-yellow-100 to-yellow-200' },
  { id: 6, name: 'Llavero acrílico nombre', price: 380, category: 'Acrílico', icon: '💎', bg: 'from-purple-100 to-purple-200' },
  { id: 7, name: 'Llavero madera grabada', price: 320, category: 'Madera', icon: '🌿', bg: 'from-green-50 to-green-100' },
  { id: 8, name: 'Llavero sublimado full', price: 480, category: 'Sublimado', icon: '🖼️', bg: 'from-pink-100 to-pink-200' },
]

const categories = ['Todos', 'Metálico', 'Acrílico', 'Madera', 'Sublimado']

function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [sortBy, setSortBy] = useState('default')
  const { addToCart } = useCart()

  const filtered = products
    .filter(p => activeCategory === 'Todos' || p.category === activeCategory)
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      return 0
    })

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Tienda</h1>
        <p className="text-gray-500">Todos nuestros llaveros personalizados</p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-600 bg-white"
        >
          <option value="default">Ordenar por</option>
          <option value="price-asc">Precio: menor a mayor</option>
          <option value="price-desc">Precio: mayor a menor</option>
        </select>
      </div>

      <p className="text-sm text-gray-400 mb-6">{filtered.length} productos encontrados</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filtered.map(product => (
          <div key={product.id} className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition group">
            
            <Link to={`/product/${product.id}`}>
              <div className={`bg-gradient-to-br ${product.bg} h-36 flex items-center justify-center text-5xl`}>
                {product.icon}
              </div>
            </Link>

            <div className="p-4">
              <span className="text-xs font-semibold text-blue-500 bg-blue-50 px-2 py-1 rounded-full">
                {product.category}
              </span>
              <Link to={`/product/${product.id}`}>
                <p className="font-semibold text-gray-800 text-sm mt-2 mb-1 hover:text-blue-600 transition">{product.name}</p>
              </Link>
              <p className="text-blue-600 font-bold">RD$ {product.price}</p>
              <button
                onClick={() => addToCart(product)}
                className="mt-3 w-full bg-gray-900 hover:bg-blue-600 text-white text-xs font-semibold py-2 rounded-lg transition"
              >
                Agregar al carrito
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default ShopPage