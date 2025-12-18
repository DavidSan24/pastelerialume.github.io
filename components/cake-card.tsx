import Image from "next/image"

interface CakeCardProps {
  name: string
  description: string
  price: string
  image: string
}

export function CakeCard({ name, description, price, image }: CakeCardProps) {
  return (
    <div className="group bg-card rounded-lg overflow-hidden border border-border hover:border-accent transition-all duration-300 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-6 space-y-3">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold text-balance">{name}</h3>
          <span className="text-lg font-bold text-accent shrink-0">{price}</span>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{description}</p>
      </div>
    </div>
  )
}
