// hooks/useLoginForm.ts
'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginInput } from '@/schemas/login.schema';

export function useLoginForm() {
    return useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            loginMethod: 'phone',
            countryCode: '+221',
            phoneNumber: '',
            email: '',
            password: '',
            rememberMe: false,
        },
        mode: 'onSubmit',
    });
}
