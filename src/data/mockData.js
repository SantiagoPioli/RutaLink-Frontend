
export const dashboardStats = [
  {
    id: 1,
    title: "Cargas publicadas",
    value: 24,
    variation: "+12%",
    description: "vs. mes anterior",
    type: "blue",
  },
  {
    id: 2,
    title: "Viajes en curso",
    value: 8,
    variation: "+3",
    description: "vs. semana anterior",
    type: "green",
  },
  {
    id: 3,
    title: "Ofertas recibidas",
    value: 36,
    variation: "+18%",
    description: "vs. mes anterior",
    type: "purple",
  },
  {
    id: 4,
    title: "Entregas completadas",
    value: 128,
    variation: "+8%",
    description: "vs. mes anterior",
    type: "orange",
  },
];

export const loadStatuses = [
  "Buscando transporte",
  "Transportista asignado",
  "En tránsito",
  "Entregado",
];

export const recentLoads = [
  {
    id: "RL-001",
    origin: "San Francisco, Córdoba",
    destination: "Rosario, Santa Fe",
    cargo: "Maíz a granel",
    truck: "Camión con acoplado",
    date: "2026-12-02",
    weight: "32 t",
    distance: "480 km",
    company: "Agro San Francisco S.A.",
    status: "Buscando transporte",
    description:
      "Carga de maíz a granel con lona y precinto. Se solicita experiencia en transporte de cereales.",
  },
  {
    id: "RL-002",
    origin: "Córdoba, Córdoba",
    destination: "Buenos Aires, Buenos Aires",
    cargo: "Productos industriales",
    truck: "Semi",
    date: "2026-12-03",
    weight: "18 t",
    distance: "700 km",
    company: "Metalúrgica del Centro",
    status: "Transportista asignado",
    description:
      "Palets de productos industriales debidamente embalados. Descarga con montacargas en destino.",
  },
  {
    id: "RL-003",
    origin: "Rafaela, Santa Fe",
    destination: "Mendoza, Mendoza",
    cargo: "Productos refrigerados",
    truck: "Equipo refrigerado",
    date: "2026-12-04",
    weight: "12 t",
    distance: "900 km",
    company: "Lácteos Santa Fe",
    status: "En tránsito",
    description:
      "Mercadería refrigerada que debe mantenerse entre 2 °C y 6 °C durante todo el viaje.",
  },
  {
    id: "RL-004",
    origin: "Villa María, Córdoba",
    destination: "Santa Fe, Santa Fe",
    cargo: "Materiales de construcción",
    truck: "Camión con acoplado",
    date: "2026-12-05",
    weight: "28 t",
    distance: "350 km",
    company: "Corralón Villa María",
    status: "Entregado",
    description:
      "Materiales de construcción paletizados. La entrega se realizó en el depósito del cliente.",
  },
  {
    id: "RL-005",
    origin: "Salta, Salta",
    destination: "San Miguel de Tucumán, Tucumán",
    cargo: "Cítricos",
    truck: "Semi",
    date: "2026-12-06",
    weight: "24 t",
    distance: "320 km",
    company: "Frutas del Norte S.R.L.",
    status: "Buscando transporte",
    description:
      "Cajones de cítricos frescos. Se requiere higiene del equipo y control de temperatura ambiente.",
  },
  {
    id: "RL-006",
    origin: "Bahía Blanca, Buenos Aires",
    destination: "Neuquén, Neuquén",
    cargo: "Insumos petroleros",
    truck: "Camión con acoplado",
    date: "2026-12-07",
    weight: "20 t",
    distance: "650 km",
    company: "Servicios Patagónicos",
    status: "Buscando transporte",
    description:
      "Insumos para la industria petrolera correctamente estibados. Documentación disponible al asignar el viaje.",
  },
];
