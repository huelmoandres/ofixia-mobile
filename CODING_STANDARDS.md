# Coding Standards & Best Practices

## Project Structure
```
src/
├── components/          # Reusable components
│   ├── common/         # Generic components (Button, Input, etc.)
│   ├── auth/           # Authentication components
│   ├── users/          # User-related components
│   ├── providers/      # Provider-related components
│   ├── products/       # Product-related components
│   └── categories/     # Category-related components
├── screens/            # Screen components
│   ├── auth/           # Authentication screens
│   ├── users/          # User-related screens
│   ├── providers/      # Provider-related screens
│   ├── products/       # Product-related screens
│   └── categories/     # Category-related screens
├── navigation/         # Navigation configuration
├── services/           # API services and external integrations
│   ├── auth/           # Authentication services
│   ├── users/          # User services
│   ├── providers/      # Provider services
│   ├── products/       # Product services
│   └── categories/     # Category services
├── store/              # State management (Zustand)
│   ├── auth/           # Authentication store
│   ├── users/          # User store
│   ├── providers/      # Provider store
│   ├── products/       # Product store
│   └── categories/     # Category store
├── hooks/              # Custom hooks
│   ├── auth/           # Authentication hooks
│   ├── users/          # User hooks
│   ├── providers/      # Provider hooks
│   ├── products/       # Product hooks
│   └── categories/     # Category hooks
├── utils/              # Utility functions and helpers
├── types/              # TypeScript type definitions
│   ├── auth/           # Authentication types
│   ├── users/          # User types
│   ├── providers/      # Provider types
│   ├── products/       # Product types
│   ├── categories/     # Category types
│   └── common/         # Shared types
├── constants/          # App constants and configuration
│   ├── auth/           # Authentication constants
│   ├── users/          # User constants
│   ├── providers/      # Provider constants
│   ├── products/       # Product constants
│   └── categories/     # Category constants
└── assets/             # Images, fonts, and other static assets
```

## Code Standards

### General Rules
- **Language**: All code must be written in English
- **Comments**: Avoid unnecessary comments. Code should be self-explanatory
- **Naming**: Use descriptive names for variables, functions, and components
- **Indentation**: 2 spaces for indentation
- **Line Length**: Maximum 100 characters per line

### File Naming
- **Components**: PascalCase (e.g., `UserProfile.tsx`)
- **Hooks**: camelCase with 'use' prefix (e.g., `useAuth.ts`)
- **Services**: camelCase (e.g., `authService.ts`)
- **Types**: PascalCase (e.g., `UserTypes.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_ENDPOINTS.ts`)

### Dark Mode Implementation (MANDATORY)
**ALL NEW COMPONENTS MUST IMPLEMENT DARK MODE SUPPORT**

#### Required Imports:
```typescript
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
```

#### Implementation Pattern:
```typescript
export const Component: React.FC<ComponentProps> = ({ 
  title, 
  onPress, 
  size = 'sm'
}) => {
  const { isDark } = useTheme();

  return (
    <View style={{
      backgroundColor: getColor('surface', isDark),
      borderColor: getColor('border', isDark),
    }}>
      <Text style={{
        color: getColor('text', isDark),
      }}>
        {title}
      </Text>
    </View>
  );
};
```

#### Color System Usage:
- **Background**: `getColor('background', isDark)` - Main app background
- **Surface**: `getColor('surface', isDark)` - Cards, inputs, containers
- **Text**: `getColor('text', isDark)` - Primary text
- **TextSecondary**: `getColor('textSecondary', isDark)` - Secondary text
- **TextMuted**: `getColor('textMuted', isDark)` - Placeholders, disabled text
- **Primary**: `getColor('primary', isDark)` - Buttons, links, accents
- **Border**: `getColor('border', isDark)` - Borders and dividers
- **BorderLight**: `getColor('borderLight', isDark)` - Light borders
- **Success**: `getColor('success', isDark)` - Success states
- **Warning**: `getColor('warning', isDark)` - Warning states
- **Error**: `getColor('error', isDark)` - Error states

#### Dark Mode Rules:
- **NEVER use hardcoded colors** - Always use `getColor()` function
- **NEVER use NativeBase theme props** - Use React Native styles with `getColor()`
- **ALWAYS test both modes** - Light and dark mode must work
- **ALWAYS import useTheme** - Every component that renders UI
- **ALWAYS use semantic color names** - Don't use hex values directly

### Component Structure & Reusability
```typescript
// 1. Imports (external libraries first, then internal)
import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';

// 2. Types/Interfaces (always in @/types/ directory)
interface ComponentProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}

// 3. Component
export const Component: React.FC<ComponentProps> = ({ 
  title, 
  onPress, 
  variant = 'primary',
  size = 'sm' // Default to small size
}) => {
  // 4. Hooks (ALWAYS include useTheme for dark mode)
  const { isDark } = useTheme();
  const [state, setState] = useState<boolean>(false);

  // 5. Handlers
  const handlePress = (): void => {
    onPress();
  };

  // 6. Render with dark mode support
  return (
    <View style={{
      backgroundColor: getColor('surface', isDark),
      borderColor: getColor('border', isDark),
    }}>
      <Text style={{
        color: getColor('text', isDark),
      }}>
        {title}
      </Text>
    </View>
  );
};
```

