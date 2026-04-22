import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Sembrando datos...')

  await prisma.product.createMany({
    data: [
      { name: 'Llavero metálico grabado', description: 'Llavero de metal de alta calidad con grabado láser personalizado.', price: 350, category: 'Metálico', icon: '🔑', bg: 'from-blue-100 to-blue-200', stock: 50 },
      { name: 'Llavero acrílico foto', description: 'Llavero de acrílico transparente con tu foto impresa en alta resolución.', price: 450, category: 'Acrílico', icon: '✨', bg: 'from-green-100 to-green-200', stock: 30 },
      { name: 'Llavero de madera', description: 'Llavero artesanal de madera natural con grabado personalizado.', price: 280, category: 'Madera', icon: '🪵', bg: 'from-gray-700 to-gray-900', stock: 40 },
      { name: 'Llavero sublimado', description: 'Llavero sublimado con impresión de colores vivos en toda la superficie.', price: 400, category: 'Sublimado', icon: '🎨', bg: 'from-blue-50 to-blue-100', stock: 25 },
      { name: 'Llavero metálico premium', description: 'Versión premium del llavero metálico con acabado brillante.', price: 550, category: 'Metálico', icon: '⭐', bg: 'from-yellow-100 to-yellow-200', stock: 20 },
      { name: 'Llavero acrílico nombre', description: 'Llavero acrílico especial para nombres con tipografía elegante.', price: 380, category: 'Acrílico', icon: '💎', bg: 'from-purple-100 to-purple-200', stock: 35 },
      { name: 'Llavero madera grabada', description: 'Llavero de madera con grabado detallado de tu diseño o logo.', price: 320, category: 'Madera', icon: '🌿', bg: 'from-green-50 to-green-100', stock: 45 },
      { name: 'Llavero sublimado full', description: 'Llavero sublimado de doble cara con tu imagen en ambos lados.', price: 480, category: 'Sublimado', icon: '🖼️', bg: 'from-pink-100 to-pink-200', stock: 15 },
    ]
  })

  console.log('✅ Productos creados')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })