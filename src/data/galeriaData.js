export const CATEGORIAS_GALERIA = [
  'Cosmetología y Estética',
  'Aulas y Equipos',
  'Prácticas Estudiantiles',
];

function crearPlaceholderSvg(titulo, subtitulo, acento = '#0D9488', fondo = '#111827') {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${fondo}" />
          <stop offset="100%" stop-color="#1E293B" />
        </linearGradient>
        <radialGradient id="glow" cx="75%" cy="25%" r="55%">
          <stop offset="0%" stop-color="${acento}" stop-opacity="0.38" />
          <stop offset="100%" stop-color="${acento}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="560" fill="url(#bg)" />
      <rect width="800" height="560" fill="url(#glow)" />
      <g opacity="0.14" stroke="#FFFFFF" stroke-width="1">
        <line x1="0" y1="140" x2="800" y2="140" />
        <line x1="0" y1="280" x2="800" y2="280" />
        <line x1="0" y1="420" x2="800" y2="420" />
        <line x1="200" y1="0" x2="200" y2="560" />
        <line x1="400" y1="0" x2="400" y2="560" />
        <line x1="600" y1="0" x2="600" y2="560" />
      </g>
      <rect x="48" y="44" width="184" height="32" rx="16" fill="${acento}" fill-opacity="0.22" stroke="${acento}" stroke-opacity="0.6" />
      <text x="140" y="65" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#CCFBF1" letter-spacing="1.4">INET SANTA MARTA</text>
      <circle cx="400" cy="245" r="54" fill="${acento}" fill-opacity="0.18" stroke="${acento}" stroke-width="2" />
      <path d="M378 260 L394 240 L407 253 L418 242 L428 260 Z" fill="#CCFBF1" opacity="0.9" />
      <circle cx="389" cy="233" r="5" fill="#CCFBF1" />
      <text x="400" y="348" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#FFFFFF">${titulo}</text>
      <text x="400" y="382" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#CBD5E1">${subtitulo}</text>
      <text x="400" y="516" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#94A3B8">Espacio reservado para fotografía institucional oficial</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const GALERIA_DATA = [
  {
    id: 'gal-1',
    titulo: 'Laboratorio de Estética Facial',
    categoria: 'Cosmetología y Estética',
    descripcion:
      'Sesiones guiadas de diagnóstico cutáneo, higiene facial profunda y protocolos con aparatología estética.',
    imagenUrl: crearPlaceholderSvg(
      'Estética Facial Integral',
      'Protocolos faciales y cosmiatría avanzada',
      '#0D9488',
      '#0F172A'
    ),
  },
  {
    id: 'gal-2',
    titulo: 'Cabinas de Estética Corporal y Spa',
    categoria: 'Cosmetología y Estética',
    descripcion:
      'Espacios equipados para masoterapia, yesoterapia, bambuterapia y técnicas de spa.',
    imagenUrl: crearPlaceholderSvg(
      'Cabinas Corporales & Spa',
      'Masoterapia, bambuterapia y bienestar',
      '#0D9488',
      '#111827'
    ),
  },
  {
    id: 'gal-3',
    titulo: 'Aulas Teóricas y Multimedia',
    categoria: 'Aulas y Equipos',
    descripcion:
      'Salones propios en Barrio Los Olivos dotados para formación técnica teórica y desarrollo humano.',
    imagenUrl: crearPlaceholderSvg(
      'Aulas de Formación INET',
      'Infraestructura propia en Barrio Los Olivos',
      '#0F766E',
      '#111827'
    ),
  },
  {
    id: 'gal-4',
    titulo: 'Equipos de Bioseguridad y Taller',
    categoria: 'Aulas y Equipos',
    descripcion:
      'Estaciones de esterilización, kits de bioseguridad e instrumental especializado para prácticas seguras.',
    imagenUrl: crearPlaceholderSvg(
      'Bioseguridad & Equipamiento',
      'Estándares sanitarios y equipos técnicos',
      '#0D9488',
      '#0F172A'
    ),
  },
  {
    id: 'gal-5',
    titulo: 'Prácticas Extramurales en Santa Marta',
    categoria: 'Prácticas Estudiantiles',
    descripcion:
      'Jornadas de atención real a la comunidad lideradas por estudiantes de 3° semestre bajo supervisión docente.',
    imagenUrl: crearPlaceholderSvg(
      'Prácticas Extramurales',
      'Servicio y proyección a la comunidad',
      '#0D9488',
      '#111827'
    ),
  },
  {
    id: 'gal-6',
    titulo: 'Talleres Prácticos de Entrenamiento y Salud',
    categoria: 'Prácticas Estudiantiles',
    descripcion:
      'Actividades prácticas interdisciplinarias en técnicas manuales, entrenamiento deportivo y cuidado veterinario.',
    imagenUrl: crearPlaceholderSvg(
      'Prácticas Interdisciplinarias',
      'Aprendizaje activo por competencias',
      '#0F766E',
      '#0F172A'
    ),
  },
];
