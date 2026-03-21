import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function CartPage() {
  const { cart, removeFromCart, updateQuantity, total, itemCount } = useCart()

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-6xl mb-4">🛒</p>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Tu carrito está vacío</h2>
        <p className="text-gray-500 mb-8">Agrega productos desde la tienda</p>
        <Link to="/shop" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-xl transition">
          Ver tienda
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">

      <h1 className="text-4xl font-bold text-gray-900 mb-2">Tu carrito</h1>
      <p className="text-gray-500 mb-8">{itemCount} producto{itemCount !== 1 ? 's' : ''}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Lista de productos */}
        <div className="md:col-span-2 flex flex-col gap-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white border border-gray-100 rounded-xl p-4 flex gap-4 items-center">
              
              {/* Imagen */}
              <div className={`bg-gradient-to-br ${item.bg} w-20 h-20 rounded-lg flex items-center justify-center text-3xl flex-shrink-0`}>
                {item.icon}
              </div>

              {/* Info */}
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{item.name}</p>
                <p className="text-blue-600 font-bold">RD$ {item.price}</p>
              </div>

              {/* Cantidad */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg font-bold transition"
                >
                  −
                </button>
                <span className="w-6 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg font-bold transition"
                >
                  +
                </button>
              </div>

              {/* Subtotal */}
              <div className="text-right">
                <p className="font-bold text-gray-800">RD$ {item.price * item.quantity}</p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-400 hover:text-red-600 text-xs mt-1 transition"
                >
                  Eliminar
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Resumen */}
        <div className="bg-white border border-gray-100 rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Resumen</h2>
          
          <div className="flex flex-col gap-3 text-sm mb-6">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span>RD$ {total}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Envío</span>
              <span className="text-green-500">Gratis</span>
            </div>
            <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900 text-base">
              <span>Total</span>
              <span>RD$ {total}</span>
            </div>
          </div>

          <Link
            to="/checkout"
            className="block w-full bg-blue-600 hover:bg-blue-500 text-white text-center font-semibold py-3 rounded-xl transition"
          >
            Proceder al pago
          </Link>

          <Link
            to="/shop"
            className="block w-full text-center text-gray-400 hover:text-gray-600 text-sm mt-4 transition"
          >
            Seguir comprando
          </Link>
        </div>

      </div>
    </div>
  )
}

export default CartPage