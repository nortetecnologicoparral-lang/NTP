export type DemoType = 'web' | 'menu' | 'catalog';

export interface ServiceItem {
  number: string;
  id: DemoType;
  title: string;
  summary: string;
  deliverables: string;
  targetPlanId: PlanId;
}

export interface ProjectDemo {
  id: string;
  type: DemoType;
  client: string;
  title: string;
  categoryLabel: string;
  formatLabel: string;
  year: string;
  summary: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  metrics: string;
}

export type PlanId = 'standard' | 'professional' | 'catalog';

export interface ServicePlan {
  id: PlanId;
  name: string;
  price: string;
  rawPrice: number;
  subtitle: string;
  idealFor: string;
  includes: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export interface MenuItem {
  id: string;
  category: 'Entradas' | 'Cortes' | 'Bebidas' | 'Postres';
  name: string;
  description: string;
  price: number;
  note?: string;
}

export interface CatalogProduct {
  id: string;
  category: 'Parrilla' | 'Despensa' | 'Accesorios';
  name: string;
  description: string;
  details: string;
  price: number;
  unit: string;
  origin: string;
  stockNote: string;
}

export const IMAGES = {
  heroStudio: '/src/assets/images/ntp_hero_studio_1798562748862.jpg',
  servicesMobile: '/src/assets/images/ntp_services_mobile_1798562751357.jpg',
  brasaHero: '/src/assets/images/brasa_norte_hero_1798562751768.jpg',
  brasaMenu: '/src/assets/images/brasa_norte_menu_1798562750102.jpg',
  brasaCatalog: '/src/assets/images/brasa_norte_catalog_1798562752190.jpg',
} as const;

export const INSTAGRAM_HANDLE = '@nortetecnologiaparral';
export const INSTAGRAM_URL = 'https://www.instagram.com/nortetecnologiaparral/';

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    id: 'web',
    title: 'Diseño de páginas web',
    summary:
      'Sitios personalizados para restaurantes, comercios, profesionales y negocios locales que buscan una imagen seria fuera de redes sociales.',
    deliverables: 'Portada · Servicios · Ubicación · Contacto directo',
    targetPlanId: 'professional',
  },
  {
    number: '02',
    id: 'menu',
    title: 'Menús digitales',
    summary:
      'Menús organizados, visuales y rápidos desde cualquier celular. Fáciles de leer en mesa, listos para abrir con código QR o enlace directo.',
    deliverables: 'Categorías claras · Precios legibles · Actualización sencilla',
    targetPlanId: 'standard',
  },
  {
    number: '03',
    id: 'catalog',
    title: 'Catálogos digitales',
    summary:
      'Productos, fotografías, descripciones, categorías y precios en un solo lugar para que tus clientes elijan y te escriban directo para comprar.',
    deliverables: 'Buscador y filtros · Fichas de producto · Lista de pedido',
    targetPlanId: 'catalog',
  },
];

export const PROJECTS: ProjectDemo[] = [
  {
    id: 'brasa-norte-web',
    type: 'web',
    client: 'BRASA NORTE',
    title: 'Sitio web editorial y reservaciones',
    categoryLabel: 'Página web',
    formatLabel: 'Demostración interactiva',
    year: '2026',
    summary:
      'Escaparate completo para casa de parrilla en el norte de México: filosofía al fuego, horarios, ubicación en Parral y solicitud de mesa en vivo.',
    image: IMAGES.brasaHero,
    imageAlt: 'Corte ribeye sellándose sobre brasas de mezquite en la parrilla de Brasa Norte',
    featured: true,
    metrics: 'Vista adaptable · Reserva funcional',
  },
  {
    id: 'brasa-norte-menu',
    type: 'menu',
    client: 'BRASA NORTE',
    title: 'Menú digital para mesa y celular',
    categoryLabel: 'Menú digital',
    formatLabel: 'Demostración interactiva',
    year: '2026',
    summary:
      'Carta organizada por tiempos con navegación ágil para el celular, notas de cocción y herramienta para armar la cuenta estimada de la mesa.',
    image: IMAGES.brasaMenu,
    imageAlt: 'Mesa servida con arrachera asada, tuétano, tortillas y salsa en molcajete',
    metrics: '4 categorías · Armador de pedido',
  },
  {
    id: 'brasa-norte-catalog',
    type: 'catalog',
    client: 'BRASA NORTE',
    title: 'Catálogo de despensa y parrilla',
    categoryLabel: 'Catálogo digital',
    formatLabel: 'Demostración interactiva',
    year: '2026',
    summary:
      'Tienda de consulta para productos de casa: sartenes de hierro, sales ahumadas y accesorios de piel con búsqueda, filtro y resumen de pedido.',
    image: IMAGES.brasaCatalog,
    imageAlt: 'Sartén de hierro fundido, frasco de sal ahumada, mandil de piel y tabla de nogal',
    metrics: 'Filtros y buscador · Pedido por mensaje',
  },
];

