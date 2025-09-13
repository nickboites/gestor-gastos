# 💰 Gestor de Gastos Personales

Una aplicación web moderna para el seguimiento y gestión de gastos personales, construida con React, TailwindCSS y Supabase.

## 🚀 Características

- ✅ **Registro de gastos** - Añade, edita y elimina gastos fácilmente
- 📊 **Categorización** - Organiza tus gastos por categorías personalizables
- 📈 **Dashboard visual** - Gráficos y estadísticas de tus hábitos de gasto
- 🔍 **Filtros avanzados** - Busca gastos por fecha, categoría o monto
- 📱 **Diseño responsivo** - Funciona perfectamente en móviles y desktop
- 🔐 **Autenticación segura** - Login/registro con Supabase Auth
- ☁️ **Sincronización en tiempo real** - Tus datos siempre actualizados

## 🛠️ Stack Tecnológico

- **Frontend**: React 18 + TypeScript
- **Estilos**: TailwindCSS
- **Componentes UI**: shadcn/ui
- **Base de datos**: Supabase (PostgreSQL)
- **Autenticación**: Supabase Auth
- **Gráficos**: Chart.js / Recharts
- **Build**: Vite
- **Icons**: Lucid Icons
- **Deploy**: Vercel / Netlify


## 📋 Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (v16 o superior)
- [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)
- Una cuenta en [Supabase](https://supabase.com/)

## ⚙️ Configuración

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Configurar variables de entorno**:
   Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:
   ```env
   VITE_SUPABASE_URL=tu_url_de_supabase
   VITE_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
   ```

3. **Configurar Supabase**:
   - Crea un nuevo proyecto en [Supabase](https://supabase.com/)
   - Ve a Settings > API para obtener tu URL y clave anónima
   - Ejecuta las migraciones SQL para crear las tablas necesarias

4. **Ejecutar en modo desarrollo**:
   ```bash
   npm run dev
   ```


## 📁 Estructura del Proyecto

src/
├── components/          # Componentes reutilizables
│   ├── ui/             # Componentes de interfaz básicos
│   ├── ExpenseForm/    # Formulario de gastos
│   ├── ExpenseList/    # Lista de gastos
│   ├── Dashboard/      # Panel principal
│   └── Auth/           # Componentes de autenticación
├── hooks/              # Custom hooks
│   ├── useAuth.js      # Hook de autenticación
│   ├── useExpenses.js  # Hook para gestión de gastos
│   └── useCategories.js # Hook para categorías
├── lib/                # Configuración y utilidades
│   ├── supabase.js     # Cliente de Supabase
│   └── utils.js        # Funciones auxiliares
├── pages/              # Páginas principales
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   └── Expenses.jsx
├── styles/             # Estilos globales
└── App.jsx             # Componente principal


## 🛠️ Stack Tecnológico

- **Frontend**: React 18 + TypeScript
- **Estilos**: TailwindCSS
- **Componentes UI**: shadcn/ui
- **Base de datos**: Supabase (PostgreSQL)
- **Autenticación**: Supabase Auth
- **Gráficos**: Chart.js / Recharts
- **Build**: Vite
- **Deploy**: Vercel / Netlify