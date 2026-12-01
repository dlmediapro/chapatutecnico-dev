/**
 * Chapa Tu Técnico — Datos de la demo (fuente única).
 * Todas las páginas leen de aquí: así un precio, un nombre o una foto
 * no puede contradecirse entre pantallas. Mañana esto lo reemplaza una API.
 */
(function (global) {
  'use strict';

  var CLIENTE = {
    firstname: 'María',
    lastname: 'González',
    nombre: 'María González',
    email: 'maria.gonzalez@demo.pe',
    telefono: '987 654 321',
    distrito: 'Santiago de Surco',
    direccion: 'Av. Primavera 1250, dpto. 302',
    referencia: 'Frente al parque Domodossola',
    role: 'cliente'
  };

  var TECNICO_DEMO_ID = 'roberto-rojas';

  var FAQ_GENERAL = [
    { p: '¿Cuánto tarda en llegar el técnico?', r: 'En emergencias, entre 25 y 45 minutos dentro de Lima Metropolitana. Si programas el servicio, llega en la franja que elijas.' },
    { p: '¿Cuándo pago?', r: 'Después de aceptar la cotización. Con Yape, Plin o tarjeta el pago queda protegido: el técnico lo recibe recién cuando confirmas que el trabajo quedó bien. También puedes pagar en efectivo al terminar.' },
    { p: '¿Qué garantía tiene el trabajo?', r: 'Todos los servicios tienen 30 días de garantía. Si algo falla, lo reportas desde Mi cuenta y el técnico vuelve sin costo.' }
  ];

  // [id, nombre, titulo H1, icono, imagen, precio desde, incluye[], problemas rápidos[]]
  var SERVICIOS = [
    {
      id: 'electricidad', nombre: 'Electricidad', oficio: 'electricista', icono: '⚡',
      titulo: 'Electricista a domicilio en Lima', imagen: 'img/electricista-1.webp',
      bajada: 'Instalaciones, fallas, tableros y cortocircuitos. Técnicos verificados con garantía de 30 días.',
      precioDesde: 80,
      incluye: [
        { t: 'Instalaciones eléctricas', d: 'Tomacorrientes, interruptores, cableado y luminarias.', img: 'img/electrico01.webp' },
        { t: 'Fallas y cortocircuitos', d: 'Diagnóstico y solución de apagones y chispazos.', img: 'img/electrico02.webp' },
        { t: 'Tableros eléctricos', d: 'Llaves térmicas y diferenciales, ordenamiento y cambio.', img: 'img/electrico03.webp' },
        { t: 'Iluminación LED', d: 'Dicroicos, reflectores, tiras LED y automatización.', img: 'img/electrico04.webp' },
        { t: 'Pozo a tierra', d: 'Instalación, mantenimiento y certificado.', img: 'img/electrico05.webp' },
        { t: 'Mantenimiento preventivo', d: 'Revisión general y cambio de cables antiguos.', img: 'img/electrico06.webp' }
      ],
      problemas: ['Cortocircuito', 'Sin luz en una zona', 'Instalar tomacorriente', 'Tablero / llave térmica'],
      cotizacion: ['Diagnóstico del tablero y del circuito', 'Cambio de llave termomagnética', 'Pruebas de aislamiento y seguridad']
    },
    {
      id: 'gasfiteria', nombre: 'Gasfitería', oficio: 'gasfitero', icono: '🚰',
      titulo: 'Gasfitero a domicilio en Lima', imagen: 'img/gasfitero-1.webp',
      bajada: 'Fugas, atoros, griferías, termas y baños. Llegamos hoy mismo.',
      precioDesde: 70,
      incluye: [
        { t: 'Fugas de agua', d: 'Detección y reparación de fugas en tuberías y conexiones.' },
        { t: 'Desatoros', d: 'Lavaderos, inodoros, duchas y desagües.' },
        { t: 'Griferías y sanitarios', d: 'Instalación y cambio de caños, inodoros y lavatorios.' },
        { t: 'Termas', d: 'Instalación y mantenimiento de termas eléctricas y a gas.' }
      ],
      problemas: ['Fuga de agua', 'Desagüe atorado', 'Cambiar grifería', 'Terma no calienta'],
      cotizacion: ['Revisión de la instalación', 'Reparación o cambio de la pieza', 'Prueba de presión y de fugas']
    },
    {
      id: 'carpinteria', nombre: 'Carpintería', oficio: 'carpintero', icono: '🪚',
      titulo: 'Carpintero a domicilio en Lima', imagen: 'img/carpintero.webp',
      bajada: 'Muebles a medida, puertas, closets y reparaciones en madera.',
      precioDesde: 90,
      incluye: [
        { t: 'Reparación de muebles', d: 'Bisagras, correderas, cajones y estructuras.' },
        { t: 'Puertas', d: 'Ajuste, cepillado, cambio de chapas y marcos.' },
        { t: 'Closets y reposteros', d: 'Diseño e instalación a medida.' },
        { t: 'Armado de muebles', d: 'Muebles de tienda listos para usar.' }
      ],
      problemas: ['Puerta no cierra', 'Armar un mueble', 'Reparar cajón o bisagra', 'Mueble a medida'],
      cotizacion: ['Medición y evaluación en sitio', 'Mano de obra de reparación', 'Herrajes básicos incluidos']
    },
    {
      id: 'cerrajeria', nombre: 'Cerrajería', oficio: 'cerrajero', icono: '🔑',
      titulo: 'Cerrajero 24 horas en Lima', imagen: 'img/cerrajero.webp',
      bajada: 'Aperturas de emergencia, cambio de chapas y duplicado de llaves.',
      precioDesde: 60,
      incluye: [
        { t: 'Apertura de puertas', d: 'Sin dañar la puerta, a cualquier hora.' },
        { t: 'Cambio de chapas', d: 'Chapas de seguridad, de pomo y de sobreponer.' },
        { t: 'Cerraduras digitales', d: 'Instalación y configuración.' },
        { t: 'Duplicado de llaves', d: 'Llaves comunes y de seguridad.' }
      ],
      problemas: ['Me quedé afuera', 'Cambiar chapa', 'Llave rota en la chapa', 'Cerradura digital'],
      cotizacion: ['Apertura o desmontaje', 'Instalación de la chapa nueva', 'Juego de 3 llaves']
    },
    {
      id: 'vidrieria', nombre: 'Vidriería', oficio: 'vidriero', icono: '🪟',
      titulo: 'Vidriero a domicilio en Lima', imagen: 'img/vidriero.webp',
      bajada: 'Ventanas, mamparas, espejos y vidrios templados.',
      precioDesde: 90,
      incluye: [
        { t: 'Cambio de vidrios', d: 'Vidrio crudo, templado y laminado.' },
        { t: 'Mamparas', d: 'Instalación, ajuste y cambio de rieles.' },
        { t: 'Espejos', d: 'Corte e instalación a medida.' },
        { t: 'Ventanas', d: 'Sellado, burletes y cierres.' }
      ],
      problemas: ['Vidrio roto', 'Mampara no corre', 'Instalar espejo', 'Ventana con filtración'],
      cotizacion: ['Medición en sitio', 'Corte e instalación', 'Sellado con silicona']
    },
    {
      id: 'informatica', nombre: 'Informática', oficio: 'técnico en informática', icono: '💻',
      titulo: 'Técnico en computadoras a domicilio', imagen: 'img/sistemas.webp',
      bajada: 'Reparación de PC y laptops, redes WiFi y cableado.',
      precioDesde: 70,
      incluye: [
        { t: 'Mantenimiento de PC y laptops', d: 'Limpieza, formateo y optimización.' },
        { t: 'Redes WiFi', d: 'Configuración y mejora de cobertura.' },
        { t: 'Cableado estructurado', d: 'Puntos de red para casa y oficina.' },
        { t: 'Recuperación de información', d: 'Respaldo y recuperación de archivos.' }
      ],
      problemas: ['La PC está lenta', 'WiFi no llega', 'Instalar programas', 'Recuperar archivos'],
      cotizacion: ['Diagnóstico del equipo', 'Mantenimiento y optimización', 'Respaldo de archivos']
    },
    {
      id: 'pintura', nombre: 'Pintura', oficio: 'pintor', icono: '🎨',
      titulo: 'Pintores a domicilio en Lima', imagen: 'img/pintura.webp',
      bajada: 'Interiores, exteriores y fachadas con acabado profesional.',
      precioDesde: 120,
      incluye: [
        { t: 'Interiores', d: 'Habitaciones, salas y techos.' },
        { t: 'Exteriores y fachadas', d: 'Pintura resistente a la humedad.' },
        { t: 'Empastado', d: 'Paredes lisas antes de pintar.' },
        { t: 'Barnizado', d: 'Puertas y muebles de madera.' }
      ],
      problemas: ['Pintar una habitación', 'Fachada', 'Humedad en la pared', 'Empastar'],
      cotizacion: ['Preparación y lijado', 'Dos manos de pintura', 'Limpieza final']
    },
    {
      id: 'linea-blanca', nombre: 'Línea blanca', oficio: 'técnico de línea blanca', icono: '🧺',
      titulo: 'Técnico de línea blanca a domicilio', imagen: 'img/blanca.webp',
      bajada: 'Lavadoras, refrigeradoras, cocinas y secadoras.',
      precioDesde: 80,
      incluye: [
        { t: 'Lavadoras', d: 'No centrifuga, no desagua o hace ruido.' },
        { t: 'Refrigeradoras', d: 'No enfría, gotea o forma hielo.' },
        { t: 'Cocinas', d: 'Hornillas, encendido y hornos.' },
        { t: 'Secadoras', d: 'No calienta o no gira.' }
      ],
      problemas: ['Lavadora no centrifuga', 'Refri no enfría', 'Cocina no enciende', 'Hace ruido'],
      cotizacion: ['Diagnóstico del equipo', 'Mano de obra de reparación', 'Prueba de funcionamiento']
    },
    {
      id: 'albanileria', nombre: 'Albañilería', oficio: 'albañil', icono: '🧱',
      titulo: 'Albañiles a domicilio en Lima', imagen: 'img/servicio_albanileria.png',
      bajada: 'Remodelaciones, muros, pisos y acabados.',
      precioDesde: 120,
      incluye: [
        { t: 'Muros y tarrajeo', d: 'Levantamiento y acabado de muros.' },
        { t: 'Pisos y cerámicos', d: 'Instalación y cambio de mayólicas.' },
        { t: 'Remodelación de baños', d: 'De principio a fin.' },
        { t: 'Reparaciones', d: 'Grietas, resanes y humedad.' }
      ],
      problemas: ['Cambiar mayólicas', 'Reparar grietas', 'Remodelar baño', 'Levantar un muro'],
      cotizacion: ['Evaluación y metrado', 'Mano de obra', 'Limpieza de desmonte']
    },
    {
      id: 'drywall', nombre: 'Drywall', oficio: 'instalador de drywall', icono: '📐',
      titulo: 'Instalación de drywall en Lima', imagen: 'img/servicio_drywall.png',
      bajada: 'Tabiques, falsos techos y muebles de drywall.',
      precioDesde: 110,
      incluye: [
        { t: 'Tabiquería', d: 'Divisiones de ambientes rápidas y limpias.' },
        { t: 'Falsos techos', d: 'Con iluminación empotrada.' },
        { t: 'Muebles de drywall', d: 'Reposteros, repisas y centros de TV.' },
        { t: 'Reparaciones', d: 'Huecos, fisuras y humedad.' }
      ],
      problemas: ['Dividir un ambiente', 'Falso techo', 'Mueble de drywall', 'Reparar hueco'],
      cotizacion: ['Medición y diseño', 'Estructura e instalación', 'Masillado y acabado']
    },
    {
      id: 'cctv', nombre: 'Cámaras CCTV', oficio: 'técnico en cámaras', icono: '📹',
      titulo: 'Instalación de cámaras de seguridad', imagen: 'img/servicio_camaras_cctv.png',
      bajada: 'Cámaras, videoporteros y alarmas con vista en tu celular.',
      precioDesde: 100,
      incluye: [
        { t: 'Cámaras de seguridad', d: 'Instalación y configuración en el celular.' },
        { t: 'Videoporteros', d: 'Intercomunicadores con video.' },
        { t: 'Alarmas', d: 'Sensores y sirenas para casa y negocio.' },
        { t: 'Mantenimiento', d: 'Revisión de grabación y cableado.' }
      ],
      problemas: ['Instalar cámaras', 'Ver cámaras en el celular', 'Videoportero', 'Cámara sin señal'],
      cotizacion: ['Visita técnica', 'Instalación y cableado', 'Configuración en tu celular']
    },
    {
      id: 'climatizacion', nombre: 'Climatización', oficio: 'técnico en aire acondicionado', icono: '❄️',
      titulo: 'Técnico de aire acondicionado en Lima', imagen: 'img/servicio_climatizacion.png',
      bajada: 'Instalación, mantenimiento y recarga de aire acondicionado.',
      precioDesde: 120,
      incluye: [
        { t: 'Instalación', d: 'Equipos split, de ventana y de piso.' },
        { t: 'Mantenimiento', d: 'Limpieza de filtros y serpentines.' },
        { t: 'Recarga de gas', d: 'Con revisión de fugas.' },
        { t: 'Reparación', d: 'No enfría, gotea o hace ruido.' }
      ],
      problemas: ['No enfría', 'Instalar equipo', 'Mantenimiento', 'Gotea agua'],
      cotizacion: ['Diagnóstico del equipo', 'Limpieza o reparación', 'Prueba de temperatura']
    }
  ];

  var RESENAS = {
    a: { autor: 'Ana P.', distrito: 'San Isidro', estrellas: 5, texto: 'Puntual, explicó todo antes de empezar y dejó todo limpio.' },
    b: { autor: 'Luis M.', distrito: 'Surco', estrellas: 4, texto: 'Buen trabajo. Llegó 15 minutos tarde, pero avisó por el chat.' },
    c: { autor: 'Carmen R.', distrito: 'Miraflores', estrellas: 5, texto: 'El precio fue el de la cotización, sin sorpresas.' },
    d: { autor: 'Jorge T.', distrito: 'San Borja', estrellas: 5, texto: 'Resolvió en una sola visita lo que otro no pudo en tres.' }
  };

  function tec(id, nombre, servicio, titulo, rating, resenas, distritos, estado, precioDesde, anios, descripcion, resenasIds) {
    return {
      id: id, nombre: nombre, servicio: servicio, titulo: titulo,
      avatar: 'img/tecnicos/avatar/' + id + '.webp',
      rating: rating, resenas: resenas, distritos: distritos, estado: estado,
      precioDesde: precioDesde, anios: anios, descripcion: descripcion,
      respuesta: estado === 'hoy' ? '~5 min' : '~20 min',
      resenasDestacadas: (resenasIds || ['a', 'b']).map(function (k) { return RESENAS[k]; })
    };
  }

  var TECNICOS = [
    tec('roberto-rojas', 'Roberto Rojas', 'electricidad', 'Maestro electricista', 4.5, 267, ['Surco', 'Miraflores', 'San Isidro'], 'hoy', 80, 8, 'Instalaciones residenciales, tableros y emergencias. Trabajo limpio y con explicación de cada paso.', ['a', 'b', 'c']),
    tec('ximena-gonzales', 'Ximena Gonzales', 'electricidad', 'Técnica en instalaciones eléctricas', 4.7, 321, ['Miraflores', 'San Isidro', 'Surco'], 'hoy', 90, 6, 'Diagnóstico de tableros, iluminación LED y domótica para el hogar.', ['c', 'd']),
    tec('carlos-paredes', 'Carlos Paredes', 'electricidad', 'Especialista en mantenimiento eléctrico', 4.6, 221, ['Los Olivos', 'San Miguel', 'San Isidro'], 'manana', 85, 10, '10 años en servicios eléctricos domiciliarios y comerciales.', ['d', 'a']),
    tec('mateo-santos', 'Mateo Santos', 'electricidad', 'Técnico electricista', 4.3, 204, ['Surco', 'San Borja', 'Miraflores'], 'hoy', 75, 5, 'Conexiones seguras, cableado y prevención de cortocircuitos.', ['b', 'c']),
    tec('luis-huaman', 'Luis Huamán', 'gasfiteria', 'Gasfitero', 4.6, 188, ['Surco', 'San Borja', 'La Molina'], 'hoy', 70, 9, 'Fugas, desatoros y termas. Llego con repuestos básicos.', ['a', 'd']),
    tec('jorge-quispe', 'Jorge Quispe', 'gasfiteria', 'Gasfitero', 4.4, 132, ['Miraflores', 'Barranco', 'Chorrillos'], 'manana', 65, 6, 'Griferías, inodoros e instalaciones de agua y desagüe.', ['b', 'c']),
    tec('miguel-torres', 'Miguel Torres', 'carpinteria', 'Carpintero', 4.7, 154, ['Surco', 'La Molina', 'San Borja'], 'hoy', 90, 12, 'Muebles a medida, closets y puertas.', ['d', 'a']),
    tec('andres-salazar', 'Andrés Salazar', 'carpinteria', 'Carpintero', 4.5, 97, ['San Miguel', 'Pueblo Libre', 'Jesús María'], 'manana', 85, 7, 'Reparación y armado de muebles.', ['c', 'b']),
    tec('victor-mendoza', 'Víctor Mendoza', 'cerrajeria', 'Cerrajero 24 horas', 4.8, 301, ['Surco', 'Miraflores', 'San Isidro', 'San Borja'], 'hoy', 60, 11, 'Aperturas sin daños a cualquier hora y cambio de chapas.', ['a', 'c']),
    tec('patricia-rojas', 'Patricia Rojas', 'vidrieria', 'Vidriera', 4.6, 88, ['Miraflores', 'Barranco', 'Surco'], 'hoy', 90, 5, 'Mamparas, espejos y vidrios templados.', ['c', 'd']),
    tec('diego-vargas', 'Diego Vargas', 'informatica', 'Técnico en informática', 4.7, 143, ['San Isidro', 'Lince', 'Jesús María'], 'hoy', 70, 6, 'PC, laptops y redes WiFi para casa y oficina.', ['d', 'a']),
    tec('ricardo-flores', 'Ricardo Flores', 'pintura', 'Pintor', 4.6, 119, ['Surco', 'La Molina', 'Ate'], 'manana', 120, 14, 'Interiores y fachadas con acabado profesional.', ['a', 'b']),
    tec('oscar-ramos', 'Óscar Ramos', 'pintura', 'Pintor', 4.4, 76, ['San Miguel', 'Magdalena', 'Pueblo Libre'], 'hoy', 110, 8, 'Empastado, pintura y barnizado.', ['c', 'd']),
    tec('fernando-castro', 'Fernando Castro', 'linea-blanca', 'Técnico de línea blanca', 4.7, 210, ['Surco', 'San Borja', 'Miraflores'], 'hoy', 80, 9, 'Lavadoras y refrigeradoras de todas las marcas.', ['d', 'c']),
    tec('ivan-paz', 'Iván Paz', 'linea-blanca', 'Técnico de línea blanca', 4.5, 134, ['Los Olivos', 'Independencia', 'San Martín de Porres'], 'manana', 75, 6, 'Cocinas, secadoras y hornos.', ['b', 'a']),
    tec('juan-mamani', 'Juan Mamani', 'albanileria', 'Maestro de obra', 4.6, 92, ['Surco', 'Chorrillos', 'Villa El Salvador'], 'manana', 120, 15, 'Remodelaciones, muros y pisos.', ['a', 'd']),
    tec('hector-rios', 'Héctor Ríos', 'drywall', 'Instalador de drywall', 4.5, 67, ['La Molina', 'Surco', 'Ate'], 'hoy', 110, 7, 'Tabiques, falsos techos y muebles de drywall.', ['c', 'b']),
    tec('daniel-soto', 'Daniel Soto', 'cctv', 'Técnico en seguridad electrónica', 4.8, 156, ['San Isidro', 'Miraflores', 'Surco'], 'hoy', 100, 8, 'Cámaras con vista en el celular y videoporteros.', ['d', 'a']),
    tec('alberto-nunez', 'Alberto Núñez', 'climatizacion', 'Técnico en aire acondicionado', 4.7, 128, ['Surco', 'La Molina', 'San Borja'], 'hoy', 120, 10, 'Instalación y mantenimiento de equipos split.', ['c', 'd'])
  ];

  // Tienda Chapa (dropshipping): un proveedor aliado despacha; por eso la entrega es de 2–5 días hábiles.
  var PRODUCTOS = [
    { id: 'prod-taladro-dewalt', nombre: 'Taladro Percutor DWD024K', marca: 'DeWalt', categoria: 'electricas', categoriaLabel: 'Herramientas eléctricas', precio: 279.90, imagen: 'assets/img/productos/taladro.webp', galeria: ['assets/img/productos/taladro.webp', 'assets/img/productos/taladro_thumb_2.webp', 'assets/img/productos/taladro_thumb_3.webp', 'assets/img/productos/taladro_thumb_4.webp'], instalacion: 'carpinteria', descripcion: 'Taladro percutor de 1/2" y 650 W con velocidad variable y mandril metálico. Ideal para concreto, madera y metal.', garantia: '3 años' },
    { id: 'prod-set-brocas', nombre: 'Set de brocas y puntas 100 piezas', marca: 'Truper', categoria: 'accesorios', categoriaLabel: 'Accesorios', precio: 119.90, imagen: 'assets/img/productos/set_brocas.webp', instalacion: null, descripcion: 'Maletín con brocas para concreto, madera y metal, puntas de atornillar y dados. Compatible con taladros de 3/8" y 1/2".', garantia: '1 año' },
    { id: 'prod-tablero-12polos', nombre: 'Tablero adosable 12 polos', marca: 'Schneider Electric', categoria: 'tableros', categoriaLabel: 'Material eléctrico', precio: 384.90, imagen: 'assets/img/productos/tablero.webp', instalacion: 'electricidad', descripcion: 'Tablero de plástico para 12 interruptores termomagnéticos, con tapa y riel DIN.', garantia: '2 años' },
    { id: 'prod-martillo-barnizado', nombre: 'Martillo barnizado 29 mm', marca: 'Stanley', categoria: 'manuales', categoriaLabel: 'Herramientas manuales', precio: 51.90, imagen: 'assets/img/productos/martillo.webp', instalacion: null, descripcion: 'Martillo de uña con mango de madera barnizada y cabeza forjada.', garantia: '1 año' },
    { id: 'prod-arco-acero', nombre: 'Arco de sierra de acero', marca: 'Montarez', categoria: 'manuales', categoriaLabel: 'Herramientas manuales', precio: 79.90, imagen: 'assets/img/productos/arco_sierra.webp', instalacion: null, descripcion: 'Arco de sierra con tensor rápido y hoja bimetálica de 12".', garantia: '1 año' },
    { id: 'prod-sierra-circular', nombre: 'Sierra circular 1400 W', marca: 'Bosch', categoria: 'electricas', categoriaLabel: 'Herramientas eléctricas', precio: 379.90, imagen: 'assets/img/productos/sierra_circular.webp', instalacion: 'carpinteria', descripcion: 'Sierra circular de 7 1/4" con guía paralela y ajuste de profundidad.', garantia: '2 años' },
    { id: 'prod-cinturon-16bolsillos', nombre: 'Cinturón porta herramientas', marca: 'DeWalt', categoria: 'organizadores', categoriaLabel: 'Organizadores', precio: 89.90, imagen: 'assets/img/productos/cinturon.webp', instalacion: null, descripcion: 'Cinturón ajustable de 16 bolsillos con porta martillo.', garantia: '1 año' },
    { id: 'prod-kit-herramientas', nombre: 'Kit de herramientas manuales', marca: 'Workpro', categoria: 'kits', categoriaLabel: 'Kits', precio: 139.90, imagen: 'assets/img/productos/kit_herramientas.webp', instalacion: null, descripcion: 'Maletín con llaves, dados, destornilladores y alicates para el hogar.', garantia: '1 año' }
  ];

  var ENVIO = { costo: 15, gratisDesde: 300, dias: '2–5 días hábiles', proveedor: 'Proveedor aliado' };

  // Datos de pago de la demo (no se cobra nada).
  var PAGO_DEMO = { yape: '987 654 321', plin: '987 654 321', titular: 'Chapa Tu Técnico S.A.C.' };

  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  global.ChapaData = {
    cliente: CLIENTE,
    tecnicoDemoId: TECNICO_DEMO_ID,
    faq: FAQ_GENERAL,
    servicios: SERVICIOS,
    tecnicos: TECNICOS,
    productos: PRODUCTOS,
    envio: ENVIO,
    pagoDemo: PAGO_DEMO,
    servicio: function (id) { return byId(SERVICIOS, id); },
    tecnico: function (id) { return byId(TECNICOS, id); },
    producto: function (id) { return byId(PRODUCTOS, id); },
    tecnicosDe: function (servicioId) { return TECNICOS.filter(function (t) { return t.servicio === servicioId; }); },
    cotizacion: function (tecnicoId) {
      var t = byId(TECNICOS, tecnicoId);
      if (!t) return null;
      var s = byId(SERVICIOS, t.servicio);
      return { monto: t.precioDesde + 5, items: s.cotizacion.concat(['Garantía de 30 días Chapa Tu Técnico']) };
    },
    soles: function (n) { return 'S/ ' + Number(n || 0).toFixed(2); }
  };

  // Carritos guardados antes de un cambio de catálogo: se quitan los productos
  // que ya no existen y se actualizan nombre, precio y foto de los que siguen.
  try {
    var raw = window.localStorage.getItem('chapa_cart');
    if (raw) {
      var cart = JSON.parse(raw) || [];
      var limpio = cart.filter(function (it) { return it && byId(PRODUCTOS, it.id); }).map(function (it) {
        var p = byId(PRODUCTOS, it.id);
        it.nombre = p.nombre; it.marca = p.marca; it.precio = p.precio; it.imagen = p.imagen;
        return it;
      });
      if (JSON.stringify(limpio) !== raw) window.localStorage.setItem('chapa_cart', JSON.stringify(limpio));
    }
  } catch (_) { /* sin localStorage: no hay nada que limpiar */ }
})(window);
