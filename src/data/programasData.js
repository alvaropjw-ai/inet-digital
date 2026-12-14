export const CATEGORIAS_PROGRAMAS = [
  'Programas Técnicos Laborales',
  'Diplomados',
  'Talleres Especializados',
  'Cursos Libres',
];

const crearEstructuraBase = ({
  id,
  nombre,
  categoria,
  resumen,
  area,
  duracion = 'Por definir (consultar vigencia en admisiones)',
  modalidad = 'Presencial teórico-práctica en sede INET Santa Marta',
  modulos = [
    {
      titulo: 'Estructura Curricular',
      detalle: 'Contenidos teórico-prácticos orientados al desempeño laboral.',
      materias: [
        'Fundamentos del área',
        'Práctica guiada en talleres especializados',
        'Bioseguridad y ética profesional',
        'Proyecto o práctica aplicada',
      ],
    },
  ],
  requisitos = [
    'Documento de identidad vigente',
    'Foto tamaño documento fondo blanco',
    'Consultar requisitos académicos específicos en admisiones',
  ],
}) => ({
  id,
  nombre,
  categoria,
  area,
  duracion,
  modalidad,
  resumen,
  destacado: false,
  planEstudios: modulos,
  inversion: {
    nota: 'Valores sujetos a vigencia del periodo académico. Solicita tu cotización oficial por WhatsApp.',
    items: [
      {
        concepto: 'Matrícula',
        valor: 'Consultar valor vigente',
        detalle: 'Derecho de inscripción y matrícula académica.',
      },
      {
        concepto: 'Pago de Contado',
        valor: 'Opción disponible',
        detalle: 'Pago único del periodo académico con beneficio institucional.',
      },
      {
        concepto: 'Pago Financiado',
        valor: 'Cuotas flexibles',
        detalle: 'Facilidades de pago directo durante el desarrollo del programa.',
      },
      {
        concepto: 'Materiales y/o Uniforme',
        valor: 'Según programa',
        detalle: 'Indumentaria y elementos de práctica requeridos.',
      },
    ],
  },
  requisitos,
});