### Component Reusability Guidelines
- **Always prioritize reusability** when creating components
- **Break down complex components** into smaller, reusable pieces
- **Create generic components** in `@/components/common/` for cross-module use
- **Use composition over inheritance** for flexible component design
- **Make components configurable** through props rather than hardcoding
- **Extract business logic** into custom hooks to keep components pure
- **Follow the DRY principle** - Don't Repeat Yourself
- **Create component variants** instead of duplicating similar components
- **Use proper TypeScript interfaces** for all component props
- **Document complex components** with usage examples
- **NEVER use `any` type** in component props or state
- **Create specific types** for all component interfaces in `@/types/` directory
- **Always use 'sm' (small) as default size** for all components with size variants

### Component Organization
```
components/
├── common/              # Reusable across all modules
│   ├── Button/
│   ├── Input/
│   ├── Card/
│   └── Modal/
├── auth/                # Auth-specific components
├── users/               # User-specific components
└── [module]/            # Module-specific components
```

### State Management (Zustand)
- Use Zustand for global state
- Keep stores simple and focused
- Use TypeScript for store types
- Prefer local state when possible

### Hooks & Notifications
- **ALWAYS handle user feedback in hooks** - Use notification system for mutations
- **Use `showApiError()` in onError callbacks** - For API error notifications
- **Use `showSuccess()` in onSuccess callbacks** - For successful operation feedback
- **Import notification functions** from `@/utils/notifications`
- **Handle both ApiError and generic errors** - Provide appropriate error messages
- **Use consistent error handling patterns** across all hooks
- **Provide meaningful success messages** - Let users know when operations complete
- **Use `showInfo()` for logout and similar operations** - Informational feedback

### API Services & React Query
- Use Axios for HTTP requests
- Implement proper error handling with ApiError class
- Use TypeScript interfaces for API responses
- Centralize API configuration
- Use React Query for server state management
- Centralize query keys in `@/utils/queryKeys`
- Services should contain only API logic (no React Query)
- Hooks should contain React Query logic and use services
- Use mutations for data modifications, queries for data fetching
- **NEVER use `any` type** in API responses or request parameters
- **Create specific types** for all API interfaces in `@/types/` directory
- **Use proper error types** for API error handling
- **Wrap all API calls in try-catch blocks** - Services should handle errors gracefully
- **Use ApiError class for consistent error handling** - Import from `@/services/api`
- **Services should re-throw errors** - Let hooks handle user notifications
- **Use JSDoc comments** for all service methods with proper documentation
- **Handle API response structure correctly** - Use `ApiResponse<T>` and `PaginatedResponse<T>` from `@/types/common`
- **Import common types from `@/types/common`** - `ApiResponse`, `ApiErrorResponse`, `PaginatedResponse`
- **ALWAYS use endpoint constants** - Import from `@/constants/[module]/index.ts` (e.g., `PROVIDER_ENDPOINTS`, `CATEGORY_ENDPOINTS`)
- **NEVER hardcode API endpoints** - Always use constants for maintainability and consistency
- **Update endpoint constants when adding new endpoints** - Keep constants in sync with service methods

### Navigation
- Use React Navigation 6
- Define route types
- Keep navigation logic in dedicated files
- Use typed navigation

### Styling
- Use NativeBase components when possible
- Avoid inline styles
- Use theme tokens for consistency
- Implement responsive design

### Error Handling & Notifications
- Use try-catch blocks for async operations
- Implement proper error boundaries
- Show user-friendly error messages using the notification system
- Log errors for debugging
- **ALWAYS use the notification system** for user feedback
- **Use `showApiError()` for API errors** - Automatically handles ApiError instances
- **Use `showSuccess()` for successful operations** - Provides positive feedback
- **Use `showError()` for general errors** - For non-API related errors
- **Use `showInfo()` for informational messages** - For general information
- **Use `showWarning()` for warnings** - For cautionary messages
- **Import notifications from `@/utils/notifications`** - Centralized notification system
- **NEVER use console.log for user feedback** - Always use notifications
- **Handle errors gracefully** - Show appropriate messages without crashing the app

### Performance & Reusability
- Use React.memo for expensive components
- Implement proper list virtualization
- Optimize images and assets
- Use lazy loading when appropriate
- **Reuse components whenever possible** to reduce bundle size
- **Extract common patterns** into reusable utilities
- **Use component composition** to avoid prop drilling
- **Implement proper memoization** for expensive calculations
- **Create shared constants** for repeated values
- **Use utility functions** for common operations across modules

