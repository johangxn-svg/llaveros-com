function HomePage() {
  return (
    <div>

      {/* HERO */}
      <section className="bg-gradient-to-br from-gray-900 to-blue-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="bg-green-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
            ✨ 100% Personalizados
          </span>
          <h1 className="text-5xl font-bold mt-6 mb-4 leading-tight">
            Llaveros únicos<br />
            hechos <span className="text-blue-400">para ti</span>
          </h1>
          <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
            Diseña tu llavero con tu foto, nombre o logo. 
            Envíos a toda la República Dominicana.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/shop" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-lg transition">
              Ver tienda
            </a>
            <a href="/shop" className="bg-green-500 hover:bg-green-400 text-white font-semibold px-8 py-3 rounded-lg transition">
              Personalizar
            </a>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="bg-blue-900 text-white py-4 px-6">
        <div className="max-w-4xl mx-auto flex justify-around flex-wrap gap-4">
          <div className="text-center">
            <p className="text-green-400 text-xl">🚚</p>
            <p className="font-semibold text-sm">Envío gratis</p>
            <p className="text-gray-400 text-xs">+RD$1,500</p>
          </div>
          <div className="text-center">
            <p className="text-blue-400 text-xl">🔒</p>
            <p className="font-semibold text-sm">Pago seguro</p>
            <p className="text-gray-400 text-xs">Stripe / tarjeta</p>
          </div>
          <div className="text-center">
            <p className="text-green-400 text-xl">⚡</p>
            <p className="font-semibold text-sm">Entrega rápida</p>
            <p className="text-gray-400 text-xs">3-5 días hábiles</p>
          </div>
          <div className="text-center">
            <p className="text-blue-400 text-xl">🎨</p>
            <p className="font-semibold text-sm">100% personalizado</p>
            <p className="text-gray-400 text-xs">Tu diseño exacto</p>
          </div>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Explora por tipo</h2>
          <p className="text-gray-500 mb-8">Encuentra el llavero perfecto</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '🔩', name: 'Metálico' },
              { icon: '💎', name: 'Acrílico' },
              { icon: '🪵', name: 'Madera' },
              { icon: '🎨', name: 'Sublimado' },
            ].map((cat) => (
              <div key={cat.name} className="bg-white border border-gray-200 hover:border-blue-400 rounded-xl p-6 text-center cursor-pointer transition group">
                <p className="text-4xl mb-3">{cat.icon}</p>
                <p className="font-semibold text-gray-700 group-hover:text-blue-600 transition">{cat.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTOS DESTACADOS */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Más vendidos</h2>
          <p className="text-gray-500 mb-8">Los favoritos de nuestros clientes</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Llavero metálico grabado', price: 'RD$ 350', icon: '🔑', bg: 'from-blue-100 to-blue-200' },
              { name: 'Llavero acrílico foto', price: 'RD$ 450', icon: '✨', bg: 'from-green-100 to-green-200' },
              { name: 'Llavero de madera', price: 'RD$ 280', icon: '🪵', bg: 'from-gray-700 to-gray-900' },
              { name: 'Llavero sublimado', price: 'RD$ 400', icon: '🎨', bg: 'from-blue-50 to-blue-100' },
            ].map((product) => (
              <div key={product.name} className="bg-gray-50 border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition cursor-pointer">
                <div className={`bg-gradient-to-br ${product.bg} h-32 flex items-center justify-center text-5xl`}>
                  {product.icon}
                </div>
                <div className="p-4">
                  <p className="font-semibold text-gray-800 text-sm mb-1">{product.name}</p>
                  <p className="text-blue-600 font-bold">{product.price}</p>
                  <button className="mt-3 w-full bg-gray-900 hover:bg-blue-600 text-white text-xs font-semibold py-2 rounded-lg transition">
                    Agregar al carrito
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">¿Cómo personalizo mi llavero?</h2>
          <p className="text-gray-500 mb-12">3 pasos simples</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: '1', title: 'Elige', desc: 'Selecciona el tipo de llavero que más te gusta' },
              { num: '2', title: 'Diseña', desc: 'Sube tu foto, escribe tu texto o comparte tu logo' },
              { num: '3', title: 'Recibe', desc: 'Lo fabricamos con cuidado y te lo enviamos a casa' },
            ].map((step) => (
              <div key={step.num} className="flex flex-col items-center">
                <div className="w-14 h-14 bg-blue-600 text-white text-xl font-bold rounded-full flex items-center justify-center mb-4">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default HomePage