export const PROGRAMAS_DATA = [
  // 1. Programas Técnicos Laborales (5)
  {
    id: 'cosmetologia-estetica-integral',
    nombre: 'Técnico por Competencias en Cosmetología y Estética Integral',
    categoria: 'Programas Técnicos Laborales',
    area: 'Salud, Belleza y Estética',
    duracion: '3 semestres',
    modalidad:
      'Teórico-práctica en 1° y 2° semestre y prácticas extramurales en 3° semestre + Diplomado en Cosmiatría Facial Avanzada',
    resumen:
      'Formación técnica integral orientada al dominio de terapias manuales, estética facial, estética corporal, fitocosmética y estrictos protocolos de bioseguridad, culminando con prácticas extramurales y diplomado avanzado.',
    destacado: true,
    planEstudios: [
      {
        titulo: '1° Semestre · Fundamentación Teórico-Práctica',
        detalle: 'Bases anatómicas, bioseguridad y técnicas esenciales faciales y corporales.',
        materias: [
          'Bioseguridad',
          'Masoterapia',
          'Técnica Facial I',
          'Técnica Corporal I',
        ],
      },
      {
        titulo: '2° Semestre · Profundización Teórico-Práctica',
        detalle: 'Perfeccionamiento estético, aparatología y principios activos naturales.',
        materias: [
          'Técnica Facial II',
          'Técnica Corporal II',
          'Fitocosmética',
        ],
      },
      {
        titulo: '3° Semestre · Práctica Profesional y Especialización',
        detalle: 'Aplicación en entornos reales de servicio y formación complementaria avanzada.',
        materias: [
          'Prácticas Extramurales',
          'Diplomado en Cosmiatría Facial Avanzada',
        ],
      },
    ],
    inversion: {
      nota: 'Consulta en admisiones INET las tarifas vigentes y fechas de cierre de matrícula.',
      items: [
        {
          concepto: 'Matrícula',
          valor: 'Valor vigente por semestre',
          detalle: 'Incluye registro académico e ingreso al periodo lectivo.',
        },
        {
          concepto: 'Pago de Contado',
          valor: 'Descuento institucional',
          detalle: 'Cancelación total del semestre en un solo pago.',
        },
        {
          concepto: 'Pago Financiado',
          valor: 'Plan en cuotas',
          detalle: 'Financiación directa dividida durante el semestre académico.',
        },
        {
          concepto: 'Uniforme y Kit de Bioseguridad',
          valor: 'Obligatorio para prácticas',
          detalle:
            'Uniforme institucional reglamentario y kit completo de bioseguridad para laboratorio y prácticas.',
        },
      ],
    },
    requisitos: [
      'Diploma o acta de grado de bachiller',
      'Documento de identidad (cédula de ciudadanía o tarjeta de identidad)',
      'Foto tamaño documento fondo blanco',
    ],
  },
  crearEstructuraBase({
    id: 'auxiliar-recepcion-hotelera',
    nombre: 'Técnico Auxiliar en Recepción Hotelera',
    categoria: 'Programas Técnicos Laborales',
    area: 'Turismo y Hotelería',
    resumen:
      'Competencias en atención al huésped, reservas, check-in/check-out, protocolo turístico y gestión operativa de establecimientos de alojamiento en Santa Marta y la región Caribe.',
    modulos: [
      {
        titulo: 'Módulos de Formación Técnica',
        detalle: 'Estructura curricular orientada al sector hotelero y turístico.',
        materias: [
          'Recepción y Reservas Hoteleras',
          'Atención al Cliente y Protocolo Turístico',
          'Gestión de Alojamiento y Facturación',
          'Práctica Formativa Hotelera',
        ],
      },
    ],
    requisitos: [
      'Diploma o acta de grado de bachiller (o certificado de noveno grado según normativa)',
      'Documento de identidad',
      'Foto tamaño documento fondo blanco',
    ],
  }),
  crearEstructuraBase({
    id: 'auxiliar-entrenamiento-deportivo',
    nombre: 'Auxiliar en Entrenamiento Deportivo',
    categoria: 'Programas Técnicos Laborales',
    area: 'Deporte y Acondicionamiento Físico',
    resumen:
      'Preparación técnica para apoyar planes de acondicionamiento físico, preparación deportiva, actividad física saludable y prevención básica de lesiones.',
    modulos: [
      {
        titulo: 'Módulos de Formación Técnica',
        detalle: 'Fundamentos fisiológicos y práctica en entrenamiento funcional y deportivo.',
        materias: [
          'Anatomía y Fisiología Aplicada al Ejercicio',
          'Metodología del Entrenamiento Deportivo',
          'Acondicionamiento Físico y Valoración',
          'Primeros Auxilios y Bioseguridad Deportiva',
        ],
      },
    ],
    requisitos: [
      'Diploma o acta de grado de bachiller (o certificado académico vigente)',
      'Documento de identidad',
      'Foto tamaño documento fondo blanco',
    ],
  }),
  crearEstructuraBase({
    id: 'auxiliar-veterinaria',
    nombre: 'Auxiliar en Veterinaria',
    categoria: 'Programas Técnicos Laborales',
    area: 'Salud Animal y Cuidado',
    resumen:
      'Formación orientada al apoyo clínico veterinario, manejo seguro de pequeñas especies, asistencia en procedimientos básicos, higiene y bienestar animal.',
    modulos: [
      {
        titulo: 'Módulos de Formación Técnica',
        detalle: 'Conocimiento anatómico, asistencia clínica y bienestar animal.',
        materias: [
          'Anatomía y Manejo de Pequeñas Especies',
          'Asistencia en Consulta y Farmacología Básica',
          'Bioseguridad, Esterilización e Higiene Clínica',
          'Práctica Supervisada',
        ],
      },
    ],
    requisitos: [
      'Diploma o acta de grado de bachiller (o certificado académico vigente)',
      'Documento de identidad',
      'Foto tamaño documento fondo blanco',
    ],
  }),
  crearEstructuraBase({
    id: 'auxiliar-administrativo',
    nombre: 'Auxiliar Administrativo',
    categoria: 'Programas Técnicos Laborales',
    area: 'Gestión Empresarial y Oficina',
    resumen:
      'Desarrollo de habilidades en gestión documental, atención al usuario, apoyo contable, herramientas ofimáticas y procesos administrativos empresariales.',
    modulos: [
      {
        titulo: 'Módulos de Formación Técnica',
        detalle: 'Competencias administrativas, documentales y digitales.',
        materias: [
          'Gestión Documental y Archivo',
          'Ofimática Empresarial Aplicada',
          'Fundamentos Contables y Tesorería',
          'Servicio al Cliente y Comunicación Organizacional',
        ],
      },
    ],
    requisitos: [
      'Diploma o acta de grado de bachiller (o certificado académico vigente)',
      'Documento de identidad',
      'Foto tamaño documento fondo blanco',
    ],
  }),

  // 2. Diplomados (4)
  crearEstructuraBase({
    id: 'diplomado-cosmiatria-facial-avanzada',
    nombre: 'Cosmiatría Facial Avanzada',
    categoria: 'Diplomados',
    area: 'Estética y Cosmiatría',
    resumen:
      'Actualización especializada en evaluación cutánea, protocolos faciales avanzados, aparatología estética y manejo integral de alteraciones estéticas del rostro.',
    modulos: [
      {
        titulo: 'Contenido del Diplomado',
        detalle: 'Protocolos avanzados y práctica supervisada.',
        materias: [
          'Diagnóstico Facial y Biotipo Cutáneo',
          'Protocolos de Rejuvenecimiento y Despigmentación',
          'Cosmecéutica y Principios Activos Avanzados',
          'Aparatología Facial Aplicada',
        ],
      },
    ],
  }),
  crearEstructuraBase({
    id: 'diplomado-cosmiatria-corporal',
    nombre: 'Cosmiatría Corporal',
    categoria: 'Diplomados',
    area: 'Estética y Cosmiatría',
    resumen:
      'Profundización en técnicas moldeadoras, manejo estético de adiposidad localizada, celulitis, flacidez y combinación de terapias manuales con aparatología corporal.',
    modulos: [
      {
        titulo: 'Contenido del Diplomado',
        detalle: 'Abordaje integral de estética corporal.',
        materias: [
          'Valoración Corporal y Antropometría Estética',
          'Protocolos Reductores y Reafirmantes',
          'Manejo Estético de PEFE (Celulitis)',
          'Combinación Segura de Aparatología Corporal',
        ],
      },
    ],
  }),
  crearEstructuraBase({
    id: 'diplomado-cuidados-postoperatorios',
    nombre: 'Cuidados Postoperatorios',
    categoria: 'Diplomados',
    area: 'Estética y Recuperación',
    resumen:
      'Capacitación rigurosa en drenaje linfático postquirúrgico, manejo de edema, prevención de fibrosis y acompañamiento estético seguro tras cirugías estéticas.',
    modulos: [
      {
        titulo: 'Contenido del Diplomado',
        detalle: 'Protocolos de recuperación postoperatoria segura.',
        materias: [
          'Fisiología de la Cicatrización e Inflamación',
          'Drenaje Linfático Manual Postoperatorio',
          'Prevención y Manejo de Fibrosis y Seromas',
          'Bioseguridad en el Paciente Postquirúrgico',
        ],
      },
    ],
  }),
  crearEstructuraBase({
    id: 'diplomado-tecnicas-spa',
    nombre: 'Técnicas de Spa',
    categoria: 'Diplomados',
    area: 'Bienestar y Spa',
    resumen:
      'Dominio de rituales de bienestar, terapias de relajación, hidroterapia, aromaterapia y diseño de experiencias integrales en centros spa.',
    modulos: [
      {
        titulo: 'Contenido del Diplomado',
        detalle: 'Terapias sensoriales y bienestar corporal.',
        materias: [
          'Aromaterapia y Ambientación Sensorial',
          'Masajes de Relajación y Terapias Termales',
          'Envolturas Corporales y Exfoliaciones',
          'Protocolo y Servicio en Centros Spa',
        ],
      },
    ],
  }),

  // 3. Talleres Especializados (5)
  crearEstructuraBase({
    id: 'taller-plasma-rico-plaquetas',
    nombre: 'Plasma Rico en Plaquetas',
    categoria: 'Talleres Especializados',
    area: 'Estética Avanzada',
    resumen:
      'Taller práctico enfocado en fundamentos biológicos, protocolos de centrifugación, bioseguridad y aplicación estética del plasma rico en plaquetas.',
    modulos: [
      {
        titulo: 'Contenido del Taller',
        detalle: 'Entrenamiento práctico intensivo bajo estándares de bioseguridad.',
        materias: [
          'Fundamentos Biológicos de Factores de Crecimiento',
          'Protocolos de Preparación y Bioseguridad',
          'Aplicaciones Estéticas Faciales y Capilares',
        ],
      },
    ],
  }),
  crearEstructuraBase({
    id: 'taller-sueroterapia-estetica',
    nombre: 'Sueroterapia Estética',
    categoria: 'Talleres Especializados',
    area: 'Bienestar y Estética',
    resumen:
      'Actualización técnica sobre principios de sueroterapia orientada al bienestar, manejo estético complementario, asepsia y protocolos de seguridad.',
    modulos: [
      {
        titulo: 'Contenido del Taller',
        detalle: 'Bases teóricas y protocolos de seguridad.',
        materias: [
          'Principios de Micronutrición y Bienestar Estético',
          'Criterios de Valoración y Contraindicaciones',
          'Normativa y Bioseguridad en Procedimientos',
        ],
      },
    ],
  }),
  crearEstructuraBase({
    id: 'taller-bioseguridad-inyectologia',
    nombre: 'Bioseguridad e Inyectología',
    categoria: 'Talleres Especializados',
    area: 'Salud y Bioseguridad',
    resumen:
      'Formación práctica en normatividad sanitaria, manejo de residuos, asepsia, antisepsia y técnicas seguras de administración parenteral.',
    modulos: [
      {
        titulo: 'Contenido del Taller',
        detalle: 'Enfoque estricto en seguridad del paciente y técnica correcta.',
        materias: [
          'Normatividad y Gestión de Residuos Hospitalarios',
          'Asepsia, Antisepsia y Prevención de Riesgos',
          'Técnicas de Inyectología y Práctica Simulada',
        ],
      },
    ],
  }),
  crearEstructuraBase({
    id: 'taller-yesoterapia',
    nombre: 'Yesoterapia',
    categoria: 'Talleres Especializados',
    area: 'Estética Corporal',
    resumen:
      'Aprendizaje práctico de vendajes con yeso lipolítico, preparación previa de la piel, protocolos moldeadores y cuidados posteriores.',
    modulos: [
      {
        titulo: 'Contenido del Taller',
        detalle: 'Técnica de modelado corporal con yeso estético.',
        materias: [
          'Principios de Termogénesis y Modelado Corporal',
          'Preparación Cutánea y Aplicación de Vendas',
          'Protocolos Complementarios y Contraindicaciones',
        ],
      },
    ],
  }),
  crearEstructuraBase({
    id: 'taller-bambuterapia',
    nombre: 'Bambuterapia',
    categoria: 'Talleres Especializados',
    area: 'Bienestar y Masoterapia',
    resumen:
      'Técnica terapéutica y estética con cañas de bambú para estimular el drenaje, aliviar tensiones musculares y apoyar tratamientos corporales y faciales.',
    modulos: [
      {
        titulo: 'Contenido del Taller',
        detalle: 'Manejo ergonómico y secuencias con cañas de bambú.',
        materias: [
          'Selección, Higiene y Ergonomía de las Cañas de Bambú',
          'Maniobras Faciales y Corporales',
          'Aplicaciones en Relajación y Estética Corporal',
        ],
      },
    ],
  }),

  // 4. Cursos Libres (1)
  crearEstructuraBase({
    id: 'curso-tecnicas-manuales-rehabilitacion',
    nombre: 'Auxiliar en Técnicas Manuales y Rehabilitación',
    categoria: 'Cursos Libres',
    area: 'Terapias Manuales y Bienestar',
    resumen:
      'Curso práctico enfocado en técnicas manuales terapéuticas, movilizaciones básicas, masaje de recuperación muscular y apoyo al bienestar físico.',
    modulos: [
      {
        titulo: 'Contenido del Curso',
        detalle: 'Formación práctica en técnicas manuales de apoyo físico.',
        materias: [
          'Fundamentos Anatómicos del Sistema Musculoesquelético',
          'Técnicas Manuales de Relajación y Descarga Muscular',
          'Apoyo en Movilidad y Bienestar Físico',
          'Bioseguridad y Ética en la Atención',
        ],
      },
    ],
  }),
];
