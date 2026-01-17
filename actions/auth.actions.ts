// actions/auth.actions.ts
'use server';
import { loginSchema, LoginInput } from '@/schemas/login.schema';

export async function loginAction(input: LoginInput) {
    const data = loginSchema.parse(input);
    // TODO: Auth réelle (JWT / Credentials / Supabase / Clerk)
    console.log('Connexion réelle', data);
    return true;
}
