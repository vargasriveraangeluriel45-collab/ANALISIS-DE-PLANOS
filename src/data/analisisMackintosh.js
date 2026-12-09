/**
 * Catálogo Sistemático de Configuración de Planos — Willow Tearooms (1903–1904)
 * Charles Rennie Mackintosh | Glasgow, Escocia
 *
 * Estructura modular de las 23 posibilidades combinatorias de un cubo base (6 planos):
 * - Grupo I   (1 Plano):  Posibilidades 01 – 03
 * - Grupo II  (2 Planos): Posibilidades 04 – 08
 * - Grupo III (3 Planos): Posibilidades 09 – 14
 * - Grupo IV  (4 Planos): Posibilidades 15 – 19
 * - Grupo V   (5 Planos): Posibilidades 20 – 22
 * - Grupo VI  (6 Planos): Posibilidad 23
 */

export const ESCALAS = ['Todas', 'Objeto', 'Arquitectónico', 'Urbano'];

export const GRUPOS = [
  { id: 'Todos', label: 'Todos', count: 23 },
  { id: 'Grupo I', label: 'Grupo I (1 Plano)', count: 3 },
  { id: 'Grupo II', label: 'Grupo II (2 Planos)', count: 5 },
  { id: 'Grupo III', label: 'Grupo III (3 Planos)', count: 6 },
  { id: 'Grupo IV', label: 'Grupo IV (4 Planos)', count: 5 },
  { id: 'Grupo V', label: 'Grupo V (5 Planos)', count: 3 },
  { id: 'Grupo VI', label: 'Grupo VI (6 Planos)', count: 1 },
];

export const COLORES_PLANOS = {
  plataforma: '#E5C19C', // Arena cálido (suelo)
  muro: '#6BA4D9',       // Azul cobalto suave (planos verticales)
  cubierta: '#76B5B0',   // Verde agua (plano superior)
};

