import { useState } from 'react';
import {
  ArrowLeft,
  Database,
  GraduationCap,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  getConnectionMode,
  signInAdmin,
  signInDemoAdmin,
} from '../../services/apiService';

export default function LoginAdmin({ onLoginSuccess, onGoPublic }) {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const modoConexion = getConnectionMode();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!correo.trim() || !password.trim()) {
      setError('Ingresa tu correo institucional y contraseña para continuar.');
      return;
    }
    setError('');
    setCargando(true);
    try {
      const user = await signInAdmin(correo.trim(), password);
      onLoginSuccess(user);
    } catch (err) {
      setError(err.message || 'No fue posible iniciar sesión.');
    } finally {
      setCargando(false);
    }
  };

  const handleAccesoDemo = () => {
    setError('');
    const user = signInDemoAdmin();
    onLoginSuccess(user);
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#0F172A] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <button
          type="button"
          onClick={onGoPublic}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition-colors hover:text-[#0D9488]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver al sitio público</span>
        </button>

        <div className="rounded-3xl border border-white/10 bg-white p-8 text-[#111827] shadow-2xl sm:p-10">
          {/* Brand Header */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D9488] text-white shadow-sm">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="block text-lg font-extrabold tracking-tight text-[#111827] leading-none">
                INET <span className="text-[#0D9488]">Digital</span> CMS
              </span>
              <span className="mt-1 block text-xs font-medium text-gray-500">
                Panel Administrativo Privado
              </span>
            </div>
          </div>

          <div className="mt-6">
            <h1 className="text-2xl font-extrabold tracking-tight text-[#111827]">
              Iniciar Sesión
            </h1>
            <p className="mt-1.5 text-sm text-gray-600">
              Acceso exclusivo para gestión de programas, leads, noticias y
              galería de INET Santa Marta.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-700"
              >
                Correo electrónico
              </label>
              <div className="relative mt-1.5">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                  aria-hidden="true"
                />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  placeholder="administracion@inet.edu.co"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-700"
              >
                Contraseña
              </label>
              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={cargando}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2 disabled:opacity-60"
            >
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              <span>{cargando ? 'Verificando...' : 'Ingresar al Panel'}</span>
            </button>
          </form>

          <div className="mt-6 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={handleAccesoDemo}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0D9488] bg-[#0D9488]/5 px-6 py-3 text-sm font-semibold text-[#0D9488] transition-colors hover:bg-[#0D9488] hover:text-white"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Acceso Demo (Vista previa)</span>
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-gray-500">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
              <span>Estructura preparada para autenticación con Supabase Auth</span>
            </p>
            <p className="mt-1.5 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-[#0D9488]">
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {modoConexion === 'supabase'
                  ? 'Conectado a Supabase Cloud'
                  : 'Modo Local Activo (Fallback automático sin .env)'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
