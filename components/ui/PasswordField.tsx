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
        <div>
            <label className="block text-base text-gray-700">
                Mot de passe
            </label>
            <div className="relative mt-3">
                <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                        <Input {...field} type={show ? 'text' : 'password'} placeholder="••••••••" className='text-gray-700' />
                    )}
                />
                <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-600 active:text-gray-600 transition-colors p-2"
                    onClick={() => setShow(!show)}
                    aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                >
                    {show ? <EyeOff /> : <Eye />}
                </Button>

                {formState.errors.password?.message && (
                    <p className="text-red-500 text-sm mt-1">{String(formState.errors.password.message)}</p>
                )}
            </div>
        </div>

    );
}
