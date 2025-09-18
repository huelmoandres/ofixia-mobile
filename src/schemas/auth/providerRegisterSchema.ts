import { z } from 'zod';

// Schema para el formulario (sin transformación)
export const providerRegisterFormSchema = z.object({
  email: z
    .string()
    .min(1, 'El email es requerido')
    .email('El email no es válido'),
  password: z
    .string()
    .min(1, 'La contraseña es requerida')
    .min(6, 'La contraseña debe tener al menos 6 caracteres'),
  confirmPassword: z
    .string()
    .min(1, 'Confirma tu contraseña'),
  full_name: z
    .string()
    .min(1, 'El nombre completo es requerido')
    .min(2, 'El nombre debe tener al menos 2 caracteres'),
  phone_country: z
    .string()
    .min(1, 'El país del teléfono es requerido'),
  phone: z
    .string()
    .min(1, 'El teléfono es requerido')
    .min(8, 'El teléfono debe tener al menos 8 dígitos'),
  description: z
    .string()
    .min(1, 'La descripción es requerida')
    .min(10, 'La descripción debe tener al menos 10 caracteres'),
  years_of_experience: z
    .string()
    .min(1, 'Los años de experiencia son requeridos')
    .refine((val) => {
      const num = parseInt(val, 10);
      return !isNaN(num) && num >= 0 && num <= 50;
    }, 'Los años de experiencia deben estar entre 0 y 50'),
  country_id: z
    .string()
    .min(1, 'El país es requerido'),
  province_id: z
    .string()
    .min(1, 'La provincia es requerida'),
  city_id: z
    .string()
    .min(1, 'La ciudad es requerida'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

// Schema para la API (con transformación)
export const providerRegisterSchema = z.object({
  email: z
    .string()
    .min(1, 'El email es requerido')
    .email('El email no es válido'),
  password: z
    .string()
    .min(1, 'La contraseña es requerida')
    .min(6, 'La contraseña debe tener al menos 6 caracteres'),
  confirmPassword: z
    .string()
    .min(1, 'Confirma tu contraseña'),
  full_name: z
    .string()
    .min(1, 'El nombre completo es requerido')
    .min(2, 'El nombre debe tener al menos 2 caracteres'),
  phone_country: z
    .string()
    .min(1, 'El país del teléfono es requerido'),
  phone: z
    .string()
    .min(1, 'El teléfono es requerido')
    .min(8, 'El teléfono debe tener al menos 8 dígitos'),
  description: z
    .string()
    .min(1, 'La descripción es requerida')
    .min(10, 'La descripción debe tener al menos 10 caracteres'),
  years_of_experience: z
    .string()
    .min(1, 'Los años de experiencia son requeridos')
    .transform((val) => parseInt(val, 10))
    .refine((val) => !isNaN(val) && val >= 0, 'Los años de experiencia deben ser mayor o igual a 0')
    .refine((val) => !isNaN(val) && val <= 50, 'Los años de experiencia no pueden ser mayores a 50'),
  country_id: z
    .string()
    .min(1, 'El país es requerido'),
  province_id: z
    .string()
    .min(1, 'La provincia es requerida'),
  city_id: z
    .string()
    .min(1, 'La ciudad es requerida'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

// Tipo para el formulario
export type ProviderRegisterFormData = z.infer<typeof providerRegisterFormSchema>;

// Tipo para la API (con years_of_experience como number)
export type ProviderRegisterApiData = z.infer<typeof providerRegisterSchema>;
