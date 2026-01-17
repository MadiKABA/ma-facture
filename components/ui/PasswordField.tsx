// components/ui/PasswordField.tsx
'use client';
import React from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from 'lucide-react';

interface PasswordFieldProps {
    show: boolean;
    setShow: (val: boolean) => void;
}

export default function PasswordField({ show, setShow }: PasswordFieldProps) {
    const { control, formState } = useFormContext();

    return (
        <div className="space-y-1">
            <label htmlFor="password" className="text-gray-700 font-medium">
                Mot de passe
            </label>

            <div className="relative">
                {/* Input password */}
                <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                        <Input
                            {...field}
                            type={show ? 'text' : 'password'}
                            placeholder="••••••••"
                            className="pr-12 text-gray-700"
                        />
                    )}
                />

                {/* Bouton montrer / masquer */}
                <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-600 hover:text-gray-800 focus:outline-none focus:ring-1 focus:ring-black rounded"
                    onClick={() => setShow(!show)}
                    aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                >
                    {show ? <EyeOff /> : <Eye />}
                </Button>
            </div>

            {/* Affichage des erreurs */}
            {formState.errors.password?.message && (
                <p className="text-red-500 text-sm mt-1">{String(formState.errors.password.message)}</p>
            )}
        </div>
    );
}
