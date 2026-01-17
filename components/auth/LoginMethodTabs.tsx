// components/auth/LoginMethodTabs.tsx
'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Phone, Mail } from 'lucide-react';
import PhoneField from '../ui/PhoneField';
import EmailField from '../ui/EmailField';

export default function LoginMethodTabs() {
    const { setValue, watch } = useFormContext();
    const loginMethod = watch('loginMethod');

    return (
        <div className="space-y-4">
            {/* Tabs de sélection */}
            <div className="grid grid-cols-2 gap-3">
                <Button
                    variant={loginMethod === 'phone' ? 'default' : 'outline'}
                    onClick={() => setValue('loginMethod', 'phone')}
                    className={`flex items-center justify-center gap-2 py-3 text-current sm:text-sm
                         ${loginMethod === 'phone'
                            ? 'bg-black text-white shadow-lg' : 'bg-gray-100 text-gray-600 active:bg-gray-200'}
                        `}
                >
                    <Phone className="w-5 h-5 sm:w-4 sm:h-4" />
                    <span>Téléphone</span>
                </Button>

                <Button
                    variant={loginMethod === 'email' ? 'default' : 'outline'}
                    onClick={() => setValue('loginMethod', 'email')}
                    className={`flex items-center justify-center gap-2 py-3 text-current sm:text-sm
                         ${loginMethod === 'email'
                            ? 'bg-black text-white shadow-lg' : 'bg-gray-100 text-gray-600 active:bg-gray-200'}
                        `}
                >
                    <Mail className="w-5 h-5 sm:w-4 sm:h-4" />
                    <span>Email</span>
                </Button>
            </div>

            {/* Affichage conditionnel du champ */}
            <div className="mt-7">
                {loginMethod === 'phone' ? <PhoneField /> : <EmailField />}
            </div>
        </div>
    );
}
