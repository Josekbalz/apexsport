# ApexSport — Tienda de suplementos deportivos

Sitio web de e-commerce para venta de suplementos deportivos construido con **Next.js 14**, **Tailwind CSS**, **Zustand** y **TypeScript**.

## Stack tecnológico

| Herramienta | Uso |
|---|---|
| Next.js 14 (App Router) | Framework principal |
| TypeScript | Tipado estático |
| Tailwind CSS | Estilos |
| Zustand | Estado global del carrito |
| next/image | Optimización de imágenes |
| Vercel | Despliegue recomendado |

## Estructura del proyecto

```
src/
├── app/
│   ├── page.tsx              # Home
│   ├── layout.tsx            # Layout raíz
│   ├── globals.css           # Estilos globales
│   ├── not-found.tsx         # Página 404
│   ├── tienda/
│   │   ├── page.tsx          # Catálogo con filtros
│   │   └── [slug]/page.tsx   # Detalle de producto
│   ├── carrito/
│   │   └── page.tsx          # Carrito de compras
│   ├── checkout/
│   │   └── page.tsx          # Proceso de pago
│   └── blog/
│       ├── page.tsx          # Listado de artículos
│       └── [slug]/page.tsx   # Artículo individual
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── shop/
│       ├── ProductCard.tsx
│       └── CategoryFilter.tsx
├── lib/
│   ├── data.ts               # Productos y posts de ejemplo
│   └── utils.ts              # Helpers (cn, formatPrice)
├── store/
│   └── cart.ts               # Zustand store con persistencia
└── types/
    └── index.ts              # Tipos TypeScript
```

## Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en el navegador
# http://localhost:3000
```

## Próximos pasos recomendados

### 1. Base de datos real
Reemplaza `src/lib/data.ts` con llamadas a tu API o base de datos:
```bash
npm install @prisma/client prisma
npx prisma init
```

### 2. Pasarela de pago (Pagos Fácil + PayPal)
- **Pagos Fácil**: Regístrate en [pagosfacil.cr](https://pagosfacil.cr) y obtén tus credenciales
- **PayPal**: Usa `@paypal/react-paypal-js` para el botón de PayPal
```bash
npm install @paypal/react-paypal-js
```

### 3. Autenticación de usuarios
```bash
npm install next-auth
```

### 4. Blog con MDX
```bash
npm install next-mdx-remote gray-matter
```
Agrega archivos `.mdx` en `content/blog/` y actualiza `[slug]/page.tsx`.

### 5. Imágenes con Cloudinary
Crea una cuenta en [cloudinary.com](https://cloudinary.com) y actualiza `next.config.mjs`:
```js
images: {
  remotePatterns: [{ hostname: "res.cloudinary.com" }]
}
```

### 6. Despliegue en Vercel
```bash
npm install -g vercel
vercel
```

## Variables de entorno

Crea un archivo `.env.local` con:
```env
# PayPal
NEXT_PUBLIC_PAYPAL_CLIENT_ID=tu_client_id

# Pagos Fácil
PAGOSFACIL_API_KEY=tu_api_key
PAGOSFACIL_MERCHANT_ID=tu_merchant_id

# Base de datos (si usas Prisma)
DATABASE_URL=postgresql://user:password@host:5432/apexsport

# NextAuth (si usas autenticación)
NEXTAUTH_SECRET=tu_secret_aleatorio
NEXTAUTH_URL=http://localhost:3000
```

## Personalización

- **Nombre/marca**: Busca `ApexSport` y reemplaza con el nombre de tu tienda
- **Colores**: Edita la paleta `brand` en `tailwind.config.ts`
- **Fuentes**: Cambia el import en `globals.css` por tus fuentes preferidas
- **Productos**: Edita `src/lib/data.ts` o conecta tu base de datos
- **Contacto**: Actualiza los datos en `Footer.tsx`
