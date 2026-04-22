# Guía de despliegue — ApexSport

## Configuración rápida (local → producción)

---

## 1. Base de datos: Supabase (gratuito)

1. Ve a [supabase.com](https://supabase.com) y crea una cuenta
2. Crea un nuevo proyecto (elige la región más cercana a Costa Rica: **East US**)
3. En **Settings → Database**, copia la **Connection string (URI)**
4. Pégala en tu `.env.local`:
   ```
   DATABASE_URL="postgresql://postgres:[TU_PASSWORD]@db.[REF].supabase.co:5432/postgres"
   ```
5. Ejecuta las migraciones:
   ```bash
   npx prisma migrate deploy
   npm run db:seed
   ```

---

## 2. PayPal

### Credenciales Sandbox (desarrollo)
1. Ve a [developer.paypal.com](https://developer.paypal.com/dashboard)
2. Crea una app en **Apps & Credentials → Create App**
3. Copia el **Client ID** y **Client Secret** de Sandbox

### Credenciales Live (producción)
1. Cambia el toggle a **Live** en el mismo panel
2. Copia las credenciales Live

### Variables de entorno:
```env
NEXT_PUBLIC_PAYPAL_CLIENT_ID="AZxxxxx"   # Mismo valor para sandbox y live
PAYPAL_CLIENT_ID="AZxxxxx"
PAYPAL_CLIENT_SECRET="EKxxxxx"
```

> **Nota:** En `src/app/api/pagos/paypal/route.ts` el SDK usa automáticamente
> `sandbox.paypal.com` en desarrollo y `api-m.paypal.com` en producción
> según `NODE_ENV`.

---

## 3. Pagos Fácil

1. Regístrate en [pagosfacil.cr](https://pagosfacil.cr) como comercio
2. Solicita tus credenciales API desde el panel de administración
3. Configura la URL de webhook en tu cuenta de Pagos Fácil:
   ```
   https://TU-DOMINIO.vercel.app/api/pagos/webhook
   ```
4. Agrega tus credenciales:
   ```env
   PAGOSFACIL_API_KEY="tu_api_key"
   PAGOSFACIL_MERCHANT_ID="tu_merchant_id"
   ```

---

## 4. Despliegue en Vercel

### Opción A: CLI (recomendado)
```bash
# Instala Vercel CLI
npm i -g vercel

# Despliega (primera vez)
vercel

# Despliega a producción
vercel --prod
```

### Opción B: GitHub (despliegue automático)
1. Sube tu proyecto a GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit"
   git remote add origin https://github.com/TU_USUARIO/apexsport.git
   git push -u origin main
   ```
2. Ve a [vercel.com](https://vercel.com) → **New Project**
3. Importa tu repositorio de GitHub
4. Vercel detecta Next.js automáticamente

### Variables de entorno en Vercel
En el panel de Vercel → tu proyecto → **Settings → Environment Variables**, agrega:

| Variable | Valor |
|---|---|
| `DATABASE_URL` | Tu connection string de Supabase |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | Client ID de PayPal Live |
| `PAYPAL_CLIENT_ID` | Client ID de PayPal Live |
| `PAYPAL_CLIENT_SECRET` | Secret de PayPal Live |
| `PAGOSFACIL_API_KEY` | API Key de Pagos Fácil |
| `PAGOSFACIL_MERCHANT_ID` | Merchant ID de Pagos Fácil |
| `NEXT_PUBLIC_APP_URL` | `https://TU-DOMINIO.vercel.app` |

### Migración en producción
Después de configurar las variables, ejecuta desde tu máquina local:
```bash
DATABASE_URL="tu_supabase_url" npx prisma migrate deploy
DATABASE_URL="tu_supabase_url" npm run db:seed
```

---

## 5. Dominio personalizado (opcional)

En Vercel → tu proyecto → **Settings → Domains**:
1. Agrega tu dominio: `apexsport.cr`
2. Copia los registros DNS que Vercel te indica
3. Configúralos en tu registrador de dominio (ej. NIC.cr)
4. Actualiza `NEXT_PUBLIC_APP_URL` a `https://apexsport.cr`

---

## 6. Checklist final antes de lanzar

- [ ] Variables de entorno configuradas en Vercel
- [ ] Base de datos migrada y con seed
- [ ] PayPal en modo **Live** (no Sandbox)
- [ ] URL de webhook configurada en Pagos Fácil
- [ ] Dominio personalizado apuntando a Vercel
- [ ] Prueba de compra completa de extremo a extremo
- [ ] Imágenes de productos reales subidas a Cloudinary

---

## Comandos útiles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run db:studio    # Panel visual de la base de datos
npm run db:seed      # Repoblar base de datos
npx prisma studio    # Explorador de datos
vercel logs          # Ver logs de producción
```
