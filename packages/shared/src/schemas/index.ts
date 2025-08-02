import { z } from 'zod';

export const LoginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
});

export const RegisterSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
  first_name: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  last_name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  phone: z.string().optional(),
});

export const CustomMeasurementsSchema = z.object({
  chest: z.number().positive().optional(),
  waist: z.number().positive().optional(),
  hips: z.number().positive().optional(),
  shoulders: z.number().positive().optional(),
  length: z.number().positive().optional(),
  sleeves: z.number().positive().optional(),
  inseam: z.number().positive().optional(),
});

export const AddToCartSchema = z.object({
  variant_id: z.string(),
  quantity: z.number().positive().int(),
  custom_measurements: CustomMeasurementsSchema.optional(),
});

export const UpdateCartItemSchema = z.object({
  quantity: z.number().positive().int(),
});

export const AddressSchema = z.object({
  first_name: z.string().min(1, 'Prénom requis'),
  last_name: z.string().min(1, 'Nom requis'),
  address_1: z.string().min(1, 'Adresse requise'),
  address_2: z.string().optional(),
  city: z.string().min(1, 'Ville requise'),
  country_code: z.string().length(2, 'Code pays invalide'),
  province: z.string().optional(),
  postal_code: z.string().min(1, 'Code postal requis'),
  phone: z.string().optional(),
  company: z.string().optional(),
});

export const PaymentMethodSchema = z.object({
  provider_id: z.string(),
  data: z.record(z.any()).optional(),
});

export type LoginInput = z.infer<typeof LoginSchema>;
export type RegisterInput = z.infer<typeof RegisterSchema>;
export type CustomMeasurementsInput = z.infer<typeof CustomMeasurementsSchema>;
export type AddToCartInput = z.infer<typeof AddToCartSchema>;
export type UpdateCartItemInput = z.infer<typeof UpdateCartItemSchema>;
export type AddressInput = z.infer<typeof AddressSchema>;
export type PaymentMethodInput = z.infer<typeof PaymentMethodSchema>;