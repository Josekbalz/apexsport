import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-32 text-center">
      <p className="text-8xl font-bold text-ink-100 mb-4" style={{ fontFamily: "var(--font-display)" }}>
        404
      </p>
      <h1 className="text-2xl font-medium text-ink-900 mb-2">Página no encontrada</h1>
      <p className="text-ink-400 mb-8">La página que buscas no existe o fue movida.</p>
      <div className="flex gap-3 justify-center">
        <Link href="/" className="btn-primary">Ir al inicio</Link>
        <Link href="/tienda" className="btn-outline">Ver tienda</Link>
      </div>
    </div>
  );
}
