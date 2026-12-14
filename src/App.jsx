import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Inicio from './pages/public/Inicio';
import Programas from './pages/public/Programas';
import DetallePrograma from './pages/public/DetallePrograma';
import Galeria from './pages/public/Galeria';
import Noticias from './pages/public/Noticias';
import Contacto from './pages/public/Contacto';
import Footer from './components/Footer';
import LoginAdmin from './pages/admin/LoginAdmin';
import DashboardAdmin from './pages/admin/DashboardAdmin';
import { PROGRAMAS_DATA } from './data/programasData';
import { NOTICIAS_DATA } from './data/noticiasData';
import { GALERIA_DATA } from './data/galeriaData';
import { LEADS_INICIALES } from './data/leadsData';
import {
  createGaleriaItem,
  createLead,
  deleteGaleriaItem,
  deleteNoticia,
  fetchGaleria,
  fetchLeads,
  fetchNoticias,
  fetchProgramas,
  getSavedAdminUser,
  saveNoticia,
  savePrograma,
  signOutAdmin,
} from './services/apiService';

export default function App() {
  const [pathname, setPathname] = useState(
    () => window.location.pathname || '/'
  );
  const [selectedPrograma, setSelectedPrograma] = useState(null);

  const [programas, setProgramas] = useState(PROGRAMAS_DATA);
  const [noticias, setNoticias] = useState(NOTICIAS_DATA);
  const [galeria, setGaleria] = useState(GALERIA_DATA);
  const [leads, setLeads] = useState(LEADS_INICIALES);
  const [adminUser, setAdminUser] = useState(() => getSavedAdminUser());

  useEffect(() => {
    let active = true;

    async function cargarDatos() {
      const [progs, nots, gals, aspirantes] = await Promise.all([
        fetchProgramas(),
        fetchNoticias(),
        fetchGaleria(),
        fetchLeads(),
      ]);
      if (!active) return;
      setProgramas(progs);
      setNoticias(nots);
      setGaleria(gals);
      setLeads(aspirantes);
    }

    cargarDatos();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigatePath = (nextPath) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToHash = (href) => {
    if (!href || !href.startsWith('#')) return;
    const id = href.slice(1);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (href) => {
    if (pathname !== '/') {
      navigatePath('/');
      setSelectedPrograma(null);
      setTimeout(() => scrollToHash(href), 70);
      return;
    }

    if (selectedPrograma) {
      setSelectedPrograma(null);
      setTimeout(() => scrollToHash(href), 50);
    } else {
      scrollToHash(href);
    }
  };

  const handleSelectPrograma = (programa) => {
    setSelectedPrograma(programa);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToProgramas = () => {
    setSelectedPrograma(null);
    setTimeout(() => scrollToHash('#programas'), 50);
  };

  const handleAgregarLead = async (nuevoLead) => {
    const saved = await createLead(nuevoLead);
    setLeads((prev) => [saved, ...prev]);
  };

  const handleSavePrograma = async (programaInput, editId) => {
    const saved = await savePrograma(programaInput, editId);
    if (!saved) return;
    setProgramas((prev) =>
      editId
        ? prev.map((p) => (p.id === editId ? saved : p))
        : [saved, ...prev]
    );
  };

  const handleSaveNoticia = async (noticiaInput, editId) => {
    const saved = await saveNoticia(noticiaInput, editId);
    if (!saved) return;
    setNoticias((prev) =>
      editId
        ? prev.map((n) => (n.id === editId ? saved : n))
        : [saved, ...prev]
    );
  };

  const handleDeleteNoticia = async (id) => {
    await deleteNoticia(id);
    setNoticias((prev) => prev.filter((n) => n.id !== id));
  };

  const handleCreateGaleriaItem = async (itemInput) => {
    const saved = await createGaleriaItem(itemInput);
    if (!saved) return;
    setGaleria((prev) => [saved, ...prev]);
  };

  const handleDeleteGaleriaItem = async (id) => {
    await deleteGaleriaItem(id);
    setGaleria((prev) => prev.filter((g) => g.id !== id));
  };

  const handleLoginSuccess = (user) => {
    setAdminUser(user);
    navigatePath('/admin');
  };

  const handleLogout = async () => {
    await signOutAdmin();
    setAdminUser(null);
    navigatePath('/admin/login');
  };

  // Rutas del Panel Administrativo (/admin/login y /admin)
  if (pathname === '/admin/login') {
    return (
      <LoginAdmin
        onLoginSuccess={handleLoginSuccess}
        onGoPublic={() => {
          setSelectedPrograma(null);
          navigatePath('/');
        }}
      />
    );
  }

  if (pathname === '/admin') {
    if (!adminUser) {
      return (
        <LoginAdmin
          onLoginSuccess={handleLoginSuccess}
          onGoPublic={() => {
            setSelectedPrograma(null);
            navigatePath('/');
          }}
        />
      );
    }

    return (
      <DashboardAdmin
        adminUser={adminUser}
        programas={programas}
        onSavePrograma={handleSavePrograma}
        leads={leads}
        noticias={noticias}
        onSaveNoticia={handleSaveNoticia}
        onDeleteNoticia={handleDeleteNoticia}
        galeria={galeria}
        onCreateGaleriaItem={handleCreateGaleriaItem}
        onDeleteGaleriaItem={handleDeleteGaleriaItem}
        onLogout={handleLogout}
        onGoPublic={() => {
          setSelectedPrograma(null);
          navigatePath('/');
        }}
      />
    );
  }

  // Rutas Públicas
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111827]">
      <Navbar onNavigate={handleNavigate} />

      <main className="flex-1">
        {selectedPrograma ? (
          <DetallePrograma
            programa={selectedPrograma}
            onBack={handleBackToProgramas}
            onAgregarLead={handleAgregarLead}
          />
        ) : (
          <>
            <Inicio />
            <Programas
              programas={programas}
              onSelectPrograma={handleSelectPrograma}
            />
            <Galeria galeria={galeria} />
            <Noticias noticias={noticias} />
            <Contacto
              programas={programas}
              onAgregarLead={handleAgregarLead}
            />
          </>
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onGoAdmin={() => navigatePath(adminUser ? '/admin' : '/admin/login')}
      />
    </div>
  );
}
