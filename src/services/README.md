# Services Documentation

Este archivo documenta los servicios de la aplicación Ofixia, que siguen todas las reglas de CODING_STANDARDS.md.

## Estructura de Servicios

Todos los servicios siguen una estructura consistente:

### 1. Imports Organizados
```typescript
// Service imports
import { apiService, ApiError } from '@/services/api';

// Type imports
import { User, AuthResponse } from '@/types/auth';
import { ApiResponse, PaginatedApiResponse } from '@/types/common';
```

### 2. Documentación JSDoc Completa
```typescript
/**
 * Login user with email and password
 * @param credentials - Login credentials
 * @returns Promise<AuthResponse> - User data and token
 * @throws ApiError - When login fails
 */
login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
  // Implementation
}
```

### 3. Manejo de Errores Consistente
```typescript
try {
  const response: ApiResponse<AuthResponse> = await apiService.post('/auth/login', credentials);
  return response.data;
} catch (error) {
  console.error('🔐 login error:', error);
  if (error instanceof ApiError) {
    console.error(`🔐 API Error ${error.statusCode}: ${error.message}`);
  }
  throw error;
}
```

## Servicios Disponibles

### AuthService (`src/services/auth/index.ts`)

Maneja toda la autenticación y autorización de usuarios.

#### Métodos Disponibles:

- **`login(credentials)`** - Iniciar sesión
- **`register(userData)`** - Registrar nuevo usuario
- **`logout()`** - Cerrar sesión
- **`getProfile()`** - Obtener perfil del usuario
- **`refreshToken(token)`** - Renovar token
- **`forgotPassword(email)`** - Solicitar reset de contraseña
- **`resetPassword(token, newPassword)`** - Resetear contraseña
- **`changePassword(currentPassword, newPassword)`** - Cambiar contraseña

#### Ejemplo de Uso:
```typescript
import { authService } from '@/services/auth';

try {
  const authResponse = await authService.login({
    email: 'user@example.com',
    password: 'password123'
  });
  console.log('Login successful:', authResponse.user);
} catch (error) {
  if (error instanceof ApiError) {
    console.error(`Login failed: ${error.message}`);
  }
}
```

### ProviderService (`src/services/providers/index.ts`)

Maneja todas las operaciones relacionadas con proveedores.

#### Métodos Disponibles:

- **`searchProviders(filters)`** - Buscar proveedores con filtros
- **`getProvider(id)`** - Obtener proveedor por ID
- **`getFeaturedProviders(limit)`** - Obtener proveedores destacados
- **`createProvider(data)`** - Crear nuevo proveedor
- **`updateProvider(id, data)`** - Actualizar proveedor
- **`deleteProvider(id)`** - Eliminar proveedor
- **`verifyProvider(id, data)`** - Verificar proveedor

#### Ejemplo de Uso:
```typescript
import { providerService } from '@/services/providers';

try {
  const searchResults = await providerService.searchProviders({
    search: 'plomero',
    page: 1,
    limit: 10,
    sort: 'rating',
    order: 'desc'
  });
  console.log('Found providers:', searchResults.data);
} catch (error) {
  if (error instanceof ApiError) {
    console.error(`Search failed: ${error.message}`);
  }
}
```

## Reglas de CODING_STANDARDS.md Seguidas

### ✅ API Services & React Query
- **Use Axios for HTTP requests** - ✅ Usando `apiService` basado en Axios
- **Implement proper error handling** - ✅ Try-catch en todos los métodos
- **Use TypeScript interfaces for API responses** - ✅ Tipos específicos para todas las respuestas
- **Centralize API configuration** - ✅ `apiService` centralizado
- **Services should contain only API logic** - ✅ Sin lógica de React Query
- **NEVER use `any` type** - ✅ Todos los tipos están definidos
- **Create specific types** - ✅ Tipos en `@/types/` directory
- **Use proper error types** - ✅ `ApiError` class y tipos de error

### ✅ Error Handling
- **Use try-catch blocks for async operations** - ✅ En todos los métodos
- **Log errors for debugging** - ✅ Console.error con contexto
- **Show user-friendly error messages** - ✅ ApiError con mensajes descriptivos

### ✅ TypeScript Guidelines
- **Use strict mode** - ✅ Configurado en tsconfig.json
- **Define proper interfaces** - ✅ Interfaces específicas para cada endpoint
- **NEVER use `any` type** - ✅ Todos los tipos están tipados

### ✅ Documentation
- **JSDoc comments** - ✅ Documentación completa en cada método
- **Parameter descriptions** - ✅ Descripción de parámetros
- **Return type descriptions** - ✅ Descripción de tipos de retorno
- **Error documentation** - ✅ Documentación de errores posibles

## Patrones de Uso

### 1. Crear un Nuevo Servicio
```typescript
// src/services/example/index.ts
import { apiService, ApiError } from '@/services/api';
import { ApiResponse } from '@/types/common';

export const exampleService = {
  /**
   * Get example data
   * @param id - Example identifier
   * @returns Promise<ExampleData> - Example data
   * @throws ApiError - When fetch fails
   */
  getExample: async (id: string): Promise<ExampleData> => {
    try {
      const response: ApiResponse<ExampleData> = await apiService.get(`/example/${id}`);
      return response.data;
    } catch (error) {
      console.error('🔍 getExample error:', error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },
};
```

### 2. Crear un Hook Correspondiente
```typescript
// src/hooks/example/useExample.ts
import { useQuery } from '@tanstack/react-query';
import { exampleService } from '@/services/example';
import { queryKeys } from '@/utils/queryKeys';

export const useExample = (id: string) => {
  return useQuery({
    queryKey: [queryKeys.example.detail, id],
    queryFn: () => exampleService.getExample(id),
    enabled: !!id,
  });
};
```

## Beneficios de esta Implementación

1. **Consistencia** - Todos los servicios siguen el mismo patrón
2. **Type Safety** - TypeScript verifica todos los tipos
3. **Error Handling** - Manejo robusto de errores
4. **Documentación** - JSDoc completo para todos los métodos
5. **Mantenibilidad** - Código fácil de mantener y extender
6. **Debugging** - Logs detallados para debugging
7. **Reutilización** - Patrones reutilizables en nuevos servicios

## Próximos Pasos

1. **Crear más servicios** siguiendo este patrón
2. **Implementar hooks** para cada servicio
3. **Agregar tests** para los servicios
4. **Documentar casos de uso** específicos
