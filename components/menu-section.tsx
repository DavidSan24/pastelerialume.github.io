import { CakeCard } from "./cake-card"

const cakes = [
  {
    name: "Tres Leches Clásico",
    description: "Bizcocho suave empapado en una mezcla de tres leches, coronado con crema chantilly",
    price: "$450",
    image: "/tres-leches-cake-elegant.jpg",
  },
  {
    name: "Selva Negra",
    description: "Capas de chocolate, cerezas y crema batida. Una delicia tradicional alemana",
    price: "$520",
    image: "/black-forest-cake-elegant.jpg",
  },
  {
    name: "Red Velvet",
    description: "Suave bizcocho de terciopelo rojo con frosting de queso crema y un toque de vainilla",
    price: "$480",
    image: "/red-velvet-cake-elegant.jpg",
  },
  {
    name: "Tiramisú",
    description: "Capas de bizcocho embebido en café, mascarpone y cacao. Un clásico italiano",
    price: "$550",
    image: "/tiramisu-cake-elegant.jpg",
  },
  {
    name: "Mousse de Chocolate",
    description: "Cremoso mousse de chocolate belga sobre base crujiente, decorado con virutas",
    price: "$490",
    image: "/chocolate-mousse-cake-elegant.jpg",
  },
  {
    name: "Cheesecake de Fresa",
    description: "Suave cheesecake horneado con compota de fresas frescas y base de galleta",
    price: "$470",
    image: "/strawberry-cheesecake-elegant.jpg",
  },
]

export function MenuSection() {
  return (
    <section id="menu" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">Nuestro Menú</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Una selección de nuestras creaciones más populares
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cakes.map((cake) => (
            <CakeCard key={cake.name} {...cake} />
          ))}
        </div>

        <div className="mt-20 text-center">
          <h3 className="text-3xl sm:text-4xl font-bold mb-6">Pedidos Personalizados</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            ¿Tienes una ocasión especial? Creamos pasteles personalizados para bodas, cumpleaños y eventos corporativos
          </p>
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
            Solicitar Cotización
          </button>
        </div>
      </div>
    </section>
  )
}
