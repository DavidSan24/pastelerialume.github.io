import Link from "next/link"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="text-xl sm:text-2xl font-bold tracking-tight">
            Pastelería Lumé
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#menu" className="text-sm font-medium hover:text-accent transition-colors">
              Menú
            </Link>
            <Link href="#especialidades" className="text-sm font-medium hover:text-accent transition-colors">
              Especialidades
            </Link>
            <Link href="#contacto" className="text-sm font-medium hover:text-accent transition-colors">
              Contacto
            </Link>
          </nav>

          <button className="md:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