### Testing
- Write unit tests for utilities and hooks
- Use Jest and React Native Testing Library
- Test critical user flows
- Maintain good test coverage
- **NEVER create test files or example files in the main codebase**
- All testing should be done in dedicated test directories
- Example files should be created only when explicitly requested

### Git Workflow
- Use conventional commits
- Create feature branches
- Review code before merging
- Keep commits atomic and focused

### Dependencies
- Use stable versions only
- Regularly update dependencies
- Document breaking changes
- Avoid unnecessary dependencies

### Security
- Never commit sensitive data
- Use environment variables for API keys
- Implement proper authentication
- Validate user inputs

### Accessibility
- Use proper accessibility labels
- Implement keyboard navigation
- Support screen readers
- Test with accessibility tools

## Commit Message Format
```
type(scope): description

feat(auth): add login functionality
fix(navigation): resolve navigation stack issue
docs(readme): update installation instructions
style(components): improve button styling
refactor(services): simplify API service structure
test(hooks): add tests for useAuth hook
chore(deps): update dependencies
```

## TypeScript Guidelines
- Use strict mode
- Define proper interfaces for all data structures
- **NEVER use `any` type** - Always create proper TypeScript types
- Use union types when appropriate
- Implement proper error types
- Use path aliases for imports (e.g., `@/types`, `@/components`)
- **Create reusable type utilities** for common patterns
- **Use generic types** for flexible, reusable components
- **Extract shared interfaces** to common types when used across modules
- **Use proper type composition** to build complex types from simpler ones
- **Always place types in `@/types/` directory** with proper module organization
- **Use `unknown` instead of `any`** when type is truly unknown
- **Create specific types** for function parameters and return values
- **Use type guards** when working with union types
- **Use common API types** from `@/types/common` - `ApiResponse<T>`, `ApiErrorResponse`, `PaginatedResponse<T>`
- **Centralize shared types** in `@/types/common/index.ts` for consistency
- **Use semantic type names** - `PaginatedResponse` instead of `PaginatedApiResponse`
- **Keep common types simple** - Only essential types that are used across modules

## Import Guidelines
- Always use path aliases instead of relative imports
- Use `@/` prefix for all internal imports
- Keep imports organized: external libraries first, then internal with aliases
- Use modular imports for better organization
- Example:
  ```typescript
  // External libraries
  import React from 'react';
  import { View } from 'react-native';
  import { Box, Text } from 'native-base';
  
  // Internal imports with aliases (modular structure)
  import { User, LoginCredentials } from '@/types/auth';
  import { UserProfile } from '@/types/users';
  import { Button } from '@/components/common/Button';
  import { useAuthStore } from '@/store/auth';
  import { AUTH_ENDPOINTS } from '@/constants/auth';
  import { USER_ENDPOINTS } from '@/constants/users';
  import { useAuth } from '@/hooks/auth/useAuth';
  import { useUserProfile } from '@/hooks/users/useUser';
  import { authService } from '@/services/auth';
  import { userService } from '@/services/users';
  import { queryKeys } from '@/utils/queryKeys';
  ```

## Modular Structure Guidelines
- Each module (auth, users, providers, products, categories) should be self-contained
- Types, stores, services, hooks, and constants should be organized by module
- Use specific imports from modules rather than general imports
- Focus on auth and users modules for initial development
- **Index Files**: Only create index.ts files when there are multiple files in a module or when re-exporting is needed
- **Reusability**: Extract common functionality into shared utilities and components
- **Separation of Concerns**: Keep modules focused and avoid cross-module dependencies when possible
- Example:
  ```typescript
  // ✅ Good - specific module imports
  import { User, LoginCredentials } from '@/types/auth';
  import { UserProfile } from '@/types/users';
  import { useAuthStore } from '@/store/auth';
  import { useAuth } from '@/hooks/auth/useAuth';
  import { useUserProfile } from '@/hooks/users/useUser';
  import { authService } from '@/services/auth';
  import { userService } from '@/services/users';
  
  // ❌ Avoid - general imports
  import { User, UserProfile } from '@/types';
  import { useAuthStore } from '@/store';
  ```

## NativeBase Guidelines
- Use theme tokens for colors, spacing, and typography
- Implement consistent component variants
- Use responsive design patterns
- Follow NativeBase design system principles

## Authentication & User Management Guidelines
- All authentication logic should be in the `@/types/auth`, `@/store/auth`, `@/services/auth`, `@/hooks/auth` modules
- User-related functionality should be in the `@/types/users`, `@/store/users`, `@/services/users`, `@/hooks/users` modules
- Use proper TypeScript interfaces for all auth and user data
- Implement proper error handling for authentication flows
- Store sensitive data securely using AsyncStorage with encryption when possible
- Use JWT tokens for authentication with proper refresh token handling
- Use React Query for server state management with centralized query keys
- Services should contain only API logic, hooks should contain React Query logic

## Expo Guidelines
- Use Expo SDK compatible packages
- Follow Expo best practices
- Use Expo managed workflow when possible
- Test on both iOS and Android regularly
