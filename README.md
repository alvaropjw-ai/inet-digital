# INET Digital

Plataforma web institucional y panel administrativo (CMS) para el **Instituto Nacional de Estudios Técnicos (INET - Santa Marta)** — *"Inicia tu camino al Éxito con nosotros"*.

Integra el portal público informativo (identidad institucional, catálogo de oferta académica por categorías con descarga de pensum en PDF y preinscripción, galería multimedia, noticias/convocatorias y contacto con mapa en Santa Marta) junto con un panel administrativo privado (`/admin`) preparado para operar con **Supabase** (PostgreSQL + Auth + RLS) y respaldo automático local cuando no hay variables de entorno configuradas.

---

## Stack Tecnológico

- **Frontend:** [React 19](https://react.dev/) + [Vite 6](https://vite.dev/)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) con paleta oficial INET (`#0D9488`, `#FFFFFF`, `#111827`)
- **Iconografía:** [Lucide React](https://lucide.dev/)
- **Backend / BaaS:** [Supabase](https://supabase.com/) (`@supabase/supabase-js`) con esquema SQL y políticas Row Level Security (RLS)

---

## Estructura de Carpetas

```text
inet-digital/
├── .env.example                 # Plantilla de variables de entorno para Supabase
├── .gitignore                   # Exclusión de node_modules, dist y archivos .env
├── index.html                   # Documento raíz y tipografías
├── package.json                 # Dependencias y scripts
├── supabase_schema.sql          # Tablas PostgreSQL y políticas RLS para Supabase
├── vite.config.js               # Configuración de Vite + Tailwind CSS
└── src/
    ├── App.jsx                  # Enrutamiento público/admin y estado sincronizado
    ├── index.css                # Tokens de tema institucional y estilos base
    ├── main.jsx                 # Punto de entrada React
    ├── components/
    │   ├── Navbar.jsx           # Barra superior fija con acceso a WhatsApp
    │   └── Footer.jsx           # Pie de página institucional y acceso al CMS
    ├── data/
    │   ├── programasData.js     # Catálogo oficial (Técnicos, Diplomados, Talleres, Cursos)
    │   ├── noticiasData.js      # Convocatorias y novedades de respaldo local
    │   ├── galeriaData.js       # Marcadores fotográficos institucionales
    │   └── leadsData.js         # Prospectos iniciales para pruebas locales
    ├── pages/
    │   ├── public/
    │   │   ├── Inicio.jsx       # Hero oficial + Misión, Visión 2030 y Principios
    │   │   ├── Programas.jsx    # Catálogo filtrable por categorías oficiales
    │   │   ├── DetallePrograma.jsx # Landing de programa, PDF, WhatsApp y preinscripción
    │   │   ├── Galeria.jsx      # Galería multimedia con filtros y modal lightbox
    │   │   ├── Noticias.jsx     # Novedades académicas y modal de detalle
    │   │   └── Contacto.jsx     # Formulario Ley 1581, datos oficiales y mapa
    │   └── admin/
    │       ├── LoginAdmin.jsx   # Inicio de sesión (/admin/login) + Acceso Demo
    │       └── DashboardAdmin.jsx # CMS (/admin): Programas, Leads, Noticias y Galería
    └── services/
        ├── supabaseClient.js    # Cliente Supabase por variables de entorno
        ├── apiService.js        # Capa de servicios con fallback automático local
        └── pensumPdf.js         # Generador de ficha resumen de pensum en PDF
```

---

## Ejecución Rápida en Local

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno (opcional para modo local)

Si deseas conectar el proyecto a tu instancia de **Supabase**:

1. Copia `.env.example` como `.env` en la raíz del proyecto:
   ```bash
   cp .env.example .env
   ```
2. Completa `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con las credenciales públicas de tu proyecto en Supabase.
3. Ejecuta el contenido de `supabase_schema.sql` en el **SQL Editor** de Supabase para crear las tablas (`programas`, `leads_aspirantes`, `noticias`, `galeria`) y sus políticas RLS.

> Si no configuras `.env`, la aplicación entra automáticamente en **Modo Local (Fallback)** usando los datos de `src/data/` y `localStorage`, permitiendo navegar el portal y previsualizar `/admin` mediante **Acceso Demo**.

### 3. Iniciar servidor de desarrollo

```bash
npm run dev
```

Abre `http://localhost:5173/` en tu navegador.

### 4. Compilar para producción

```bash
npm run build
```

---

## Contacto Institucional (INET - Santa Marta)

- **Dirección:** Calle 11 #21-40 Barrio Los Olivos, Santa Marta
- **WhatsApp / Teléfono:** 313 603 2938
- **Correo:** institutonacionaldeestetica@hotmail.com
- **Redes:** `@inetsantamarta`
