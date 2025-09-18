# Ofixia Mobile App

Una aplicación móvil profesional para conectar usuarios con proveedores de servicios, construida con React Native y Expo.

## 🚀 Características

- **Búsqueda Avanzada**: Filtros por categoría, ubicación, calificación y más
- **Sistema de Autenticación**: Login, registro y gestión de perfiles
- **Modo Oscuro/Claro**: Soporte completo de temas con persistencia
- **Navegación Intuitiva**: Bottom tabs y sidebar para fácil navegación
- **Búsqueda en Tiempo Real**: Resultados instantáneos mientras escribes
- **Paginación Inteligente**: Carga infinita de resultados
- **Cache Inteligente**: React Query para optimización de performance

## 🛠️ Tech Stack

- **Framework**: React Native con Expo
- **Lenguaje**: TypeScript
- **Estado**: Zustand + React Query
- **Navegación**: React Navigation (planeado)
- **UI**: Componentes nativos personalizados
- **HTTP Client**: Axios
- **Storage**: AsyncStorage
- **Iconos**: Expo Vector Icons (Ionicons)

## 📱 Estructura del Proyecto

```
marketplace-mobile/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── common/         # Componentes comunes (Header, Sidebar, etc.)
│   │   ├── home/           # Componentes específicos de Home
│   │   └── search/         # Componentes de búsqueda
│   ├── screens/            # Pantallas de la aplicación
│   │   ├── home/           # Pantalla principal
│   │   ├── search/         # Pantalla de búsqueda
│   │   ├── favorites/      # Pantalla de favoritos
│   │   └── profile/        # Pantalla de perfil
│   ├── hooks/              # Hooks personalizados
│   │   ├── auth/           # Hooks de autenticación
│   │   ├── providers/      # Hooks de providers
│   │   ├── users/          # Hooks de usuarios
│   │   └── theme/          # Hooks de tema
│   ├── services/           # Servicios de API
│   │   ├── api.ts          # Configuración de Axios
│   │   ├── auth/           # Servicios de autenticación
│   │   ├── providers/      # Servicios de providers
│   │   └── users/          # Servicios de usuarios
│   ├── store/              # Estado global (Zustand)
│   │   ├── auth/           # Store de autenticación
│   │   ├── navigation/     # Store de navegación
│   │   └── ui/             # Store de UI (sidebar, tema)
│   ├── types/              # Tipos TypeScript
│   │   ├── auth/           # Tipos de autenticación
│   │   ├── providers/      # Tipos de providers
│   │   ├── users/          # Tipos de usuarios
│   │   └── common.ts       # Tipos comunes
│   ├── constants/          # Constantes de la aplicación
│   ├── utils/              # Utilidades
│   │   ├── colors.ts       # Sistema de colores
│   │   └── queryKeys.ts    # Claves de React Query
│   └── theme/              # Configuración de tema
├── assets/                 # Recursos estáticos
└── docs/                   # Documentación
```

## 🎨 Sistema de Temas

### Características
- **Detección Automática**: Se adapta al tema del sistema
- **Toggle Manual**: Cambio manual entre modo claro/oscuro
- **Persistencia**: Se guarda la preferencia del usuario
- **Cobertura Completa**: Todos los componentes soportan ambos modos
- **Colores Semánticos**: Sistema de colores intuitivo

### Implementación
```typescript
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';

const { isDark } = useTheme();
const backgroundColor = getColor('surface', isDark);
```

## 🔍 Sistema de Búsqueda

### Endpoint Principal
```
GET /providers
```

### Parámetros Soportados
- **search**: Búsqueda por texto
- **category**: Filtro por categoría
- **service**: Filtro por servicio específico
- **country_id/province_id/city_id**: Filtros de ubicación
- **sort**: Ordenamiento (rating, created_at, name)
- **order**: Orden (asc, desc)
- **page/limit**: Paginación

### Características
- **Búsqueda en Tiempo Real**: Resultados mientras escribes
- **Filtros Visuales**: Interfaz intuitiva para aplicar filtros
- **Paginación Infinita**: Carga automática de más resultados
- **Cache Inteligente**: React Query para optimización
- **Estados de Carga**: Feedback visual completo

## 🚀 Instalación

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn
- Expo CLI
- iOS Simulator o Android Emulator

### Pasos

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd marketplace-mobile
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
# Copiar el archivo de ejemplo
cp env.example .env

