import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const products = [
  { id: 1, name: 'Llavero metálico grabado', price: 350, category: 'Metálico', icon: '🔑', bg: 'from-blue-100 to-blue-200', description: 'Llavero de metal de alta calidad con grabado láser personalizado. Ideal para nombres, fechas o frases especiales.' },
  { id: 2, name: 'Llavero acrílico foto', price: 450, category: 'Acrílico', icon: '✨', bg: 'from-green-100 to-green-200', description: 'Llavero de acrílico transparente con tu foto impresa en alta resolución. Resistente y duradero.' },
  { id: 3, name: 'Llavero de madera', price: 280, category: 'Madera', icon: '🪵', bg: 'from-gray-700 to-gray-900', description: 'Llavero artesanal de madera natural con grabado personalizado. Único y ecológico.' },
  { id: 4, name: 'Llavero sublimado', price: 400, category: 'Sublimado', icon: '🎨', bg: 'from-blue-50 to-blue-100', description: 'Llavero sublimado con impresión de colores vivos en toda la superficie. Tu diseño completo.' },
  { id: 5, name: 'Llavero metálico premium', price: 550, category: 'Metálico', icon: '⭐', bg: 'from-yellow-100 to-yellow-200', description: 'Versión premium del llavero metálico con acabado brillante y mayor grosor.' },
  { id: 6, name: 'Llavero acrílico nombre', price: 380, category: 'Acrílico', icon: '💎', bg: 'from-purple-100 to-purple-200', description: 'Llavero acrílico especial para nombres con tipografía elegante y colores a elección.' },
  { id: 7, name: 'Llavero madera grabada', price: 320, category: 'Madera', icon: '🌿', bg: 'from-green-50 to-green-100', description: 'Llavero de madera con grabado detallado de tu diseño o logo.' },
  { id: 8, name: 'Llavero sublimado full', price: 480, category: 'Sublimado', icon: '🖼️', bg: 'from-pink-100 to-pink-200', description: 'Llavero sublimado de doble cara con tu imagen en ambos lados.' },
]

function ProductPage() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const product = products.find(p => p.id === Number(id))

  if (!product) {
    return (
      <div className="text-center py-20">
        <p className="text-6xl mb-4">😕</p>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Producto no encontrado</h2>
        <Link to="/shop" className="text-blue-600 hover:underline">Volver a la tienda</Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">

      {/* Breadcrumb */}
      <div className="text-sm text-gray-400 mb-8">
        <Link to="/" className="hover:text-blue-600 transition">Inicio</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-blue-600 transition">Tienda</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Imagen */}
        <div className={`bg-gradient-to-br ${product.bg} rounded-2xl h-80 flex items-center justify-center text-8xl`}>
          {product.icon}
        </div>

        {/* Info */}
        <div>
          <span className="text-xs font-semibold text-blue-500 bg-blue-50 px-3 py-1 rounded-full">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-900 mt-4 mb-3">{product.name}</h1>
          <p className="text-4xl font-bold text-blue-600 mb-6">RD$ {product.price}</p>
          <p className="text-gray-500 leading-relaxed mb-8">{product.description}</p>

          {/* Personalización */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <p className="font-semibold text-gray-800 mb-3">Personalización</p>
            <input
              type="text"
              placeholder="Escribe tu nombre, fecha o frase..."
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400"
            />
          </div>

          {/* Botones */}
           <div className="flex gap-3">
           <button
              onClick={() => addToCart(product)}
              className="flex-1 bg-gray-900 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition">
              🛒 Agregar al carrito
            </button>
          </div>

          

          {/* Detalles */}
          <div className="mt-8 border-t border-gray-100 pt-6 flex flex-col gap-2 text-sm text-gray-500">
            <p>✅ Fabricación en 2-3 días hábiles</p>
            <p>🚚 Envío a toda República Dominicana</p>
            <p>↩️ Devolución si hay defecto de fábrica</p>
          </div>
        </div>

      </div>

    </div>
  )
}

export default ProductPage