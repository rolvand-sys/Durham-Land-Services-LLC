import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'dls-v3',
  updatedAt: '2026-12-21T18:50:00.000Z',
  theme: {
    primaryColor: '#D4C5A8',
    primaryDarkColor: '#C2B08E',
    accentColor: '#D4C5A8',
    lightGreenColor: '#8A9D87',
    darkSurfaceColor: '#2D3E34',
    darkCardColor: '#384C40',
  },
  business: {
    businessName: 'Durham Land Services, LLC',
    shortName: 'Durham Land Services',
    brandMonogram: 'DLS',
    ownerName: 'Dean Durham',
    assistantName: 'Lena',
    primaryKeyword: {
      en: 'Forestry Mulching & Excavation',
      es: 'Triturado Forestal y Excavación',
    },
    cityState: 'Lake Wales, FL',
    serviceArea:
      'Polk, Highlands, Osceola & Hardee Counties, FL (Lake Wales, Babson Park, Frostproof, Winter Haven, Bartow, Haines City & surrounding areas)',
    serviceCities: [
      'Lake Wales, FL',
      'Babson Park, FL',
      'Frostproof, FL',
      'Winter Haven, FL',
      'Bartow, FL',
      'Haines City, FL',
    ],
    phone: '(863) 241-9707',
    phoneHref: 'tel:+18632419707',
    email: 'dean@durhamlandservices.com',
    operatingHours: {
      en: 'By Appointment · Request Quote Online',
      es: 'Con Cita · Solicitar Cotización en Línea',
    },
    googleRating: 5.0,
    googleReviewCount: 10,
    googleRatingLabel: {
      en: '5.0 ★ · 10 Google Reviews · Licensed & Insured',
      es: '5.0 ★ · 10 Reseñas en Google · Licenciados y Asegurados',
    },
    logoUrl: '',
    heroImageUrl: '/assets/dls/work-01.jpg',
    assistantAvatarUrl: '/assets/dls/lena-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, driveway or pad prep',
        subtitleEs: 'Lote residencial, entrada o plataforma',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre brush clearing, dirt work & grading',
        subtitleEs: 'Desmonte, movimiento de tierra y nivelación (1/2 acre)',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre forestry mulching or excavation prep',
        subtitleEs: 'Triturado forestal o excavación completa de 1 acre',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Homestead, pasture or fence-line clearing',
        subtitleEs: 'Finca, potrero o líneas de cerca',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Acreage & ranch tracts',
        subtitleEs: 'Descuento multi-acre · Fincas y terrenos extensos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Tall Weeds',
        labelEs: 'Maleza Ligera y Hierba Alta',
        descriptionEn: 'Overgrown grass, briars, small saplings & fence-line regrowth',
        descriptionEs: 'Pasto crecido, zarzas, brotes pequeños y cercas cubiertas',
        fixedRates: {
          '0.25': [1100, 1300],
          '0.50': [1250, 1550],
          '1.00': [1650, 2100],
          '2.00': [3000, 3800],
        },
        perAcreRange: [1450, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Palmetto & Scrub',
        labelEs: 'Palmetto y Matorral Medio',
        descriptionEn: 'Saw palmetto, dense scrub, vines & saplings up to 4"–5" trunk',
        descriptionEs: 'Palmetto, matorral espeso, enredaderas y árboles hasta 4"–5"',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1450, 1850],
          '1.00': [2100, 2650],
          '2.00': [3900, 4900],
        },
        perAcreRange: [1850, 2350],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber & Debris',
        labelEs: 'Arboleda Densa y Escombros',
        descriptionEn: 'Thick pine & oak understory, windfall, dense trees & heavy cleanup',
        descriptionEs: 'Pinos y robles densos, ramas caídas y limpieza pesada',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2650, 3400],
          '2.00': [5000, 6400],
        },
        perAcreRange: [2400, 3100],
      },
    ],
    addons: [
      {
        id: 'grading',
        icon: 'shovel',
        price: 650,
        labelEn: 'Excavation, Dirt Work & Rough Grading',
        labelEs: 'Excavación, Tierra y Nivelación',
        descriptionEn: 'Building pads, trenching, drainage slopes & smooth site leveling',
        descriptionEs: 'Plataformas, zanjas, pendientes de drenaje y nivelación de terreno',
      },
      {
        id: 'aggregate',
        icon: 'truck',
        price: 550,
        labelEn: 'Aggregate Spreading & Driveway Prep',
        labelEs: 'Esparcido de Agregados y Entradas',
        descriptionEn: 'Spread & grade shell, gravel, millings or crushed rock driveways & lanes',
        descriptionEs: 'Esparcido y nivelación de grava, conchilla o roca triturada para accesos',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 450,
        labelEn: 'Skidsteer Cleanup & Debris Handling',
        labelEs: 'Limpieza con Skidsteer y Escombros',
        descriptionEn: 'Clear downed timber, storm debris & overgrown brush piles cleanly',
        descriptionEs: 'Limpieza de árboles caídos, ramas de tormenta y montones de maleza',
      },
      {
        id: 'fence',
        icon: 'wrench',
        price: 400,
        labelEn: 'Perimeter & Fence-Line Clearing',
        labelEs: 'Limpieza de Perímetro y Cercas',
        descriptionEn: 'Open clean boundary corridors along acreage lines and pasture fencing',
        descriptionEs: 'Franja limpia junto a linderos y cercas de propiedades rurales',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Forestry Mulching, Excavating & Dirt Work · Lake Wales, FL',
        es: 'Triturado Forestal, Excavación y Movimiento de Tierra · Lake Wales, FL',
      },
      licensedLabel: {
        en: 'Licensed & Insured',
        es: 'Licenciados y Asegurados',
      },
      spanishBadge: {
        en: 'Kubota SVL97-2 · Fecon Blackhawk',
        es: 'Kubota SVL97-2 · Fecon Blackhawk',
      },
      subheadline: {
        en: 'Licensed and insured forestry mulching, excavating, aggregate spreading, dirt work, and skidsteer services in Lake Wales and Polk County, FL. Run by owner Dean Durham with our Kubota SVL97-2 track loader, Fecon Blackhawk mulcher, and Kubota compact excavator.',
        es: 'Servicios licenciados y asegurados de triturado forestal, excavación, esparcido de agregados, movimiento de tierra y skidsteer en Lake Wales y el Condado de Polk, FL. Operado por Dean Durham con Kubota SVL97-2, cabezal Fecon Blackhawk y excavadora Kubota.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (863) 241-9707',
        es: 'Llamar (863) 241-9707',
      },
      serviceAreaPrefix: {
        en: 'Serving Lake Wales & Polk County, FL',
        es: 'Sirviendo Lake Wales y el Condado de Polk, FL',
      },
      formTitle: {
        en: 'Request Your Free On-Site Estimate',
        es: 'Solicita Tu Estimado Gratis en Sitio',
      },
      formSubtitle: {
        en: 'Tell Dean Durham about your Lake Wales or Polk County property and pick a time for an on-site walk and written estimate.',
        es: 'Cuéntale a Dean Durham sobre tu propiedad en Lake Wales o el Condado de Polk y agenda una visita para recibir tu cotización.',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Budgeting · Free Estimates',
        es: 'Presupuesto Transparente · Estimados Gratis',
      },
      title: {
        en: 'Durham Land Services Lot Estimator',
        es: 'Calculadora de Desmonte y Excavación',
      },
      subtitle: {
        en: 'Get a preliminary ballpark estimate for forestry mulching, excavation, aggregate spreading, dirt work, or skidsteer clearing.',
        es: 'Obtén un rango preliminar para triturado forestal, excavación, esparcido de agregados, movimiento de tierra o skidsteer.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Final pricing is confirmed by Dean Durham after walking your Lake Wales or Polk County property.',
        es: 'Valores preliminares de referencia. El precio final lo confirma Dean Durham tras evaluar tu terreno en Lake Wales o el Condado de Polk.',
      },
      lockFormTitle: {
        en: 'Save Your Estimate',
        es: 'Guarda Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Send this preliminary range directly to Dean Durham to schedule your property walkthrough.',
        es: 'Envía este estimado preliminar a Dean Durham para coordinar la visita a tu propiedad.',
      },
    },
    calendar: {
      kicker: {
        en: 'Property Walkthroughs',
        es: 'Visitas al Terreno',
      },
      title: {
        en: 'Schedule a Free On-Site Evaluation',
        es: 'Agenda Tu Evaluación Gratuita en Sitio',
      },
      subtitle: {
        en: 'Pick a preferred window below to review your lot scope, access points, excavation or aggregate needs in Lake Wales and Polk County.',
        es: 'Elige un horario preferido para revisar el alcance, accesos y necesidades de triturado, excavación o agregados en Lake Wales y Polk.',
      },
    },
    services: {
      kicker: {
        en: 'Licensed & Insured · Lake Wales, FL',
        es: 'Licenciados y Asegurados · Lake Wales, FL',
      },
      title: {
        en: 'Forestry Mulching, Excavating & Dirt Work',
        es: 'Triturado Forestal, Excavación y Movimiento de Tierra',
      },
      subtitle: {
        en: 'Complete land services powered by our Kubota SVL97-2 with Fecon Blackhawk forestry mulcher and Kubota compact excavator—ready for residential lots, driveways, and acreage.',
        es: 'Servicios integrales de terreno con nuestra Kubota SVL97-2 con cabezal Fecon Blackhawk y excavadora compacta Kubota para lotes residenciales, entradas y fincas.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Polk County Field Work · 9 Photos',
        es: 'Trabajos Reales en Polk County · 9 Fotos',
      },
      title: {
        en: 'Durham Land Services in Action',
        es: 'Durham Land Services en Acción',
      },
      subtitle: {
        en: 'Real forestry mulching, lakefront clearing, access lane, and before-and-after project photos featuring our Kubota SVL97-2 and Fecon Blackhawk mulcher.',
        es: 'Fotos reales de triturado forestal, limpieza frente al lago, apertura de caminos y transformaciones antes y después con nuestra Kubota SVL97-2 y cabezal Fecon Blackhawk.',
      },
    },
    reviews: {
      kicker: {
        en: '5.0 ★ on Google · 10 Verified Reviews',
        es: '5.0 ★ en Google · 10 Reseñas Verificadas',
      },
      title: {
        en: 'What Local Clients Say',
        es: 'Lo Que Dicen Nuestros Clientes',
      },
      subtitle: {
        en: 'Real 5-star Google reviews from homeowners and property owners across Lake Wales and Central Florida praising Dean Durham for punctuality, fair pricing, communication, and clean results.',
        es: 'Reseñas reales de 5 estrellas en Google de propietarios en Lake Wales y Florida Central que destacan la puntualidad, precios justos, comunicación y calidad del trabajo de Dean Durham.',
      },
      leaveReviewNote: {
        en: 'Proudly serving Lake Wales, Babson Park & Polk County — Licensed & Insured · Active FL LLC #L22000320027.',
        es: 'Sirviendo con orgullo Lake Wales, Babson Park y el Condado de Polk — Licenciados y Asegurados · FL LLC Activa #L22000320027.',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Forestry Mulching, Excavation & Dirt Work FAQ',
        es: 'Preguntas Frecuentes Sobre Nuestros Servicios',
      },
      subtitle: {
        en: 'Answers about our equipment, licensed & insured coverage, service area around Lake Wales, FL, and how to get a quote from Dean Durham.',
        es: 'Respuestas sobre nuestro equipo, cobertura licenciada y asegurada, área de servicio en Lake Wales, FL y cómo cotizar con Dean Durham.',
      },
    },
    footer: {
      tagline: {
        en: 'Durham Land Services, LLC — Licensed & insured forestry mulching, excavating, aggregate spreading, dirt work & skidsteer services in Lake Wales, FL.',
        es: 'Durham Land Services, LLC — Triturado forestal, excavación, esparcido de agregados, movimiento de tierra y skidsteer licenciados y asegurados en Lake Wales, FL.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Lena with Durham Land Services, LLC in Lake Wales, FL. Ask me about forestry mulching, excavation, aggregate spreading, dirt work, or schedule a free walkthrough with Dean!",
      welcomeEs:
        '¡Hola! Soy Lena de Durham Land Services, LLC en Lake Wales, FL. Pregúntame por triturado forestal, excavación, esparcido de agregados, movimiento de tierra o agenda una visita gratis con Dean.',
      extraInstructions:
        'You are Lena, the friendly bilingual virtual assistant for Durham Land Services, LLC — an active, licensed, and insured Florida LLC (#L22000320027) based at 402 Doherty Drive, Lake Wales, FL 33898 (Polk County, Central Florida). Owner: Dean Durham. Direct Phone: (863) 241-9707. Direct Email: dean@durhamlandservices.com. Google Rating: 5.0 stars across 10 verified Google reviews (clients consistently praise Dean for punctuality, fair pricing, great communication, clearing abandoned blueberry fields, fallen oaks/pines, fire breaks, wide access paths, and underbrush mulching). Google Business Profile: https://maps.app.goo.gl/GfQJXvgFScDHoRz7A. Facebook (1,538 followers): https://www.facebook.com/p/Durham-Land-Services-LLC-100084395760100/. Instagram: https://www.instagram.com/durhamlandservicesllc/. Equipment: Kubota SVL97-2 compact track loader with Fecon Blackhawk forestry mulcher head AND Kubota compact excavator with grading blade. Services: Forestry Mulching, Excavation / Excavating, Aggregate Spreading (gravel, shell, millings, rock), Dirt Work & Rough Grading, Skidsteer Services, Fence-Line & Perimeter Clearing, Driveway Prep & Storm Debris Cleanup. Service Area: Lake Wales, Babson Park, Frostproof, Winter Haven, Bartow, Haines City, and Polk, Highlands, Osceola & Hardee Counties, FL. Note: Do NOT invent operating hours—direct visitors who ask for hours or scheduling to call Dean at (863) 241-9707, email dean@durhamlandservices.com, or book a walkthrough on the page. Preliminary estimator ballpark figures: Minimum mobilization is $1,100; 1/4 acre ~$1,100–$1,650, 1/2 acre ~$1,250–$2,250, 1 acre ~$1,650–$3,400, 2 acres ~$3,000–$6,400, 5+ acres get a 12% bulk discount ($1,450–$3,100/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of sending one long block of text.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Forestry Mulching',
      titleEs: 'Triturado Forestal',
      summaryEn:
        'Single-step mulching with our Kubota SVL97-2 and Fecon Blackhawk forestry mulcher head turns dense brush, palmetto, and saplings into nutrient-rich ground cover.',
      summaryEs:
        'Triturado en un solo paso con nuestra Kubota SVL97-2 y cabezal Fecon Blackhawk que convierte maleza, palmetto y brotes en cobertura orgánica limpia.',
      highlightsEn: [
        'Preserves topsoil & prevents erosion',
        'No unsightly burn piles or hauling fees',
        'Selectively clears around mature oaks & pines',
      ],
      highlightsEs: [
        'Preserva el suelo y evita erosión',
        'Sin quemas ni costos de acarreo',
        'Protege robles y pinos maduros',
      ],
    },
    {
      id: 'excavating',
      number: '02',
      icon: 'shovel',
      titleEn: 'Excavation & Trenching',
      titleEs: 'Excavación y Zanjado',
      summaryEn:
        'Precision excavating with our Kubota compact excavator for footings, drainage ditches, culverts, stump digging, and tight residential or rural access sites.',
      summaryEs:
        'Excavación precisa con nuestra excavadora compacta Kubota para cimientos, zanjas de drenaje, alcantarillas y retiro de tocones en sitios de acceso reducido.',
      highlightsEn: [
        'Clean grading blade finish',
        'Tight-access compact excavator',
        'Drainage, culverts & site prep',
      ],
      highlightsEs: [
        'Acabado limpio con hoja niveladora',
        'Excavadora compacta para accesos estrechos',
        'Drenaje, alcantarillas y preparación de sitio',
      ],
    },
    {
      id: 'aggregate-spreading',
      number: '03',
      icon: 'layers',
      titleEn: 'Aggregate Spreading',
      titleEs: 'Esparcido de Agregados',
      summaryEn:
        'Even spreading, crowning, and grading of crushed rock, shell, gravel, or asphalt millings for long driveways, parking pads, barns, and farm lanes.',
      summaryEs:
        'Esparcido uniforme, bombeo y nivelación de roca triturada, conchilla, grava o fresado de asfalto para entradas, estacionamientos, galpones y caminos rurales.',
      highlightsEn: [
        'Smooth crowned driveways for drainage',
        'Shell, gravel, millings & crushed rock',
        'Ideal for residential & ranch lanes',
      ],
      highlightsEs: [
        'Entradas niveladas con buen drenaje',
        'Conchilla, grava, fresado y roca triturada',
        'Ideal para accesos residenciales y fincas',
      ],
    },
    {
      id: 'dirt-work',
      number: '04',
      icon: 'layers',
      titleEn: 'Dirt Work & Rough Grading',
      titleEs: 'Movimiento de Tierra y Nivelación',
      summaryEn:
        'Shape building pads, level uneven yards, backfill washouts, and prepare proper drainage slopes across Lake Wales and Polk County properties.',
      summaryEs:
        'Preparamos plataformas de construcción, nivelamos patios irregulares, rellenamos socavones y conformamos pendientes de drenaje en Lake Wales y Polk County.',
      highlightsEn: [
        'Homesite, shop & pole-barn pads',
        'Drainage slope correction',
        'Backfilling & yard re-grading',
      ],
      highlightsEs: [
        'Plataformas para casas y galpones',
        'Corrección de pendientes y drenaje',
        'Relleno y renivelación de terrenos',
      ],
    },
    {
      id: 'skidsteer-services',
      number: '05',
      icon: 'wrench',
      titleEn: 'Skidsteer & Fence-Line Services',
      titleEs: 'Servicios de Skidsteer y Cercas',
      summaryEn:
        'Versatile Kubota SVL97-2 rubber-track skidsteer work for heavy material handling, brush stacking, perimeter clearing, and fence-line preparation.',
      summaryEs:
        'Trabajo versátil con nuestro cargador sobre orugas Kubota SVL97-2 para movimiento de materiales, limpieza de perímetros y despeje de líneas de cerca.',
      highlightsEn: [
        'Low ground pressure rubber tracks',
        'Fence-line & boundary clearing',
        'Fast turnaround on local jobs',
      ],
      highlightsEs: [
        'Orugas de caucho de bajo impacto',
        'Despeje de linderos y cercas',
        'Respuesta ágil en trabajos locales',
      ],
    },
    {
      id: 'storm-cleanup',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Lot Prep & Storm Debris Cleanup',
      titleEs: 'Preparación de Lotes y Ramas de Tormenta',
      summaryEn:
        'Clear downed trees, windfall, and storm brush across Central Florida acreage, or prep overgrown lots for new construction and pasture use.',
      summaryEs:
        'Retiro y triturado de árboles caídos y escombros de tormenta en Florida Central, o preparación de lotes con maleza para construcción y potreros.',
      highlightsEn: [
        'Licensed & insured operator',
        'Full mulching or debris handling',
        'Free preliminary online estimator',
      ],
      highlightsEs: [
        'Operador licenciado y asegurado',
        'Triturado completo o manejo de escombros',
        'Calculadora preliminar gratuita',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'dls-work-01',
      url: '/assets/dls/work-01.jpg',
      titleEn: 'Lakefront Oak Canopy & Shoreline Clearing',
      titleEs: 'Limpieza Frente al Lago y Roble Maduro',
      locationEn: 'Lake Wales / Polk County, FL',
      locationEs: 'Lake Wales / Condado de Polk, FL',
      captionEn:
        'Clean waterfront brush mulching completed with our Kubota SVL97-2 and Fecon Blackhawk head while keeping the mature lakeside oak tree untouched.',
      captionEs:
        'Limpieza de maleza frente al lago realizada con nuestra Kubota SVL97-2 y cabezal Fecon Blackhawk conservando intacto el roble maduro.',
    },
    {
      id: 'dls-work-02',
      url: '/assets/dls/work-02.jpg',
      titleEn: 'Sandy Lane & Pine Corridor Widening',
      titleEs: 'Apertura y Ensanche de Camino entre Pinos',
      locationEn: 'Lake Wales, FL',
      locationEs: 'Lake Wales, FL',
      captionEn:
        'Forestry mulcher opening a clean vehicle corridor beneath tall pines and overhead utility lines with zero soil gouging.',
      captionEs:
        'Trituradora forestal abriendo un corredor limpio para vehículos bajo pinos altos y líneas aéreas sin dañar el terreno.',
    },
    {
      id: 'dls-work-03',
      url: '/assets/dls/work-03.jpg',
      titleEn: 'Gated Acreage Driveway Clearing',
      titleEs: 'Despeje de Entrada con Portón en Finca',
      locationEn: 'Polk County, FL',
      locationEs: 'Condado de Polk, FL',
      captionEn:
        'Overgrown brush and overhanging limbs trimmed cleanly along a gated rural entry drive for safe truck and trailer access.',
      captionEs:
        'Maleza crecida y ramas bajas recortadas a lo largo de la entrada rural con portón para facilitar el acceso de camiones y remolques.',
    },
    {
      id: 'dls-work-04',
      url: '/assets/dls/work-04.jpg',
      titleEn: 'Rural Property Entrance & Edge Reclamation',
      titleEs: 'Entrada Rural y Recuperación de Bordes',
      locationEn: 'Central Florida',
      locationEs: 'Florida Central',
      captionEn:
        'Wide, cleanly mulched transition from the front clearing through the oak canopy gate into the back property.',
      captionEs:
        'Transición amplia y limpia desde el frente despejado hasta el portón bajo robles hacia el interior de la propiedad.',
    },
    {
      id: 'dls-work-05',
      url: '/assets/dls/work-05.jpg',
      titleEn: 'Finished Access Lane Under Pine Canopy',
      titleEs: 'Camino de Acceso Terminado Bajo Pinos',
      locationEn: 'Lake Wales, FL',
      locationEs: 'Lake Wales, FL',
      captionEn:
        'Completed access road showing clear sightlines, neatly mulched shoulders, and preserved native Florida pines.',
      captionEs:
        'Camino finalizado con visibilidad despejada, bordes triturados prolijamente y pinos nativos de Florida preservados.',
    },
    {
      id: 'dls-work-06',
      url: '/assets/dls/work-06.jpg',
      titleEn: 'Gated Entryway Mulched Shoulder-to-Shoulder',
      titleEs: 'Acceso con Portón Despejado de Borde a Borde',
      locationEn: 'Polk County, FL',
      locationEs: 'Condado de Polk, FL',
      captionEn:
        'Thick scrub cut back cleanly on both sides of the entry gate, leaving a fresh mulch mat that helps hold back weeds and erosion.',
      captionEs:
        'Matorral denso retirado limpiamente a ambos lados del portón dejando una capa de mantillo que reduce maleza y erosión.',
    },
    {
      id: 'dls-work-07',
      url: '/assets/dls/work-07.jpg',
      titleEn: 'Multi-Acre Open Field Mulching',
      titleEs: 'Triturado de Terreno Amplio Multi-Acre',
      locationEn: 'Lake Wales / Central FL',
      locationEs: 'Lake Wales / Florida Central',
      captionEn:
        'Wide-open cleared acreage with an even layer of organic mulch ready for fencing, grading, pasture use, or a future homesite.',
      captionEs:
        'Amplio terreno despejado con capa uniforme de cobertura orgánica listo para cercar, nivelar, pastoreo o futura vivienda.',
    },
    {
      id: 'dls-work-08',
      url: '/assets/dls/work-08.jpg',
      titleEn: 'Before: Dense Palmetto & Tall Grass',
      titleEs: 'Antes: Palmetto Denso y Pasto Alto',
      locationEn: 'Polk County, FL · Before',
      locationEs: 'Condado de Polk, FL · Antes',
      captionEn:
        'Overgrown Florida oak lot choked with thick saw palmetto, tall grass, and dense underbrush blocking access and visibility.',
      captionEs:
        'Lote de robles invadido por palmetto denso, pasto alto y maleza espesa que impedían el acceso y la visibilidad.',
    },
    {
      id: 'dls-work-09',
      url: '/assets/dls/work-09.jpg',
      titleEn: 'After: Park-Like Oak Canopy Finish',
      titleEs: 'Después: Acabado Limpio Tipo Parque',
      locationEn: 'Polk County, FL · After',
      locationEs: 'Condado de Polk, FL · Después',
      captionEn:
        'The same property transformed by our Kubota SVL97-2—every mature live oak preserved with a clean, usable shaded yard below.',
      captionEs:
        'La misma propiedad transformada con nuestra Kubota SVL97-2: todos los robles maduros preservados con un patio limpio y utilizable.',
    },
  ],
  reviews: [
    {
      id: 'rev-dustin-balmaseda',
      author: 'Dustin Balmaseda',
      location: 'Local Guide · 36 reviews · 14 photos',
      rating: 5,
      dateEn: '3 months ago',
      dateEs: 'Hace 3 meses',
      textEn:
        'Highly recommend Durham Land Services! He showed up right on time, got the job done quickly and efficiently, and his pricing was very competitive. Great communication, dependable service, and quality work. I’ll definitely be using Durham Land Services again for future projects!',
      textEs:
        '¡Recomiendo totalmente a Durham Land Services! Llegó puntual, hizo el trabajo rápido y de forma eficiente, y sus precios fueron muy competitivos. Excelente comunicación, servicio confiable y trabajo de calidad. ¡Sin duda volveré a contratarlos para futuros proyectos!',
    },
    {
      id: 'rev-mary-venrick',
      author: 'Mary Venrick',
      location: 'Google Review · 3 reviews',
      rating: 5,
      dateEn: '3 months ago',
      dateEs: 'Hace 3 meses',
      textEn:
        'Professional service provided. Land clearing completed with no issues. On time and dependable service.',
      textEs:
        'Servicio profesional. La limpieza del terreno se completó sin inconvenientes. Puntual y confiable.',
    },
    {
      id: 'rev-dustin-lang',
      author: 'Dustin Lang',
      location: 'Google Review · 1 review',
      rating: 5,
      dateEn: '1 year ago',
      dateEs: 'Hace 1 año',
      textEn:
        'Dean did a fantastic job on the underbrush mulching showed up on time, very respectful, and kept me updated on the project I highly recommend Durham land services for your land needs',
      textEs:
        'Dean hizo un trabajo fantástico con el triturado de maleza; llegó puntual, muy respetuoso y me mantuvo informado durante todo el proyecto. Recomiendo ampliamente a Durham Land Services.',
    },
    {
      id: 'rev-bill-edwards',
      author: 'Bill Edwards',
      location: 'Google Review · 7 reviews · 4 photos',
      rating: 5,
      dateEn: '2 years ago',
      dateEs: 'Hace 2 años',
      textEn:
        'Can’t say enough about what a great job Dean did for us. Punctual, kept me informed and a reasonable price. He takes great pride in his work and it shows. A local family man is who I’d rather give my business to.',
      textEs:
        'No tengo palabras suficientes para el gran trabajo que Dean hizo para nosotros. Puntual, me mantuvo informado y con un precio razonable. Se nota el orgullo que pone en su trabajo. Prefiero apoyar a un profesional local de familia.',
    },
    {
      id: 'rev-andrea-stonecipher',
      author: 'Andrea Stonecipher',
      location: 'Google Review · 4 reviews · 3 photos',
      rating: 5,
      dateEn: '2 years ago',
      dateEs: 'Hace 2 años',
      textEn:
        'I called Dean after seeing one of his road side advertisements for mulching. He answered my call and came and gave us a quote and scheduled us for the work. He was amazing to watch as he cleared fallen oaks, pine and under brush giving us fire breaks and awesome wide paths that will allow us easier access to continue manicuring our back jungle. He did a stellar job and was an absolute pleasure to work with. He takes pride in his work and caring for his equipment and that is hard to come by these days.',
      textEs:
        'Llamé a Dean tras ver su anuncio de triturado forestal. Contestó enseguida, vino a cotizar y nos agendó. Fue increíble verlo despejar robles caídos, pinos y maleza creando cortafuegos y caminos amplios para mantener nuestra propiedad. Hizo un trabajo estelar y fue un placer trabajar con él; cuida su trabajo y su equipo como pocos hoy en día.',
    },
    {
      id: 'rev-james-sottile',
      author: 'James Sottile',
      location: 'Local Guide · 19 reviews · 15 photos',
      rating: 5,
      dateEn: '2 years ago',
      dateEs: 'Hace 2 años',
      textEn:
        'Dean did a fantastic job at our property. He showed up on time. Took his time making sure everything was done to my satisfaction. Very fair price! Very professional and polite! Would not hesitate to recommend him to anyone!! I will definitely use him again!!',
      textEs:
        'Dean hizo un trabajo fantástico en nuestra propiedad. Llegó puntual y se tomó el tiempo de asegurar que todo quedara a mi entera satisfacción. ¡Precio muy justo, muy profesional y amable! Lo recomiendo sin dudarlo y volveré a contratarlo.',
    },
    {
      id: 'rev-scott-donley',
      author: 'Scott Donley',
      location: 'Google Review · 1 review',
      rating: 5,
      dateEn: '2 years ago',
      dateEs: 'Hace 2 años',
      textEn:
        'Durham Land Services was referred to me to clear an abandoned blueberry field. Dean did an excellent job and I highly recommend him for anyone in need of his service.',
      textEs:
        'Me recomendaron a Durham Land Services para limpiar un campo de arándanos abandonado. Dean hizo un trabajo excelente y lo recomiendo totalmente a cualquiera que necesite sus servicios.',
    },
    {
      id: 'rev-heath-harris',
      author: 'Heath Harris',
      location: 'Google Review · 2 reviews',
      rating: 5,
      dateEn: '2 years ago',
      dateEs: 'Hace 2 años',
      textEn:
        'Dean was very reasonable in clearing my new lot. He showed up early for everything done i asked and did a great job! Will be using him in the future for sure.',
      textEs:
        'Dean tuvo un precio muy razonable para limpiar mi nuevo lote. Llegó temprano, cumplió con todo lo que pedí e hizo un gran trabajo. ¡Definitivamente volveré a contratarlo!',
    },
    {
      id: 'rev-michael-george',
      author: 'Michael George',
      location: 'Google Review · 2 reviews',
      rating: 5,
      dateEn: '2 years ago',
      dateEs: 'Hace 2 años',
      textEn:
        'If you are looking for fast response and efficient work give them a call! Did great work getting my back lot forestry mulched taking all the underbrush and small trees adding a lot more room to my backyard in just a few hours!',
      textEs:
        '¡Si buscas respuesta rápida y trabajo eficiente, llámalos! Hicieron un excelente trabajo triturando mi patio trasero, quitando toda la maleza y árboles pequeños para ganar mucho más espacio en solo unas horas.',
    },
    {
      id: 'rev-david-hernandez',
      author: 'David Hernandez',
      location: 'Google Review · 6 reviews',
      rating: 5,
      dateEn: '2 years ago',
      dateEs: 'Hace 2 años',
      textEn:
        'Great customer service. Happy with the results. Reasonable pricing for the excellent service',
      textEs:
        'Excelente atención al cliente. Muy satisfecho con los resultados. Precios razonables por un servicio excelente.',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas does Durham Land Services, LLC serve?',
      questionEs: '¿Qué zonas atiende Durham Land Services, LLC?',
      answerEn:
        'We are based at 402 Doherty Drive in Lake Wales, FL 33898 and serve Polk, Highlands, Osceola, and Hardee Counties—including Lake Wales, Babson Park, Frostproof, Winter Haven, Bartow, and Haines City.',
      answerEs:
        'Estamos ubicados en 402 Doherty Drive, Lake Wales, FL 33898 y atendemos los condados de Polk, Highlands, Osceola y Hardee, incluyendo Lake Wales, Babson Park, Frostproof, Winter Haven, Bartow y Haines City.',
    },
    {
      id: 'faq-licensed',
      questionEn: 'Are you licensed and insured?',
      questionEs: '¿Están licenciados y asegurados?',
      answerEn:
        'Yes! Durham Land Services, LLC is an active Florida LLC (Sunbiz #L22000320027) and is licensed and insured for forestry mulching, excavating, aggregate spreading, dirt work, and skidsteer services.',
      answerEs:
        '¡Sí! Durham Land Services, LLC es una LLC activa en Florida (Sunbiz #L22000320027) y cuenta con licencia y seguro para triturado forestal, excavación, agregados, movimiento de tierra y skidsteer.',
    },
    {
      id: 'faq-equipment',
      questionEn: 'What equipment does Dean Durham run?',
      questionEs: '¿Qué equipo utiliza Dean Durham?',
      answerEn:
        'We run a Kubota SVL97-2 compact track loader paired with a Fecon Blackhawk forestry mulcher head, plus a Kubota compact excavator with a grading blade—delivering commercial power with low ground disturbance.',
      answerEs:
        'Trabajamos con un cargador sobre orugas Kubota SVL97-2 con cabezal triturador Fecon Blackhawk y una excavadora compacta Kubota con hoja niveladora para máxima eficiencia y bajo impacto en el suelo.',
    },
    {
      id: 'faq-services',
      questionEn: 'Do you handle gravel driveways, aggregate spreading, and dirt work too?',
      questionEs: '¿También realizan entradas de grava, esparcido de agregados y movimiento de tierra?',
      answerEn:
        'Yes! In addition to forestry mulching, we handle excavation, trenching, aggregate spreading (gravel, shell, millings, crushed rock), rough grading, pad prep, and skidsteer cleanup services.',
      answerEs:
        '¡Sí! Además de triturado forestal, realizamos excavación, zanjado, esparcido de agregados (grava, conchilla, fresado y roca triturada), nivelación, plataformas y limpieza con skidsteer.',
    },
    {
      id: 'faq-contact',
      questionEn: 'How can I request a quote or contact Dean Durham?',
      questionEs: '¿Cómo puedo pedir una cotización o contactar a Dean Durham?',
      answerEn:
        'Call or text Dean directly at (863) 241-9707, email dean@durhamlandservices.com, submit the estimate form or booking calendar on this page, or message us on Facebook or Instagram (@durhamlandservicesllc).',
      answerEs:
        'Llama a Dean directamente al (863) 241-9707, escribe a dean@durhamlandservices.com, envía el formulario o agenda en esta página, o contáctanos por Facebook o Instagram (@durhamlandservicesllc).',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