# Editar .env con tu configuración
EXPO_PUBLIC_API_URL=http://tu-backend-url.com/api
```

4. **Iniciar la aplicación**
```bash
npx expo start
```

5. **Ejecutar en dispositivo/simulador**
- Presiona `i` para iOS Simulator
- Presiona `a` para Android Emulator
- Escanea el QR con Expo Go en tu dispositivo

## ⚙️ Configuración

### Variables de Entorno
Crea un archivo `.env` en la raíz del proyecto:

```env
# API Configuration
EXPO_PUBLIC_API_URL=http://localhost:3000/api

# App Configuration
EXPO_PUBLIC_APP_NAME=Ofixia
EXPO_PUBLIC_APP_VERSION=1.0.0
```

### Configuración del Backend
La aplicación está configurada para trabajar con un backend NestJS que:
- Envía respuestas con estructura `{ data: ... }`
- Soporta autenticación JWT
- Implementa el endpoint `/providers` con filtros y paginación
- Maneja CORS correctamente

## 📱 Funcionalidades Principales

### 🏠 Pantalla Principal (Home)
- **SearchBar**: Búsqueda rápida de proveedores
- **Providers Destacados**: Lista horizontal de proveedores destacados
- **Categorías Populares**: Acceso rápido a categorías principales
- **Pull-to-Refresh**: Actualización de datos

### 🔍 Pantalla de Búsqueda
- **Búsqueda Avanzada**: Filtros por texto, categoría, ubicación
- **Ordenamiento**: Por calificación, fecha, nombre
- **Resultados Paginados**: Carga infinita de resultados
- **Estados Visuales**: Loading, error, empty states

### ⭐ Favoritos
- **Lista de Favoritos**: Proveedores guardados por el usuario
- **Gestión**: Agregar/remover favoritos
- **Sincronización**: Con el backend

### 👤 Perfil
- **Información Personal**: Datos del usuario
- **Configuración**: Preferencias de la aplicación
- **Tema**: Toggle entre modo claro/oscuro
- **Gestión de Cuenta**: Logout, cambio de contraseña

### 🧭 Navegación
- **Bottom Tabs**: Navegación principal entre pantallas
- **Sidebar**: Menú lateral con opciones adicionales
- **Header**: Logo y botón de menú en todas las pantallas

## 🎯 Desarrollo

### Estructura Modular
Cada módulo (auth, providers, users) tiene su propia estructura:
```
module/
├── components/     # Componentes específicos del módulo
├── screens/        # Pantallas del módulo
├── services/       # Servicios de API
├── hooks/          # Hooks personalizados
├── store/          # Estado del módulo
├── types/          # Tipos TypeScript
└── constants/      # Constantes del módulo
```

### Convenciones de Código
- **Componentes**: PascalCase, archivos `.tsx`
- **Hooks**: camelCase, prefijo `use`
- **Servicios**: camelCase, sufijo `Service`
- **Tipos**: PascalCase, archivos `.ts`
- **Constantes**: UPPER_SNAKE_CASE

### Componentes Reutilizables
- **Tamaño por defecto**: Todos los componentes usan `sm` como tamaño predeterminado
- **Soporte de tema**: Todos los componentes soportan modo oscuro/claro
- **Props tipadas**: TypeScript completo en todos los componentes

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm start          # Iniciar Expo
npm run ios        # Ejecutar en iOS
npm run android    # Ejecutar en Android
npm run web        # Ejecutar en web

# Linting y formateo
npm run lint       # Ejecutar ESLint
npm run lint:fix   # Corregir errores de linting
npm run format     # Formatear código con Prettier

# Testing (futuro)
npm test           # Ejecutar tests
npm run test:watch # Tests en modo watch
```

## 📚 Documentación Adicional

- [CODING_STANDARDS.md](./docs/CODING_STANDARDS.md) - Estándares de código
- [API_DOCUMENTATION.md](./docs/API_DOCUMENTATION.md) - Documentación de API
- [COMPONENT_GUIDE.md](./docs/COMPONENT_GUIDE.md) - Guía de componentes

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🆘 Soporte

Si tienes problemas o preguntas:
1. Revisa la documentación
2. Busca en los issues existentes
3. Crea un nuevo issue con detalles completos

---

**Ofixia Mobile App** - Conectando usuarios con los mejores proveedores de servicios.