export const PLANS: ServicePlan[] = [
  {
    id: 'standard',
    name: 'Standard',
    price: '$1,499',
    rawPrice: 1499,
    subtitle: 'MXN · pago único inicial',
    idealFor: 'Negocios que necesitan su primer espacio digital claro, rápido y fácil de compartir.',
    includes: [
      'Página de presentación o menú digital esencial',
      'Diseño limpio adaptado a celular y computadora',
      'Botones directos a Instagram, teléfono o WhatsApp',
      'Horarios, ubicación y servicios principales',
      'Publicación guiada con enlace listo para compartir',
    ],
    ctaLabel: 'Elegir Standard',
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '$2,999',
    rawPrice: 2999,
    subtitle: 'MXN · pago único inicial',
    idealFor: 'Marcas locales y restaurantes que buscan una presencia editorial sólida y personalizada.',
    includes: [
      'Sitio web completo de una sola pieza con varias secciones',
      'Identidad visual a la medida con tipografía y color propios',
      'Galería fotográfica optimizada para carga rápida',
      'Sección de menú digital o servicios interactivos',
      'Formulario de contacto o reserva directa',
    ],
    highlighted: true,
    ctaLabel: 'Elegir Professional',
  },
  {
    id: 'catalog',
    name: 'Business Catalog',
    price: '$4,499',
    rawPrice: 4499,
    subtitle: 'MXN · pago único inicial',
    idealFor: 'Comercios con inventario variado que venden por catálogo y cierran pedidos por mensaje.',
    includes: [
      'Catálogo digital completo con categorías y buscador',
      'Fichas de producto con fotografía, descripción y precio',
      'Lista de selección para enviar pedido por mensaje',
      'Diseño adaptable enfocado en compra desde el celular',
      'Estructura lista para crecer con nuevos productos',
    ],
    ctaLabel: 'Elegir Business Catalog',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Nos cuentas tu negocio',
    description:
      'Platicamos por Instagram sobre qué vendes, quiénes son tus clientes y qué quieres mostrar.',
  },
  {
    number: '02',
    title: 'Diseñamos tu propuesta',
    description:
      'Armamos tu sitio, menú o catálogo con un estilo propio y revisamos juntos cada detalle.',
  },
  {
    number: '03',
    title: 'Publicamos tu espacio',
    description:
      'Dejamos tu página en línea, rápida en celulares y lista para compartir en redes o código QR.',
  },
];

export const BRASA_MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    category: 'Entradas',
    name: 'Tuétano a la brasa',
    description: 'Canoa de tuétano asado al mezquite con pan campesino tostado y salsa tatemada.',
    price: 220,
    note: 'Para compartir',
  },
  {
    id: 'm2',
    category: 'Entradas',
    name: 'Queso fundido del norte',
    description: 'Queso regional chihuahua fundido en hierro con chorizo artesanal y tortillas de harina.',
    price: 185,
  },
  {
    id: 'm3',
    category: 'Entradas',
    name: 'Chiles güeros rellenos',
    description: 'Tatemados al fuego directo, rellenos de queso asadero y salsa cítrica de la casa.',
    price: 155,
    note: 'Picor medio',
  },
  {
    id: 'm4',
    category: 'Cortes',
    name: 'Ribeye de la casa · 450 g',
    description: 'Corte grueso sellado sobre brasa viva de encino, acompañado de sal gruesa y cebollines.',
    price: 590,
    note: 'Especialidad',
  },
  {
    id: 'm5',
    category: 'Cortes',
    name: 'Arrachera norteña · 320 g',
    description: 'Marinada ligeramente en cítricos, servida con guacamole rústico y frijoles charros.',
    price: 380,
  },
  {
    id: 'm6',
    category: 'Cortes',
    name: 'Diezmillo al carbón · 400 g',
    description: 'Cocción pausada con costra de especias secas, mantequilla de ajo asado y salsa molcajeteada.',
    price: 420,
  },
  {
    id: 'm7',
    category: 'Bebidas',
    name: 'Sotol con naranja quemada',
    description: 'Destilado de Chihuahua, jugo fresco de naranja asada, romero y escarcha de sal de chile.',
    price: 175,
    note: 'Regional',
  },
  {
    id: 'm8',
    category: 'Bebidas',
    name: 'Limonada de hierbabuena',
    description: 'Agua mineral, limón eureka recién exprimido y jarabe ligero de la casa.',
    price: 68,
  },
  {
    id: 'm9',
    category: 'Bebidas',
    name: 'Café de olla en prensa',
    description: 'Grano tostado oscuro con piloncillo y rama de canela, servido caliente en barro.',
    price: 75,
  },
  {
    id: 'm10',
    category: 'Postres',
    name: 'Pay de nuez de la región',
    description: 'Base crujiente de mantequilla, nuez caramelizada y bola de helado de vainilla natural.',
    price: 145,
  },
  {
    id: 'm11',
    category: 'Postres',
    name: 'Durazno asado al fuego',
    description: 'Glaseado con miel de piloncillo, queso mascarpone batido y tierra de almendra tostada.',
    price: 130,
  },
];

