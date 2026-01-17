// components/ui/RememberMe.tsx
'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Check } from 'lucide-react';

export default function RememberMe() {
    const { watch, setValue } = useFormContext();
    const rememberMe = watch('rememberMe');

    return (
        <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                {/* <button
                    type="button"
                    onClick={() => setValue('rememberMe', !rememberMe)}
                    className="flex items-center gap-2"
                >
                    <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${rememberMe ? 'bg-black border-black' : 'border-gray-300'
                        }`}>
                        {rememberMe && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <span className='text-base sm:text-smtext-gray-600'>Se souvenir de moi</span>
                </button> */}

                <a
                    href="/mot-de-passe-oublie"
                    className="text-base sm:text-sm text-gray-600 active:text-black font-semibold transition-colors text-center sm:text-right"
                >
                    Mot de passe oublié ?
                </a>
            </div>

        </div>

    );
}
