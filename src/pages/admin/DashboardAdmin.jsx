import { useState } from 'react';
import {
  BookOpen,
  Camera,
  CheckCircle2,
  Database,
  Edit3,
  ExternalLink,
  GraduationCap,
  Image as ImageIcon,
  LogOut,
  Megaphone,
  Menu,
  MessageCircle,
  Plus,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { CATEGORIAS_PROGRAMAS } from '../../data/programasData';
import { CATEGORIAS_NOTICIAS } from '../../data/noticiasData';
import { CATEGORIAS_GALERIA } from '../../data/galeriaData';
import { getConnectionMode } from '../../services/apiService';

const TABS = [
  {
    id: 'programas',
    label: 'Gestionar Programas',
    icon: BookOpen,
  },
  {
    id: 'leads',
    label: 'Bandeja de Aspirantes / Leads',
    icon: Users,
  },
  {
    id: 'contenidos',
    label: 'Gestionar Noticias y Galería',
    icon: Megaphone,
  },
];

function limpiarTelefonoWhatsApp(tel) {
  const digits = String(tel || '').replace(/\D/g, '');
  if (!digits) return '573136032938';
  return digits.startsWith('57') ? digits : `57${digits}`;
}

export default function DashboardAdmin({
  adminUser,
  programas,
  onSavePrograma,
  leads,
  noticias,
  onSaveNoticia,
  onDeleteNoticia,
  galeria,
  onCreateGaleriaItem,
  onDeleteGaleriaItem,
  onLogout,
  onGoPublic,
}) {
  const [tabActiva, setTabActiva] = useState('programas');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const modoConexion = getConnectionMode();

  // Programas form state
  const [programaFormOpen, setProgramaFormOpen] = useState(false);
  const [editandoProgramaId, setEditandoProgramaId] = useState(null);
  const [programaForm, setProgramaForm] = useState({
    nombre: '',
    categoria: CATEGORIAS_PROGRAMAS[0],
    area: '',
    duracion: '',
    modalidad: '',
    resumen: '',
  });

  // Noticias form state
  const [noticiaFormOpen, setNoticiaFormOpen] = useState(false);
  const [editandoNoticiaId, setEditandoNoticiaId] = useState(null);
  const [noticiaForm, setNoticiaForm] = useState({
    titulo: '',
    categoria: CATEGORIAS_NOTICIAS[0],
    fecha: new Date().toISOString().slice(0, 10),
    resumen: '',
    contenido: '',
  });

  // Galería form state
  const [galeriaFormOpen, setGaleriaFormOpen] = useState(false);
  const [galeriaForm, setGaleriaForm] = useState({
    titulo: '',
    categoria: CATEGORIAS_GALERIA[0],
    descripcion: '',
    imagenUrl: '',
  });

  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  // Handlers: Programas
  const abrirNuevoPrograma = () => {
    setEditandoProgramaId(null);
    setProgramaForm({
      nombre: '',
      categoria: CATEGORIAS_PROGRAMAS[0],
      area: 'Formación Técnica',
      duracion: 'Por definir',
      modalidad: 'Presencial teórico-práctica en sede INET Santa Marta',
      resumen: '',
    });
    setProgramaFormOpen(true);
  };

  const abrirEditarPrograma = (prog) => {
    setEditandoProgramaId(prog.id);
    setProgramaForm({
      nombre: prog.nombre,
      categoria: prog.categoria,
      area: prog.area || '',
      duracion: prog.duracion || '',
      modalidad: prog.modalidad || '',
      resumen: prog.resumen || '',
    });
    setProgramaFormOpen(true);
  };

  const guardarPrograma = async (e) => {
    e.preventDefault();
    if (!programaForm.nombre.trim()) return;

    await onSavePrograma(
      {
        nombre: programaForm.nombre.trim(),
        categoria: programaForm.categoria,
        area: programaForm.area.trim() || 'Formación Técnica',
        duracion: programaForm.duracion.trim() || 'Por definir',
        modalidad:
          programaForm.modalidad.trim() ||
          'Presencial teórico-práctica en sede INET Santa Marta',
        resumen:
          programaForm.resumen.trim() ||
          'Programa de formación institucional INET Digital en Santa Marta.',
      },
      editandoProgramaId
    );
    showToast(
      editandoProgramaId
        ? 'Programa actualizado correctamente.'
        : 'Nuevo programa agregado al catálogo.'
    );
    setProgramaFormOpen(false);
  };

  // Handlers: Noticias
  const abrirNuevaNoticia = () => {
    setEditandoNoticiaId(null);
    setNoticiaForm({
      titulo: '',
      categoria: CATEGORIAS_NOTICIAS[0],
      fecha: new Date().toISOString().slice(0, 10),
      resumen: '',
      contenido: '',
    });
    setNoticiaFormOpen(true);
  };

  const abrirEditarNoticia = (noticia) => {
    setEditandoNoticiaId(noticia.id);
    setNoticiaForm({
      titulo: noticia.titulo,
      categoria: noticia.categoria,
      fecha: noticia.fecha,
      resumen: noticia.resumen,
      contenido: noticia.contenido,
    });
    setNoticiaFormOpen(true);
  };

  const guardarNoticia = async (e) => {
    e.preventDefault();
    if (!noticiaForm.titulo.trim() || !noticiaForm.resumen.trim()) return;

    await onSaveNoticia(
      {
        titulo: noticiaForm.titulo.trim(),
        categoria: noticiaForm.categoria,
        fecha: noticiaForm.fecha,
        resumen: noticiaForm.resumen.trim(),
        contenido: noticiaForm.contenido.trim() || noticiaForm.resumen.trim(),
      },
      editandoNoticiaId
    );
    showToast(
      editandoNoticiaId
        ? 'Noticia actualizada.'
        : 'Noticia publicada en el portal.'
    );
    setNoticiaFormOpen(false);
  };

  const eliminarNoticia = async (id) => {
    await onDeleteNoticia(id);
    showToast('Noticia eliminada.');
  };

  // Handlers: Galería
  const guardarGaleriaItem = async (e) => {
    e.preventDefault();
    if (!galeriaForm.titulo.trim()) return;

    const fallbackSvg = `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560"><rect width="800" height="560" fill="#0F172A"/><text x="400" y="275" text-anchor="middle" font-family="system-ui" font-size="26" font-weight="700" fill="#FFFFFF">${galeriaForm.titulo.trim()}</text><text x="400" y="315" text-anchor="middle" font-family="system-ui" font-size="16" fill="#0D9488">${galeriaForm.categoria}</text></svg>`
    )}`;

    await onCreateGaleriaItem({
      titulo: galeriaForm.titulo.trim(),
      categoria: galeriaForm.categoria,
      descripcion:
        galeriaForm.descripcion.trim() ||
        'Registro fotográfico institucional de INET Santa Marta.',
      imagenUrl: galeriaForm.imagenUrl.trim() || fallbackSvg,
    });
    setGaleriaForm({
      titulo: '',
      categoria: CATEGORIAS_GALERIA[0],
      descripcion: '',
      imagenUrl: '',
    });
    setGaleriaFormOpen(false);
    showToast('Elemento agregado a la galería.');
  };

  const eliminarGaleriaItem = async (id) => {
    await onDeleteGaleriaItem(id);
    showToast('Imagen removida de la galería.');
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-[#111827]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Dark Sidebar (#0F172A) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#0F172A] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D9488] text-white">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="block text-base font-extrabold tracking-tight leading-none">
                INET <span className="text-[#0D9488]">CMS</span>
              </span>
              <span className="mt-1 block text-[11px] text-gray-400">
                Panel Administrativo
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Cerrar menú lateral"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 px-4 py-6" aria-label="Menú CMS">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const activa = tabActiva === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setTabActiva(tab.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                  activa
                    ? 'bg-[#0D9488] text-white shadow-sm'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4 space-y-2">
          <div className="rounded-xl bg-white/5 px-3.5 py-2.5 text-xs">
            <p className="font-semibold text-white truncate">
              {adminUser?.email || 'admin.demo@inetdigital.edu.co'}
            </p>
            <p className="text-gray-400">{adminUser?.rol || 'Administrador'}</p>
          </div>

          <button
            type="button"
            onClick={onGoPublic}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            <ExternalLink className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
            <span>Ver sitio público</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/10 hover:text-red-200"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-gray-200 p-2 text-[#111827] hover:bg-gray-50 lg:hidden"
              aria-label="Abrir menú lateral"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg font-extrabold text-[#111827] sm:text-xl">
                {TABS.find((t) => t.id === tabActiva)?.label}
              </h1>
              <p className="text-xs text-gray-500">
                Instituto Nacional de Estudios Técnicos · Santa Marta
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {toastMsg && (
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0D9488]/10 px-4 py-1.5 text-xs font-semibold text-[#0D9488]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{toastMsg}</span>
              </div>
            )}
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600">
              <Database className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
              <span>
                {modoConexion === 'supabase' ? 'Supabase Cloud' : 'Modo Local'}
              </span>
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 space-y-8">
          {/* Summary Cards */}
          <section
            aria-label="Resumen institucional"
            className="grid gap-5 sm:grid-cols-3"
          >
            <div className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Programas Activos
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0D9488]/10 text-[#0D9488]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[#111827]">
                {programas.length}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                En 4 categorías oficiales
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Nuevos Prospectos / Leads
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0D9488]/10 text-[#0D9488]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[#111827]">
                {leads.length}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Preinscripciones y consultas web
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Noticias Publicadas
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0D9488]/10 text-[#0D9488]">
                  <Megaphone className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[#111827]">
                {noticias.length}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Y {galeria.length} elementos en galería
              </p>
            </div>
          </section>

          {/* TAB A: Gestionar Programas */}
          {tabActiva === 'programas' && (
            <section className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-[#111827]">
                    Catálogo de Programas y Cursos
                  </h2>
                  <p className="text-sm text-gray-500">
                    Crea o actualiza la oferta académica visible en el portal
                    público.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={abrirNuevoPrograma}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0F766E]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Nuevo Programa</span>
                </button>
              </div>

              {programaFormOpen && (
                <form
                  onSubmit={guardarPrograma}
                  className="mt-6 rounded-2xl border border-[#0D9488]/30 bg-gray-50 p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#111827]">
                      {editandoProgramaId ? 'Editar Programa' : 'Crear Programa'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setProgramaFormOpen(false)}
                      className="text-gray-500 hover:text-[#111827]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-700">
                        Nombre del programa
                      </label>
                      <input
                        type="text"
                        required
                        value={programaForm.nombre}
                        onChange={(e) =>
                          setProgramaForm((p) => ({ ...p, nombre: e.target.value }))
                        }
                        placeholder="Ej. Técnico en..."
                        className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-700">
                        Categoría oficial
                      </label>
                      <select
                        value={programaForm.categoria}
                        onChange={(e) =>
                          setProgramaForm((p) => ({
                            ...p,
                            categoria: e.target.value,
                          }))
                        }
                        className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                      >
                        {CATEGORIAS_PROGRAMAS.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-700">
                        Área
                      </label>
                      <input
                        type="text"
                        value={programaForm.area}
                        onChange={(e) =>
                          setProgramaForm((p) => ({ ...p, area: e.target.value }))
                        }
                        placeholder="Ej. Salud y Estética"
                        className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-700">
                        Duración
                      </label>
                      <input
                        type="text"
                        value={programaForm.duracion}
                        onChange={(e) =>
                          setProgramaForm((p) => ({
                            ...p,
                            duracion: e.target.value,
                          }))
                        }
                        placeholder="Ej. 3 semestres / 40 horas"
                        className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-700">
                      Modalidad
                    </label>
                    <input
                      type="text"
                      value={programaForm.modalidad}
                      onChange={(e) =>
                        setProgramaForm((p) => ({
                          ...p,
                          modalidad: e.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-700">
                      Resumen
                    </label>
                    <textarea
                      rows={2}
                      value={programaForm.resumen}
                      onChange={(e) =>
                        setProgramaForm((p) => ({ ...p, resumen: e.target.value }))
                      }
                      className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setProgramaFormOpen(false)}
                      className="rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="rounded-full bg-[#111827] px-6 py-2 text-sm font-semibold text-white hover:bg-[#0D9488]"
                    >
                      {editandoProgramaId ? 'Guardar cambios' : 'Crear programa'}
                    </button>
                  </div>
                </form>
              )}

              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      <th className="py-3 pr-4">Programa</th>
                      <th className="py-3 px-4">Categoría</th>
                      <th className="py-3 px-4">Duración</th>
                      <th className="py-3 pl-4 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {programas.map((prog) => (
                      <tr key={prog.id} className="hover:bg-gray-50/70">
                        <td className="py-3.5 pr-4">
                          <p className="font-semibold text-[#111827]">
                            {prog.nombre}
                          </p>
                          <p className="text-xs text-gray-500">{prog.area}</p>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-block rounded-full bg-[#0D9488]/10 px-3 py-1 text-xs font-semibold text-[#0D9488]">
                            {prog.categoria}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-gray-600">
                          {prog.duracion}
                        </td>
                        <td className="py-3.5 pl-4 text-right">
                          <button
                            type="button"
                            onClick={() => abrirEditarPrograma(prog)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3.5 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#0D9488] hover:text-[#0D9488]"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Editar</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TAB B: Bandeja de Aspirantes / Leads */}
          {tabActiva === 'leads' && (
            <section className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-xs sm:p-8">
              <div>
                <h2 className="text-lg font-bold text-[#111827]">
                  Bandeja de Aspirantes / Leads
                </h2>
                <p className="text-sm text-gray-500">
                  Prospectos captados desde los formularios de preinscripción y
                  contacto institucional (con autorización Ley 1581).
                </p>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      <th className="py-3 pr-4">Nombre</th>
                      <th className="py-3 px-4">Teléfono / WhatsApp</th>
                      <th className="py-3 px-4">Programa de interés</th>
                      <th className="py-3 px-4">Fecha</th>
                      <th className="py-3 pl-4 text-right">Contacto directo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {leads.map((lead) => {
                      const waLink = `https://wa.me/${limpiarTelefonoWhatsApp(
                        lead.whatsapp
                      )}?text=${encodeURIComponent(
                        `Hola ${lead.nombre}, te saludamos desde admisiones de INET Santa Marta respecto a tu interés en "${lead.programa}".`
                      )}`;
                      return (
                        <tr key={lead.id} className="hover:bg-gray-50/70">
                          <td className="py-3.5 pr-4">
                            <p className="font-semibold text-[#111827]">
                              {lead.nombre}
                            </p>
                            <p className="text-xs text-gray-500">{lead.correo}</p>
                          </td>
                          <td className="py-3.5 px-4 font-medium text-gray-700">
                            {lead.whatsapp}
                          </td>
                          <td className="py-3.5 px-4">
                            <p className="font-medium text-[#111827]">
                              {lead.programa}
                            </p>
                            {lead.origen && (
                              <span className="text-xs text-gray-500">
                                {lead.origen}
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-gray-600">
                            {lead.fecha}
                          </td>
                          <td className="py-3.5 pl-4 text-right">
                            <a
                              href={waLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#15803D]"
                            >
                              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Escribir por WhatsApp</span>
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TAB C: Gestionar Noticias y Galería */}
          {tabActiva === 'contenidos' && (
            <div className="space-y-8">
              {/* Noticias Manager */}
              <section className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#111827]">
                      Noticias y Convocatorias
                    </h2>
                    <p className="text-sm text-gray-500">
                      Publica convocatorias de matrícula, talleres y eventos.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={abrirNuevaNoticia}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0F766E]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Nueva Noticia</span>
                  </button>
                </div>

                {noticiaFormOpen && (
                  <form
                    onSubmit={guardarNoticia}
                    className="mt-6 rounded-2xl border border-[#0D9488]/30 bg-gray-50 p-6 space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold uppercase text-gray-700">
                          Título
                        </label>
                        <input
                          type="text"
                          required
                          value={noticiaForm.titulo}
                          onChange={(e) =>
                            setNoticiaForm((n) => ({ ...n, titulo: e.target.value }))
                          }
                          className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase text-gray-700">
                          Categoría
                        </label>
                        <select
                          value={noticiaForm.categoria}
                          onChange={(e) =>
                            setNoticiaForm((n) => ({
                              ...n,
                              categoria: e.target.value,
                            }))
                          }
                          className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                        >
                          {CATEGORIAS_NOTICIAS.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="block text-xs font-semibold uppercase text-gray-700">
                          Fecha
                        </label>
                        <input
                          type="date"
                          value={noticiaForm.fecha}
                          onChange={(e) =>
                            setNoticiaForm((n) => ({ ...n, fecha: e.target.value }))
                          }
                          className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold uppercase text-gray-700">
                          Resumen
                        </label>
                        <input
                          type="text"
                          required
                          value={noticiaForm.resumen}
                          onChange={(e) =>
                            setNoticiaForm((n) => ({
                              ...n,
                              resumen: e.target.value,
                            }))
                          }
                          className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-700">
                        Contenido detallado
                      </label>
                      <textarea
                        rows={3}
                        value={noticiaForm.contenido}
                        onChange={(e) =>
                          setNoticiaForm((n) => ({
                            ...n,
                            contenido: e.target.value,
                          }))
                        }
                        className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                      />
                    </div>

                    <div className="flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setNoticiaFormOpen(false)}
                        className="rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-semibold text-gray-700"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="rounded-full bg-[#111827] px-6 py-2 text-sm font-semibold text-white hover:bg-[#0D9488]"
                      >
                        {editandoNoticiaId ? 'Actualizar noticia' : 'Publicar noticia'}
                      </button>
                    </div>
                  </form>
                )}

                <div className="mt-6 space-y-3">
                  {noticias.map((not) => (
                    <div
                      key={not.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200/80 p-4"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="rounded-full bg-[#0D9488]/10 px-2.5 py-0.5 font-semibold text-[#0D9488]">
                            {not.categoria}
                          </span>
                          <span className="text-gray-500">{not.fecha}</span>
                        </div>
                        <p className="mt-1 font-bold text-[#111827] truncate">
                          {not.titulo}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => abrirEditarNoticia(not)}
                          className="inline-flex items-center gap-1 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#0D9488] hover:text-[#0D9488]"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          <span>Editar</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => eliminarNoticia(not.id)}
                          aria-label={`Eliminar ${not.titulo}`}
                          className="inline-flex items-center rounded-full border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Galería Manager */}
              <section className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="flex items-center gap-2 text-lg font-bold text-[#111827]">
                      <Camera className="h-5 w-5 text-[#0D9488]" aria-hidden="true" />
                      <span>Galería Multimedia</span>
                    </h2>
                    <p className="text-sm text-gray-500">
                      Administra las fotografías visibles en la galería pública.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setGaleriaFormOpen((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D9488]"
                  >
                    <ImageIcon className="h-4 w-4" aria-hidden="true" />
                    <span>Agregar Imagen</span>
                  </button>
                </div>

                {galeriaFormOpen && (
                  <form
                    onSubmit={guardarGaleriaItem}
                    className="mt-6 rounded-2xl border border-[#0D9488]/30 bg-gray-50 p-6 space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase text-gray-700">
                          Título de la fotografía
                        </label>
                        <input
                          type="text"
                          required
                          value={galeriaForm.titulo}
                          onChange={(e) =>
                            setGaleriaForm((g) => ({ ...g, titulo: e.target.value }))
                          }
                          className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase text-gray-700">
                          Categoría
                        </label>
                        <select
                          value={galeriaForm.categoria}
                          onChange={(e) =>
                            setGaleriaForm((g) => ({
                              ...g,
                              categoria: e.target.value,
                            }))
                          }
                          className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                        >
                          {CATEGORIAS_GALERIA.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase text-gray-700">
                          Descripción breve
                        </label>
                        <input
                          type="text"
                          value={galeriaForm.descripcion}
                          onChange={(e) =>
                            setGaleriaForm((g) => ({
                              ...g,
                              descripcion: e.target.value,
                            }))
                          }
                          className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase text-gray-700">
                          URL de imagen (opcional)
                        </label>
                        <input
                          type="url"
                          value={galeriaForm.imagenUrl}
                          onChange={(e) =>
                            setGaleriaForm((g) => ({
                              ...g,
                              imagenUrl: e.target.value,
                            }))
                          }
                          placeholder="https://... (deja vacío para marcador institucional)"
                          className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setGaleriaFormOpen(false)}
                        className="rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-semibold text-gray-700"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="rounded-full bg-[#0D9488] px-6 py-2 text-sm font-semibold text-white hover:bg-[#0F766E]"
                      >
                        Guardar en galería
                      </button>
                    </div>
                  </form>
                )}

                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {galeria.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-2xl border border-gray-200/80 p-3"
                    >
                      <img
                        src={item.imagenUrl}
                        alt={item.titulo}
                        className="h-16 w-20 shrink-0 rounded-xl object-cover bg-[#111827]"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-semibold text-[#0D9488]">
                          {item.categoria}
                        </span>
                        <p className="truncate text-sm font-bold text-[#111827]">
                          {item.titulo}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => eliminarGaleriaItem(item.id)}
                        aria-label={`Eliminar ${item.titulo}`}
                        className="rounded-full p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
