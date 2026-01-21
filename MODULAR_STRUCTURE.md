# 📁 Estructura Modular del Proyecto

## 📋 Descripción General

Este proyecto ha sido refactorizado de un monolito en `App.js` a una arquitectura modular manteniendo **exactamente la misma funcionalidad**.

## 🏗️ Estructura de Carpetas

```
src/
├── App.js                          # Componente principal (ahora limpio y modular)
├── firebase.js                     # Configuración de Firebase
├── index.js                        # Punto de entrada
├── index.css                       # Estilos globales
│
├── hooks/                          # 🎣 Custom Hooks (lógica reutilizable)
│   ├── useTickets.js              # Gestión de tickets (CRUD + loading)
│   └── useAudit.js                # Gestión de auditoría de código
│
├── components/                     # 🎨 Componentes reutilizables
│   ├── StatCard.js                # Tarjeta de estadísticas
│   ├── TicketCard.js              # Tarjeta individual de ticket
│   ├── SidebarItem.js             # Item de menú lateral
│   ├── Sidebar.js                 # Menú de navegación
│   ├── Footer.js                  # Pie de página
│   │
│   └── pages/                     # 📄 Páginas principales (secciones)
│       ├── TutorialPage.js        # Sección de tutorial
│       ├── AuditPage.js           # Sección de auditoría
│       └── DashboardPage.js       # Sección de gestión de mantenimiento
│
├── constants/                     # 🔧 Configuraciones y constantes
│   └── auditRules.js             # Reglas de auditoría de código
│
└── utils/                         # 🛠️ Funciones utilitarias
    └── statsCalculator.js        # Cálculo de estadísticas
```

## 📚 Detalle de Módulos

### **Hooks Personalizados** (`hooks/`)

#### `useTickets.js`

Maneja toda la lógica de tickets:

- 📥 Carga en tiempo real desde Firebase
- ➕ Agregar nuevos tickets
- 🗑️ Eliminar tickets
- ✏️ Actualizar estado (Abierto/Resuelto)
- 📊 Cambiar prioridad

```javascript
const { tickets, loading, handleAddTicket, handleDeleteTicket, ... } = useTickets();
```

#### `useAudit.js`

Gestiona la auditoría de código:

- 💻 Análisis de código en tiempo real
- 🔍 Detección de patrones problemáticos
- 💾 Almacenamiento en Firebase
- 📋 Visualización de hallazgos

```javascript
const { codeToAudit, setCodeToAudit, auditResults, runAudit } = useAudit();
```

### **Componentes** (`components/`)

#### Componentes Base

- `StatCard.js` - Tarjeta con ícono, etiqueta y valor
- `TicketCard.js` - Tarjeta de ticket con acciones
- `SidebarItem.js` - Botón de menú con badge

#### Componentes Complejos

- `Sidebar.js` - Barra de navegación completa
- `Footer.js` - Pie de página con info de Firebase

#### Componentes de Página

- `TutorialPage.js` - Información educativa
- `AuditPage.js` - Interfaz de auditoría
- `DashboardPage.js` - Gestión de tickets

### **Constantes** (`constants/`)

#### `auditRules.js`

Define las reglas de auditoría de código:

```javascript
{
  pattern: 'var ',
  message: 'Uso de "var" detectado. Usa "let" o "const".',
  severity: 'Baja'
}
```

### **Utilidades** (`utils/`)

#### `statsCalculator.js`

Función pura para calcular estadísticas:

```javascript
calculateStats(tickets);
// Retorna: { total, open, resolved, types }
```

## 🔄 Flujo de Datos

```
App.js
  ├─ useTickets() → tickets, loading, handlers
  ├─ useAudit() → code, results, handlers
  ├─ calculateStats() → stats
  │
  └─ Página Activa
      ├─ TutorialPage
      ├─ AuditPage
      └─ DashboardPage
```

## ✅ Funcionalidad Preservada

- ✅ Sincronización en tiempo real con Firebase
- ✅ Gestión completa de tickets (CRUD)
- ✅ Auditoría de código con 4 reglas
- ✅ Estadísticas dinámicas
- ✅ Navegación por pestañas
- ✅ Responsive design con Tailwind CSS
- ✅ Animaciones y estilos originales

## 🚀 Ventajas de la Estructura Modular

1. **Mantenibilidad** - Código más pequeño y enfocado
2. **Reusabilidad** - Componentes y hooks reutilizables
3. **Testabilidad** - Módulos más fáciles de probar
4. **Escalabilidad** - Fácil agregar nuevas funciones
5. **Separación de Responsabilidades** - Cada módulo tiene un propósito claro
6. **Claridad** - Código autodocumentado por nombres descriptivos

## 📝 Ejemplo de Uso

```javascript
// Antes: Todo mezclado en App.js (469 líneas)

// Ahora: Modular y limpio
import { useTickets } from './hooks/useTickets';
import { useAudit } from './hooks/useAudit';
import DashboardPage from './components/pages/DashboardPage';
import { calculateStats } from './utils/statsCalculator';

const App = () => {
  const { tickets, loading, handleAddTicket, ... } = useTickets();
  const { codeToAudit, auditResults, ... } = useAudit();
  const stats = calculateStats(tickets);

  return <DashboardPage {...props} />;
};
```

## 🔧 Próximos Pasos (Opcional)

- Agregar más reglas de auditoría
- Crear componentes para diferentes tipos de tickets
- Implementar temas (Light/Dark mode)
- Agregar búsqueda y filtros
- Internacionalización (i18n)
