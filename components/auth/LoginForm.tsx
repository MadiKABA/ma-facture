// components/auth/LoginForm.tsx
'use client';
import React, { useState } from 'react';
import { FormProvider } from 'react-hook-form';
import { useLoginForm } from '@/hooks/useLoginForm';
import LoginMethodTabs from './LoginMethodTabs';
import PasswordField from '../ui/PasswordField';
import RememberMe from '../ui/RememberMe';

export default function LoginForm() {
    const form = useLoginForm();
    const [show, setShow] = useState(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);


    return (
        <FormProvider {...form}>
            <form
                onSubmit={form.handleSubmit((data) => console.log(data))}
                className="space-y-6"
            >
                <LoginMethodTabs />
                <PasswordField show={show} setShow={setShow} />
                <RememberMe />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full btn btn-primary py-2 my-3 rounded-lg  bg-black text-white font-semibold hover:bg-gray-900 active:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {isLoading ? (
                        <span className="flex items-center justify-center gap-3">
                            <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Connexion...
                        </span>
                    ) : (
                        'Se connecter'
                    )}
                </button>
                <div className='flex justify-center mt-5'>
                    <a
                        href="/mot-de-passe-oublie"
                        className="text-base sm:text-sm text-gray-600 active:text-black font-semibold transition-colors text-center sm:text-right"
                    >
                        Créer un compte
                    </a>
                </div>

            </form>

        </FormProvider>
    );
}
