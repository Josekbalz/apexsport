import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-white mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-10">
        <div>
          <p className="display-font text-2xl text-ink-900" style={{ fontFamily: "var(--font-display)" }}>
            APEX<span className="text-brand-600">SPORT</span>
          </p>
          <p className="mt-3 text-sm text-ink-400 leading-relaxed">
            Suplementos deportivos de calidad para cada objetivo. Envío a toda Costa Rica.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-ink-400 mb-4">Navegación</p>
          <ul className="space-y-2 text-sm text-ink-600">
            {[["Tienda", "/tienda"], ["Blog", "/blog"], ["Carrito", "/carrito"]].map(([l, h]) => (
              <li key={h}><Link href={h} className="hover:text-ink-900 transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-ink-400 mb-4">Contacto</p>
          <ul className="space-y-2 text-sm text-ink-600">
            <li>info@apexsport.cr</li>
            <li>+506 8888-0000</li>
            <li>San José, Costa Rica</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-100 text-center py-4 text-xs text-ink-400">
        © {new Date().getFullYear()} ApexSport. Todos los derechos reservados.
      </div>
    </footer>
  );
}