export const BRASA_CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'c1',
    category: 'Parrilla',
    name: 'Sartén de hierro fundido 26 cm',
    description: 'Curado a mano para soportar fuego directo, horno o estufa con retención uniforme de calor.',
    details: 'Ideal para sellar cortes, preparar tuétanos o llevar queso fundido directamente a la mesa. Peso aproximado 2.4 kg.',
    price: 1290,
    unit: 'Pieza',
    origin: 'Forja nacional',
    stockNote: 'Disponible en tienda',
  },
  {
    id: 'c2',
    category: 'Parrilla',
    name: 'Tabla de nogal americano',
    description: 'Madera maciza con canal recolector de jugos y acabado en aceite mineral grado alimenticio.',
    details: 'Medidas 45 × 30 cm con espesor de 3.2 cm. Diseñada para trinchar cortes calientes sin dañar el filo del cuchillo.',
    price: 980,
    unit: 'Pieza',
    origin: 'Chihuahua',
    stockNote: 'Disponible en tienda',
  },
  {
    id: 'c3',
    category: 'Despensa',
    name: 'Sal de mar ahumada al mezquite',
    description: 'Cristales gruesos ahumados lentamente durante 12 horas para terminar carnes y vegetales.',
    details: 'Frasco de vidrio con tapa de corcho natural. Contenido neto 180 g. Sin conservadores ni saborizantes añadidos.',
    price: 215,
    unit: 'Frasco 180 g',
    origin: 'Lote pequeño',
    stockNote: 'Disponible en tienda',
  },
  {
    id: 'c4',
    category: 'Despensa',
    name: 'Mezcla seca de pimienta y chile',
    description: 'Sazonador balanceado de pimienta negra quebrada, ajo deshidratado y toque suave de chiltepín.',
    details: 'Pensado para crear una costra aromática sobre ribeye, diezmillo o pollo a la brasa. Contenido neto 140 g.',
    price: 195,
    unit: 'Frasco 140 g',
    origin: 'Receta Brasa Norte',
    stockNote: 'Disponible en tienda',
  },
  {
    id: 'c5',
    category: 'Accesorios',
    name: 'Mandil de piel color tabaco',
    description: 'Piel curtida flexible con correas cruzadas ajustables y herrajes en latón envejecido.',
    details: 'Protección cómoda para largas tardes frente al asador. Incluye bolsillo frontal para pinzas o termómetro.',
    price: 1650,
    unit: 'Pieza',
    origin: 'Taller artesanal',
    stockNote: 'Bajo pedido · 3 días',
  },
  {
    id: 'c6',
    category: 'Accesorios',
    name: 'Kit de iniciación Brasa Norte',
    description: 'Selección curada: sal ahumada, sazonador de la casa y tabla compacta para presentar.',
    details: 'Presentación en caja kraft lista para regalo. Reúne los esenciales de la mesa del norte.',
    price: 1180,
    unit: 'Paquete',
    origin: 'Edición de casa',
    stockNote: 'Disponible en tienda',
  },
];
