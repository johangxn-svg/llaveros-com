import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-20">
      
      {/* Barra verde superior */}
      <div className="h-1 bg-green-500"></div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Columna 1 — Marca */}
          <div>
            <p className="text-white text-xl font-bold mb-3">
              LLAVEROS<span className="text-green-400">.COM</span>
            </p>
            <p className="text-sm leading-relaxed">
              Llaveros personalizados hechos con amor en República Dominicana. 
              Tu diseño, nuestra calidad.
            </p>
          </div>

          {/* Columna 2 — Links */}
          <div>
            <p className="text-white font-semibold mb-4">Navegación</p>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/shop" className="hover:text-white transition">Tienda</Link>
              <Link to="/shop" className="hover:text-white transition">Personalizar</Link>
              <Link to="/about" className="hover:text-white transition">Nosotros</Link>
              <Link to="/contact" className="hover:text-white transition">Contacto</Link>
            </div>
          </div>

          {/* Columna 3 — Contacto */}
          <div>
            <p className="text-white font-semibold mb-4">Contacto</p>
            <div className="flex flex-col gap-2 text-sm">
              <p>📧 info@llaveros.com</p>
              <p>📱 +1 (809) 225-8006</p>
              <p>📍 Montecristi, RD</p>
            </div>
          </div>

        </div>

        {/* Línea inferior */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© 2025 LLAVEROS.COM — Todos los derechos reservados</p>
          <div className="flex gap-6">
            <Link to="/terms" className="hover:text-white transition">Términos</Link>
            <Link to="/privacy" className="hover:text-white transition">Privacidad</Link>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer