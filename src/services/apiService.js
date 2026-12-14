import { supabase, isSupabaseConfigured } from './supabaseClient';
import { PROGRAMAS_DATA } from '../data/programasData';
import { LEADS_INICIALES } from '../data/leadsData';
import { NOTICIAS_DATA } from '../data/noticiasData';
import { GALERIA_DATA } from '../data/galeriaData';

const STORAGE_KEYS = {
  programas: 'inet_programas',
  leads: 'inet_leads',
  noticias: 'inet_noticias',
  galeria: 'inet_galeria',
  adminUser: 'inet_admin_user',
};

function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal(key, value) {
  try {
    if (value === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {
    // Ignorar errores de cuota en almacenamiento local
  }
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mapProgramaFromDb(row) {
  return {
    id: row.id,
    slug: row.slug,
    nombre: row.titulo,
    categoria: row.categoria,
    area: row.categoria,
    duracion: row.duracion || 'Por definir',
    modalidad: row.modalidad || '',
    resumen: row.descripcion || '',
    destacado: row.slug === 'cosmetologia-estetica-integral',
    planEstudios: Array.isArray(row.materias) ? row.materias : [],
    inversion:
      row.inversion && typeof row.inversion === 'object' ? row.inversion : {},
    requisitos: Array.isArray(row.requisitos) ? row.requisitos : [],
    pensumUrl: row.pensum_url || null,
    activo: row.activo ?? true,
  };
}

function mapProgramaToDb(programa) {
  return {
    titulo: programa.nombre,
    slug: programa.slug || slugify(programa.nombre) || `programa-${Date.now()}`,
    categoria: programa.categoria,
    duracion: programa.duracion || 'Por definir',
    modalidad: programa.modalidad || '',
    descripcion: programa.resumen || '',
    materias: programa.planEstudios || [],
    inversion: programa.inversion || {},
    requisitos: programa.requisitos || [],
    pensum_url: programa.pensumUrl || null,
    activo: programa.activo ?? true,
  };
}

function mapLeadFromDb(row) {
  return {
    id: row.id,
    nombre: row.nombre,
    whatsapp: row.telefono,
    correo: row.correo,
    programa: row.programa_interes,
    mensaje: row.mensaje || '',
    autorizaLey1581: Boolean(row.acepta_datos),
    estado: row.estado || 'nuevo',
    fecha: row.created_at
      ? String(row.created_at).slice(0, 10)
      : new Date().toISOString().slice(0, 10),
    origen: 'Web INET Digital',
  };
}

function mapNoticiaFromDb(row) {
  return {
    id: row.id,
    titulo: row.titulo,
    categoria: row.categoria,
    resumen: row.resumen,
    contenido: row.contenido,
    imagenUrl: row.imagen_url || null,
    fecha: row.fecha_publicacion || new Date().toISOString().slice(0, 10),
    activa: row.activa ?? true,
  };
}

function mapGaleriaFromDb(row) {
  return {
    id: row.id,
    titulo: row.titulo,
    categoria: row.categoria,
    imagenUrl: row.imagen_url,
    descripcion: row.titulo,
  };
}

export function getConnectionMode() {
  return isSupabaseConfigured ? 'supabase' : 'local';
}

// ============================================================================
// PROGRAMAS
// ============================================================================
export async function fetchProgramas() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('programas')
        .select('*')
        .eq('activo', true)
        .order('created_at', { ascending: true });

      if (!error && Array.isArray(data) && data.length > 0) {
        return data.map(mapProgramaFromDb);
      }
    } catch {
      // Fallback automático a datos locales
    }
  }
  return readLocal(STORAGE_KEYS.programas, PROGRAMAS_DATA);
}

export async function savePrograma(programaInput, editId = null) {
  const localList = readLocal(STORAGE_KEYS.programas, PROGRAMAS_DATA);

  if (isSupabaseConfigured && supabase) {
    try {
      const payload = mapProgramaToDb(programaInput);
      if (editId) {
        const { data, error } = await supabase
          .from('programas')
          .update(payload)
          .eq('id', editId)
          .select()
          .single();
        if (!error && data) {
          return mapProgramaFromDb(data);
        }
      } else {
        const { data, error } = await supabase
          .from('programas')
          .insert([payload])
          .select()
          .single();
        if (!error && data) {
          return mapProgramaFromDb(data);
        }
      }
    } catch {
      // Continuar con respaldo local si falla la nube
    }
  }

  if (editId) {
    const updatedList = localList.map((item) =>
      item.id === editId ? { ...item, ...programaInput } : item
    );
    writeLocal(STORAGE_KEYS.programas, updatedList);
    return updatedList.find((item) => item.id === editId);
  }

  const created = {
    id: `prog-${Date.now()}`,
    slug: slugify(programaInput.nombre),
    destacado: false,
    planEstudios: [
      {
        titulo: 'Módulos de Formación',
        detalle: 'Estructura curricular institucional.',
        materias: ['Fundamentos del área', 'Práctica guiada', 'Bioseguridad'],
      },
    ],
    inversion: {
      nota: 'Consultar tarifas vigentes en admisiones INET.',
      items: [
        {
          concepto: 'Matrícula',
          valor: 'Consultar valor vigente',
          detalle: 'Registro académico.',
        },
        {
          concepto: 'Pago de Contado / Financiado',
          valor: 'Opciones disponibles',
          detalle: 'Facilidades de pago institucional.',
        },
      ],
    },
    requisitos: ['Documento de identidad', 'Foto tamaño documento fondo blanco'],
    ...programaInput,
  };
  const updatedList = [created, ...localList];
  writeLocal(STORAGE_KEYS.programas, updatedList);
  return created;
}

// ============================================================================
// LEADS / ASPIRANTES
// ============================================================================
export async function fetchLeads() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('leads_aspirantes')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data)) {
        return data.map(mapLeadFromDb);
      }
    } catch {
      // Fallback automático a datos locales
    }
  }
  return readLocal(STORAGE_KEYS.leads, LEADS_INICIALES);
}

export async function createLead(leadInput) {
  const localLead = {
    id: `lead-${Date.now()}`,
    fecha: new Date().toISOString().slice(0, 10),
    estado: 'nuevo',
    ...leadInput,
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const dbPayload = {
        nombre: leadInput.nombre,
        telefono: leadInput.whatsapp,
        correo: leadInput.correo,
        programa_interes: leadInput.programa,
        mensaje: leadInput.mensaje || '',
        acepta_datos: Boolean(leadInput.autorizaLey1581),
        estado: 'nuevo',
      };
      const { data, error } = await supabase
        .from('leads_aspirantes')
        .insert([dbPayload])
        .select()
        .single();

      if (!error && data) {
        return mapLeadFromDb(data);
      }
    } catch {
      // Fallback a almacenamiento local
    }
  }

  const localList = readLocal(STORAGE_KEYS.leads, LEADS_INICIALES);
  const updatedList = [localLead, ...localList];
  writeLocal(STORAGE_KEYS.leads, updatedList);
  return localLead;
}

// ============================================================================
// NOTICIAS
// ============================================================================
export async function fetchNoticias() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('noticias')
        .select('*')
        .eq('activa', true)
        .order('fecha_publicacion', { ascending: false });

      if (!error && Array.isArray(data) && data.length > 0) {
        return data.map(mapNoticiaFromDb);
      }
    } catch {
      // Fallback a datos locales
    }
  }
  return readLocal(STORAGE_KEYS.noticias, NOTICIAS_DATA);
}

export async function saveNoticia(noticiaInput, editId = null) {
  const localList = readLocal(STORAGE_KEYS.noticias, NOTICIAS_DATA);

  if (isSupabaseConfigured && supabase) {
    try {
      const dbPayload = {
        titulo: noticiaInput.titulo,
        categoria: noticiaInput.categoria,
        resumen: noticiaInput.resumen,
        contenido: noticiaInput.contenido || noticiaInput.resumen,
        imagen_url: noticiaInput.imagenUrl || null,
        fecha_publicacion:
          noticiaInput.fecha || new Date().toISOString().slice(0, 10),
        activa: true,
      };
      if (editId) {
        const { data, error } = await supabase
          .from('noticias')
          .update(dbPayload)
          .eq('id', editId)
          .select()
          .single();
        if (!error && data) return mapNoticiaFromDb(data);
      } else {
        const { data, error } = await supabase
          .from('noticias')
          .insert([dbPayload])
          .select()
          .single();
        if (!error && data) return mapNoticiaFromDb(data);
      }
    } catch {
      // Fallback a almacenamiento local
    }
  }

  if (editId) {
    const updatedList = localList.map((n) =>
      n.id === editId ? { ...n, ...noticiaInput } : n
    );
    writeLocal(STORAGE_KEYS.noticias, updatedList);
    return updatedList.find((n) => n.id === editId);
  }

  const created = {
    id: `not-${Date.now()}`,
    ...noticiaInput,
  };
  writeLocal(STORAGE_KEYS.noticias, [created, ...localList]);
  return created;
}

export async function deleteNoticia(id) {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('noticias').delete().eq('id', id);
    } catch {
      // Continuar con limpieza local
    }
  }
  const localList = readLocal(STORAGE_KEYS.noticias, NOTICIAS_DATA);
  writeLocal(
    STORAGE_KEYS.noticias,
    localList.filter((n) => n.id !== id)
  );
}

// ============================================================================
// GALERÍA
// ============================================================================
export async function fetchGaleria() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('galeria')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data) && data.length > 0) {
        return data.map(mapGaleriaFromDb);
      }
    } catch {
      // Fallback a datos locales
    }
  }
  return readLocal(STORAGE_KEYS.galeria, GALERIA_DATA);
}

export async function createGaleriaItem(itemInput) {
  const localList = readLocal(STORAGE_KEYS.galeria, GALERIA_DATA);

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('galeria')
        .insert([
          {
            titulo: itemInput.titulo,
            categoria: itemInput.categoria,
            imagen_url: itemInput.imagenUrl,
          },
        ])
        .select()
        .single();
      if (!error && data) return mapGaleriaFromDb(data);
    } catch {
      // Fallback local
    }
  }

  const created = {
    id: `gal-${Date.now()}`,
    ...itemInput,
  };
  writeLocal(STORAGE_KEYS.galeria, [created, ...localList]);
  return created;
}

export async function deleteGaleriaItem(id) {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('galeria').delete().eq('id', id);
    } catch {
      // Continuar con limpieza local
    }
  }
  const localList = readLocal(STORAGE_KEYS.galeria, GALERIA_DATA);
  writeLocal(
    STORAGE_KEYS.galeria,
    localList.filter((g) => g.id !== id)
  );
}

// ============================================================================
// AUTENTICACIÓN ADMIN (Supabase Auth con respaldo local/demo)
// ============================================================================
export async function signInAdmin(email, password) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      throw new Error(error.message || 'Credenciales inválidas en Supabase Auth.');
    }
    const user = {
      email: data.user?.email || email,
      rol: 'Administrador (Supabase Auth)',
      esDemo: false,
    };
    writeLocal(STORAGE_KEYS.adminUser, user);
    return user;
  }

  const localUser = {
    email,
    rol: 'Administrador (Modo Local)',
    esDemo: false,
  };
  writeLocal(STORAGE_KEYS.adminUser, localUser);
  return localUser;
}

export function signInDemoAdmin() {
  const demoUser = {
    email: 'admin.demo@inetdigital.edu.co',
    rol: 'Administrador Demo',
    esDemo: true,
  };
  writeLocal(STORAGE_KEYS.adminUser, demoUser);
  return demoUser;
}

export async function signOutAdmin() {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignorar si no había sesión remota activa
    }
  }
  writeLocal(STORAGE_KEYS.adminUser, null);
}

export function getSavedAdminUser() {
  return readLocal(STORAGE_KEYS.adminUser, null);
}
