import { PrismaClient, Category } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed...");

  // ─── Limpiar datos existentes ─────────────────────────────────────────────
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.product.deleteMany();

  // ─── Productos ───────────────────────────────────────────────────────────
  const products = await prisma.product.createMany({
    data: [
      {
        name: "Whey Protein Gold",
        slug: "whey-protein-gold",
        category: Category.proteina,
        categoryLabel: "Proteína",
        price: 45.99,
        description: "24g de proteína por servicio. Sabor chocolate.",
        details:
          "Suero de leche de alta calidad con perfil completo de aminoácidos. Ideal post-entrenamiento para maximizar la recuperación y el crecimiento muscular.",
        image:
          "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&q=80",
        badge: "Más vendido",
        stock: 48,
      },
      {
        name: "Creatina Monohidrato",
        slug: "creatina-monohidrato",
        category: Category.creatina,
        categoryLabel: "Creatina",
        price: 22.50,
        description: "500g micronizada. Mayor fuerza y potencia.",
        details:
          "Creatina monohidrato micronizada de grado farmacéutico. Aumenta la fuerza, la potencia explosiva y acelera la recuperación entre series.",
        image:
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
        stock: 60,
      },
      {
        name: "Pre-Workout Explosive",
        slug: "pre-workout-explosive",
        category: Category.preworkout,
        categoryLabel: "Pre-workout",
        price: 34.99,
        description: "Cafeína + beta-alanina. Energía máxima.",
        details:
          "Fórmula avanzada con 300mg de cafeína, beta-alanina y L-citrulina. Aumenta la energía, el enfoque mental y el flujo sanguíneo hacia el músculo.",
        image:
          "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=400&q=80",
        badge: "Nuevo",
        stock: 30,
      },
      {
        name: "Multivitamínico Sport",
        slug: "multivitaminico-sport",
        category: Category.vitaminas,
        categoryLabel: "Vitaminas",
        price: 18.90,
        description: "90 cápsulas. Fórmula completa para deportistas.",
        details:
          "Complejo vitamínico y mineral diseñado específicamente para atletas con altos requerimientos nutricionales.",
        image:
          "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&q=80",
        stock: 100,
      },
      {
        name: "Fat Burner Extreme",
        slug: "fat-burner-extreme",
        category: Category.perdida,
        categoryLabel: "Pérdida de peso",
        price: 29.99,
        description: "60 cápsulas. Termogénico con L-carnitina.",
        details:
          "Termogénico de alta potencia con extracto de té verde, L-carnitina y cafeína natural. Acelera el metabolismo y favorece la oxidación de grasas.",
        image:
          "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=400&q=80",
        stock: 45,
      },
      {
        name: "Caseína Nocturna",
        slug: "caseina-nocturna",
        category: Category.proteina,
        categoryLabel: "Proteína",
        price: 38.50,
        description: "1kg absorción lenta. Ideal antes de dormir.",
        details:
          "Proteína de digestión lenta que libera aminoácidos durante 7-8 horas. Previene el catabolismo muscular nocturno.",
        image:
          "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80",
        stock: 25,
      },
      {
        name: "BCAA Instantáneo",
        slug: "bcaa-instantaneo",
        category: Category.proteina,
        categoryLabel: "Proteína",
        price: 26.90,
        description: "300g. Aminoácidos esenciales 2:1:1.",
        details:
          "Aminoácidos de cadena ramificada en ratio óptimo 2:1:1. Reduce el daño muscular y acelera la recuperación.",
        image:
          "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&q=80",
        stock: 55,
      },
      {
        name: "Omega 3 Ultra",
        slug: "omega-3-ultra",
        category: Category.vitaminas,
        categoryLabel: "Vitaminas",
        price: 14.50,
        description: "120 perlas. 1000mg EPA+DHA.",
        details:
          "Aceite de pescado de alta pureza con concentración elevada de EPA y DHA. Beneficios cardiovasculares y antiinflamatorios.",
        image:
          "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&q=80",
        stock: 80,
      },
      {
        name: "Mass Gainer Hardcore",
        slug: "mass-gainer-hardcore",
        category: Category.proteina,
        categoryLabel: "Proteína",
        price: 52.00,
        description: "3kg. Volumen y masa muscular.",
        details:
          "Ganador de masa con 1250 kcal por servicio, 50g de proteína y 250g de carbohidratos complejos.",
        image:
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
        stock: 20,
      },
      {
        name: "L-Carnitina Líquida",
        slug: "l-carnitina-liquida",
        category: Category.perdida,
        categoryLabel: "Pérdida de peso",
        price: 19.99,
        description: "1500ml. Quema grasa. Sabor limón.",
        details:
          "L-Carnitina en formato líquido de absorción inmediata. Facilita el transporte de ácidos grasos a las mitocondrias.",
        image:
          "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=400&q=80",
        stock: 35,
      },
      {
        name: "Creatina HCL",
        slug: "creatina-hcl",
        category: Category.creatina,
        categoryLabel: "Creatina",
        price: 31.00,
        description: "120 cápsulas. Mayor solubilidad.",
        details:
          "Clorhidrato de creatina con solubilidad 59 veces mayor que la monohidrato. Sin retención de agua ni molestias digestivas.",
        image:
          "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=400&q=80",
        stock: 40,
      },
      {
        name: "Pre-Workout Stim-Free",
        slug: "pre-workout-stim-free",
        category: Category.preworkout,
        categoryLabel: "Pre-workout",
        price: 29.50,
        description: "Sin cafeína. Pump y resistencia.",
        details:
          "Pre-entreno libre de estimulantes con L-citrulina, beta-alanina y glicerol. Máximo pump sin afectar el sueño.",
        image:
          "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80",
        badge: "Sin cafeína",
        stock: 28,
      },
    ],
  });

  // ─── Blog posts ──────────────────────────────────────────────────────────
  const posts = await prisma.blogPost.createMany({
    data: [
      {
        slug: "cuanta-proteina-necesitas",
        title: "¿Cuánta proteína necesitas al día realmente?",
        excerpt:
          "La cantidad óptima depende de tu peso, objetivos y nivel de entrenamiento.",
        content: `La proteína es el macronutriente más importante para quienes practican deporte con regularidad. La recomendación general oscila entre 1.6g y 2.2g por kilogramo de peso corporal al día para personas activas.\n\nSin embargo, este rango puede variar según factores como:\n\n- **Objetivo**: ganar músculo requiere más proteína que mantener el peso.\n- **Nivel de entrenamiento**: atletas avanzados pueden necesitar más.\n- **Edad**: a partir de los 40 años aumentan los requerimientos para contrarrestar la sarcopenia.\n\nLa mejor estrategia es distribuir la ingesta en 3-4 comidas al día, asegurando al menos 20-30g por comida para maximizar la síntesis proteica muscular.`,
        category: "Nutrición",
        image:
          "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80",
        readTime: "5 min",
      },
      {
        slug: "mejor-momento-creatina",
        title: "El mejor momento para tomar creatina",
        excerpt:
          "¿Antes o después de entrenar? La ciencia tiene una respuesta clara.",
        content: `Durante años, el debate sobre el timing de la creatina ha generado confusión. La evidencia científica actual sugiere que tomar creatina **después del entrenamiento** puede ser ligeramente más beneficioso, aunque la consistencia diaria es lo más importante.\n\nLo que sí está claro:\n\n- La fase de carga (20g/día durante 5-7 días) satura los depósitos más rápido.\n- El mantenimiento con 3-5g/día es igual de efectivo a largo plazo.\n- Tomarla con carbohidratos mejora la absorción.`,
        category: "Rendimiento",
        image:
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80",
        readTime: "4 min",
      },
      {
        slug: "suplementos-antes-dormir",
        title: "Sueño y suplementos: qué tomar antes de dormir",
        excerpt:
          "La recuperación nocturna es clave. Descubre qué suplementos maximizan tu descanso.",
        content: `El sueño es el período más anabólico del día. Optimizarlo con los suplementos correctos puede marcar una gran diferencia en tu progreso.\n\nLos mejores suplementos nocturnos:\n\n- **Caseína micelar**: proteína de digestión lenta que alimenta los músculos durante 7-8 horas.\n- **Magnesio glicinato**: mejora la calidad del sueño y reduce los calambres.\n- **ZMA**: combinación de zinc, magnesio y vitamina B6 que apoya la producción de testosterona.`,
        category: "Recuperación",
        image:
          "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
        readTime: "6 min",
      },
      {
        slug: "termogenicos-guia-completa",
        title: "Termogénicos: guía completa para principiantes",
        excerpt:
          "Todo lo que necesitas saber antes de empezar con quemadores de grasa.",
        content: `Los termogénicos son suplementos diseñados para aumentar la temperatura corporal y acelerar el metabolismo, favoreciendo la quema de grasa. No son magia, pero pueden ser un apoyo útil dentro de un plan de nutrición y ejercicio bien estructurado.\n\nIngredientes comunes y su efecto:\n\n- **Cafeína**: aumenta el gasto energético y la movilización de grasas.\n- **Extracto de té verde**: rico en EGCG, potencia el efecto de la cafeína.\n- **L-carnitina**: transporta ácidos grasos a las mitocondrias para usarlos como energía.`,
        category: "Pérdida de peso",
        image:
          "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
        readTime: "8 min",
      },
      {
        slug: "electrolitos-el-suplemento-ignorado",
        title: "Electrolitos: el suplemento que muchos ignoran",
        excerpt:
          "Mantener el equilibrio de sales minerales es fundamental para el rendimiento.",
        content: `Durante el ejercicio intenso puedes perder entre 1 y 2 litros de sudor por hora, junto con sodio, potasio, magnesio y cloro. Reemplazar solo el agua sin los electrolitos puede empeorar el rendimiento e incluso causar hiponatremia.\n\nCuándo suplementar:\n\n- Sesiones de más de 60 minutos.\n- Entrenamientos en ambientes calurosos y húmedos (como Costa Rica).\n- Deportes de resistencia: running, ciclismo, triatlón.`,
        category: "Hidratación",
        image:
          "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600&q=80",
        readTime: "4 min",
      },
      {
        slug: "vitaminas-y-deporte",
        title: "Vitaminas y deporte: cuáles son realmente útiles",
        excerpt:
          "No todas las vitaminas tienen el mismo impacto en el rendimiento deportivo.",
        content: `El mercado de vitaminas deportivas puede ser confuso. Muchos suplementos contienen vitaminas a dosis muy superiores a las necesidades reales, sin beneficio adicional.\n\nLas que sí tienen evidencia sólida en deportistas:\n\n- **Vitamina D**: esencial para la función muscular y la salud ósea. Deficiencia muy común en personas que entrenan en interiores.\n- **Vitamina C**: antioxidante que apoya la recuperación y el sistema inmune.\n- **Vitaminas del grupo B**: clave para el metabolismo energético.`,
        category: "Ciencia",
        image:
          "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&q=80",
        readTime: "7 min",
      },
    ],
  });

  console.log(`✅ ${products.count} productos creados`);
  console.log(`✅ ${posts.count} artículos de blog creados`);
  console.log("🎉 Seed completado exitosamente");
}

main()
  .catch((e) => {
    console.error("❌ Error en seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
