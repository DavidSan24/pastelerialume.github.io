export function Contact() {
  return (
    <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center space-y-6">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Visítanos o contáctanos</h2>

          <div className="grid md:grid-cols-2 gap-8 mt-12 text-left">
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Ubicación</h3>
              <p className="text-muted-foreground">
                Av. Principal 123
                <br />
                Col. Centro, CP 12345
                <br />
                Ciudad de México
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Horarios</h3>
              <p className="text-muted-foreground">
                Lunes - Viernes: 9:00 - 20:00
                <br />
                Sábado: 10:00 - 21:00
                <br />
                Domingo: 10:00 - 18:00
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Teléfono</h3>
              <p className="text-muted-foreground">
                +52 55 1234 5678
                <br />
                WhatsApp disponible
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Email</h3>
              <p className="text-muted-foreground">
                info@pasteleradelicia.com
                <br />
                pedidos@pasteleradelicia.com
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 pt-8 border-t border-border text-center text-sm text-muted-foreground">
        <p>© 2025 Pastelería Lumé. Todos los derechos reservados.</p>
      </footer>
    </section>
  )
}