export const analisisMackintosh = [
  // =========================================================================
  // GRUPO I — 1 PLANO (Posibilidades 01 – 03)
  // =========================================================================
  {
    id: 1,
    codigo: '01/23',
    grupo: 'Grupo I',
    numPlanos: 1,
    nombre: 'Una Plataforma (Plano Base)',
    escala: 'Objeto',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-01-original.jpg',
    imagenAnalizada: 'images/pos-01-analizada.jpg',
    planos: {
      plataforma: true,
      cubierta: false,
      muroNorte: false,
      muroSur: false,
      muroEste: false,
      muroOeste: false,
    },
    descripcionTeorica:
      'Un plano horizontal dispuesto como figura sobre un fondo contrastante define un campo espacial sencillo. Sus bordes delimitan un ámbito territorial sin generar encerramiento vertical ni protección superior, manteniendo una apertura visual total de 360°.',
  },
  {
    id: 2,
    codigo: '02/23',
    grupo: 'Grupo I',
    numPlanos: 1,
    nombre: 'Un Muro (Plano Vertical Aislado)',
    escala: 'Objeto',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-02-original.jpg',
    imagenAnalizada: 'images/pos-02-analizada.jpg',
    planos: {
      plataforma: false,
      cubierta: false,
      muroNorte: true,
      muroSur: false,
      muroEste: false,
      muroOeste: false,
    },
    descripcionTeorica:
      'Un plano vertical exento divide el espacio en dos frentes diferenciados. Actúa como elemento de orientación, barrera visual o fondo escultórico, articulando el recorrido y la luz sin llegar a conformar un recinto cerrado.',
  },
  {
    id: 3,
    codigo: '03/23',
    grupo: 'Grupo I',
    numPlanos: 1,
    nombre: 'Una Cubierta (Plano Superior)',
    escala: 'Objeto',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-03-original.jpg',
    imagenAnalizada: 'images/pos-03-analizada.jpg',
    planos: {
      plataforma: false,
      cubierta: true,
      muroNorte: false,
      muroSur: false,
      muroEste: false,
      muroOeste: false,
    },
    descripcionTeorica:
      'Un plano horizontal elevado define un volumen de espacio cobijado entre él mismo y el terreno natural. Establece una escala humana bajo la intemperie y proyecta un área de sombra sin restringir la circulación perimetral.',
  },

  // =========================================================================
  // GRUPO II — 2 PLANOS (Posibilidades 04 – 08)
  // =========================================================================
  {
    id: 4,
    codigo: '04/23',
    grupo: 'Grupo II',
    numPlanos: 2,
    nombre: 'Plataforma y Cubierta',
    escala: 'Objeto',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-04-original.jpg',
    imagenAnalizada: 'images/pos-04-analizada.jpg',
    planos: {
      plataforma: true,
      cubierta: true,
      muroNorte: false,
      muroSur: false,
      muroEste: false,
      muroOeste: false,
    },
    descripcionTeorica:
      'Dos planos horizontales paralelos enmarcan un estrato espacial comprimido verticalmente y completamente abierto hacia el horizonte. Es la esencia del pabellón moderno, donde el paisaje circundante penetra sin obstáculos visuales.',
  },
  {
    id: 5,
    codigo: '05/23',
    grupo: 'Grupo II',
    numPlanos: 2,
    nombre: 'Plataforma y Muro Adyacente',
    escala: 'Objeto',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-05-original.jpg',
    imagenAnalizada: 'images/pos-05-analizada.jpg',
    planos: {
      plataforma: true,
      cubierta: false,
      muroNorte: true,
      muroSur: false,
      muroEste: false,
      muroOeste: false,
    },
    descripcionTeorica:
      'Configuración en «L» vertical que combina apoyo y respaldo. El suelo delimita la extensión de la estancia mientras el muro proporciona un límite posterior definido, orientando la vista y la actividad hacia los tres lados abiertos.',
  },
  {
    id: 6,
    codigo: '06/23',
    grupo: 'Grupo II',
    numPlanos: 2,
    nombre: 'Cubierta y Muro Adyacente',
    escala: 'Arquitectónico',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-06-original.jpg',
    imagenAnalizada: 'images/pos-06-analizada.jpg',
    planos: {
      plataforma: false,
      cubierta: true,
      muroNorte: true,
      muroSur: false,
      muroEste: false,
      muroOeste: false,
    },
    descripcionTeorica:
      'Un plano vertical soporta o se articula con un plano superior en voladizo. Crea un abrigo direccional continuo sobre el terreno natural, característico de marquesinas, paradas de tránsito y galerías perimetrales.',
  },
  {
    id: 7,
    codigo: '07/23',
    grupo: 'Grupo II',
    numPlanos: 2,
    nombre: 'Dos Muros Adyacentes',
    escala: 'Urbano',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-07-original.jpg',
    imagenAnalizada: 'images/pos-07-analizada.jpg',
    planos: {
      plataforma: false,
      cubierta: false,
      muroNorte: true,
      muroSur: false,
      muroEste: true,
      muroOeste: false,
    },
    descripcionTeorica:
      'Dos planos verticales dispuestos en ángulo recto conforman una esquina o rincón. El campo espacial se concentra en la arista de encuentro y se abre diagonalmente hacia el exterior sin límites horizontales superiores ni inferiores.',
  },
  {
    id: 8,
    codigo: '08/23',
    grupo: 'Grupo II',
    numPlanos: 2,
    nombre: 'Dos Muros Paralelos',
    escala: 'Arquitectónico',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-08-original.jpg',
    imagenAnalizada: 'images/pos-08-analizada.jpg',
    planos: {
      plataforma: false,
      cubierta: false,
      muroNorte: false,
      muroSur: false,
      muroEste: true,
      muroOeste: true,
    },
    descripcionTeorica:
      'Dos planos verticales enfrentados definen un volumen espacial fuertemente direccional. El eje longitudinal canaliza el movimiento y la perspectiva hacia los dos extremos abiertos, manteniendo contacto directo con el cielo.',
  },

  // =========================================================================
  // GRUPO III — 3 PLANOS (Posibilidades 09 – 14)
  // =========================================================================
  {
    id: 9,
    codigo: '09/23',
    grupo: 'Grupo III',
    numPlanos: 3,
    nombre: 'Plataforma y Dos Muros Adyacentes',
    escala: 'Objeto',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-09-original.jpg',
    imagenAnalizada: 'images/pos-09-analizada.jpg',
    planos: {
      plataforma: true,
      cubierta: false,
      muroNorte: true,
      muroSur: false,
      muroEste: true,
      muroOeste: false,
    },
    descripcionTeorica:
      'Un plano base ancla visualmente el encuentro en esquina de dos muros. Se genera una terraza protegida en dos de sus flancos con apertura cenital total y proyección panorámica diagonal hacia el exterior.',
  },
  {
    id: 10,
    codigo: '10/23',
    grupo: 'Grupo III',
    numPlanos: 3,
    nombre: 'Plataforma y Dos Muros Paralelos',
    escala: 'Objeto',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-10-original.jpg',
    imagenAnalizada: 'images/pos-10-analizada.jpg',
    planos: {
      plataforma: true,
      cubierta: false,
      muroNorte: false,
      muroSur: false,
      muroEste: true,
      muroOeste: true,
    },
    descripcionTeorica:
      'Corredor o callejón descubierto delimitado por un suelo continuo y dos muros laterales paralelos. La plataforma refuerza el eje de circulación entre ambos extremos abiertos y acentúa la relación vertical con el cielo.',
  },
  {
    id: 11,
    codigo: '11/23',
    grupo: 'Grupo III',
    numPlanos: 3,
    nombre: 'Plataforma, Cubierta y Un Muro',
    escala: 'Arquitectónico',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-11-original.jpg',
    imagenAnalizada: 'images/pos-11-analizada.jpg',
    planos: {
      plataforma: true,
      cubierta: true,
      muroNorte: true,
      muroSur: false,
      muroEste: false,
      muroOeste: false,
    },
    descripcionTeorica:
      'Sección en «C» horizontal compuesta por suelo, muro de respaldo y losa superior. Proporciona cobijo total en un flanco mientras abre tres fachadas completas hacia el exterior, típico de logias y pórticos orientados.',
  },
  {
    id: 12,
    codigo: '12/23',
    grupo: 'Grupo III',
    numPlanos: 3,
    nombre: 'Cubierta y Dos Muros Adyacentes',
    escala: 'Objeto',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-12-original.jpg',
    imagenAnalizada: 'images/pos-12-analizada.jpg',
    planos: {
      plataforma: false,
      cubierta: true,
      muroNorte: true,
      muroSur: false,
      muroEste: true,
      muroOeste: false,
    },
    descripcionTeorica:
      'Una cubierta descansa sobre dos muros en esquina directamente sobre el terreno natural. Genera un refugio en ángulo con continuidad directa de suelo entre interior y exterior, captando luz lateral de forma gradual.',
  },
  {
    id: 13,
    codigo: '13/23',
    grupo: 'Grupo III',
    numPlanos: 3,
    nombre: 'Cubierta y Dos Muros Paralelos',
    escala: 'Arquitectónico',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-13-original.jpg',
    imagenAnalizada: 'images/pos-13-analizada.jpg',
    planos: {
      plataforma: false,
      cubierta: true,
      muroNorte: false,
      muroSur: false,
      muroEste: true,
      muroOeste: true,
    },
    descripcionTeorica:
      'Dos muros paralelos sostienen una cubierta sobre el terreno natural. Conforma un pasaje cubierto o túnel abierto en ambos extremos que enmarca vistas axiales y dirige el recorrido de manera contundente.',
  },
  {
    id: 14,
    codigo: '14/23',
    grupo: 'Grupo III',
    numPlanos: 3,
    nombre: 'Tres Muros Adyacentes (En «U»)',
    escala: 'Objeto',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-14-original.jpg',
    imagenAnalizada: 'images/pos-14-analizada.jpg',
    planos: {
      plataforma: false,
      cubierta: false,
      muroNorte: true,
      muroSur: false,
      muroEste: true,
      muroOeste: true,
    },
    descripcionTeorica:
      'Tres planos verticales en «U» definen un recinto descubierto con un frente abierto único. Posee una orientación focal inequívoca hacia el lado libre y un núcleo interior recogido abierto al cielo.',
  },

  // =========================================================================
  // GRUPO IV — 4 PLANOS (Posibilidades 15 – 19)
  // =========================================================================
  {
    id: 15,
    codigo: '15/23',
    grupo: 'Grupo IV',
    numPlanos: 4,
    nombre: 'Plataforma, Cubierta y Dos Muros Adyacentes',
    escala: 'Arquitectónico',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-15-original.jpg',
    imagenAnalizada: 'images/pos-15-analizada.jpg',
    planos: {
      plataforma: true,
      cubierta: true,
      muroNorte: true,
      muroSur: false,
      muroEste: true,
      muroOeste: false,
    },
    descripcionTeorica:
      'Recinto semiabierto que combina el cobijo integral de suelo y techo con la protección en esquina de dos muros. Genera un equilibrio entre intimidad posterior y apertura diagonal hacia el paisaje.',
  },
  {
    id: 16,
    codigo: '16/23',
    grupo: 'Grupo IV',
    numPlanos: 4,
    nombre: 'Plataforma, Cubierta y Dos Muros Paralelos',
    escala: 'Arquitectónico',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-16-original.jpg',
    imagenAnalizada: 'images/pos-16-analizada.jpg',
    planos: {
      plataforma: true,
      cubierta: true,
      muroNorte: false,
      muroSur: false,
      muroEste: true,
      muroOeste: true,
    },
    descripcionTeorica:
      'Tubo espacial completo delimitado en sus cuatro caras longitudinales y abierto en sus dos testeros opuestos. Establece una fuerte jerarquía axial, enmarcando dos vistas contrapuestas en los extremos.',
  },
  {
    id: 17,
    codigo: '17/23',
    grupo: 'Grupo IV',
    numPlanos: 4,
    nombre: 'Plataforma y Tres Muros Adyacentes',
    escala: 'Objeto',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-17-original.jpg',
    imagenAnalizada: 'images/pos-17-analizada.jpg',
    planos: {
      plataforma: true,
      cubierta: false,
      muroNorte: true,
      muroSur: false,
      muroEste: true,
      muroOeste: true,
    },
    descripcionTeorica:
      'Patio pavimentado rodeado por tres muros y abierto al cielo y a un cuarto frente. La plataforma unifica el recinto interior y marca un umbral preciso respecto al exterior hacia el cual se orienta.',
  },
  {
    id: 18,
    codigo: '18/23',
    grupo: 'Grupo IV',
    numPlanos: 4,
    nombre: 'Cubierta y Tres Muros Adyacentes',
    escala: 'Arquitectónico',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-18-original.jpg',
    imagenAnalizada: 'images/pos-18-analizada.jpg',
    planos: {
      plataforma: false,
      cubierta: true,
      muroNorte: true,
      muroSur: false,
      muroEste: true,
      muroOeste: true,
    },
    descripcionTeorica:
      'Nichos, grutas o cobertizos abiertos en un solo frente vertical y apoyados directamente sobre el suelo natural. El espacio interior se vuelve introvertido y profundo, recibiendo iluminación exclusivamente por su boca frontal.',
  },
  {
    id: 19,
    codigo: '19/23',
    grupo: 'Grupo IV',
    numPlanos: 4,
    nombre: 'Cuatro Muros Adyacentes (Recinto Perimetral)',
    escala: 'Arquitectónico',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-19-original.jpg',
    imagenAnalizada: 'images/pos-19-analizada.jpg',
    planos: {
      plataforma: false,
      cubierta: false,
      muroNorte: true,
      muroSur: true,
      muroEste: true,
      muroOeste: true,
    },
    descripcionTeorica:
      'Cuatro planos verticales cierran completamente el perímetro horizontal sobre el terreno natural. Se conforma un patio o claustro introvertido cuya única conexión con el exterior es la apertura cenital hacia el cielo.',
  },

  // =========================================================================
  // GRUPO V — 5 PLANOS (Posibilidades 20 – 22)
  // =========================================================================
  {
    id: 20,
    codigo: '20/23',
    grupo: 'Grupo V',
    numPlanos: 5,
    nombre: 'Plataforma y Cuatro Muros Adyacentes',
    escala: 'Objeto',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-20-original.jpg',
    imagenAnalizada: 'images/pos-20-analizada.jpg',
    planos: {
      plataforma: true,
      cubierta: false,
      muroNorte: true,
      muroSur: true,
      muroEste: true,
      muroOeste: true,
    },
    descripcionTeorica:
      'Recinto cerrado en sus cuatro lados verticales y con un plano base artificial, totalmente descubierto en su cara superior. Es la tipología de la plaza cerrada, la alberca o el patio interior pavimentado con iluminación cenital pura.',
  },
  {
    id: 21,
    codigo: '21/23',
    grupo: 'Grupo V',
    numPlanos: 5,
    nombre: 'Cubierta y Cuatro Muros Adyacentes',
    escala: 'Arquitectónico',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-21-original.jpg',
    imagenAnalizada: 'images/pos-21-analizada.jpg',
    planos: {
      plataforma: false,
      cubierta: true,
      muroNorte: true,
      muroSur: true,
      muroEste: true,
      muroOeste: true,
    },
    descripcionTeorica:
      'Volumen cerrado lateral y superiormente que descansa directamente sobre el terreno natural sin plataforma artificial. Evoca pabellones terrosos, invernaderos o recintos cuya materialidad interior conserva el suelo crudo.',
  },
  {
    id: 22,
    codigo: '22/23',
    grupo: 'Grupo V',
    numPlanos: 5,
    nombre: 'Plataforma, Cubierta y Tres Muros Adyacentes',
    escala: 'Arquitectónico',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-22-original.jpg',
    imagenAnalizada: 'images/pos-22-analizada.jpg',
    planos: {
      plataforma: true,
      cubierta: true,
      muroNorte: true,
      muroSur: false,
      muroEste: true,
      muroOeste: true,
    },
    descripcionTeorica:
      'Espacio interior altamente protegido y definido en cinco de sus seis caras, con un único plano vertical abierto que actúa como gran embocadura o ventana panorámica hacia el exterior.',
  },

  // =========================================================================
  // GRUPO VI — 6 PLANOS (Posibilidad 23)
  // =========================================================================
  {
    id: 23,
    codigo: '23/23',
    grupo: 'Grupo VI',
    numPlanos: 6,
    nombre: 'El Cubo (Seis Planos Cerrados)',
    escala: 'Objeto',
    ubicacion: 'Willow Tearooms',
    imagenOriginal: 'images/pos-23-original.jpg',
    imagenAnalizada: 'images/pos-23-analizada.jpg',
    planos: {
      plataforma: true,
      cubierta: true,
      muroNorte: true,
      muroSur: true,
      muroEste: true,
      muroOeste: true,
    },
    descripcionTeorica:
      'Confinamiento espacial absoluto delimitado por plataforma, cubierta y cuatro muros perimetrales. Genera un volumen interior estático, introspectivo y totalmente controlado en luz, acústica y clima respecto al exterior.',
  },
];
