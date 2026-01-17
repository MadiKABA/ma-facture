// schemas/login.schema.ts
import { z } from 'zod';

export const loginSchema = z.object({
    loginMethod: z.enum(['phone', 'email']),
    countryCode: z.string().optional(),
    phoneNumber: z.string().optional(),
    email: z.string().email('Email invalide').optional(), // ✅ corrigé
    password: z.string().min(6, 'Le mot de passe doit avoir au moins 6 caractères'),
    rememberMe: z.boolean(),
});

export type LoginInput = z.infer<typeof loginSchema>;
