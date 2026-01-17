// components/ui/EmailField.tsx
'use client';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/input';

export default function EmailField() {
    const { control, formState } = useFormContext();

    return (
        <div className="space-y-1">
            <label htmlFor="email" className='text-gray-700 mb-2'>Adresse email</label>
            <Controller
                name="email"
                control={control}
                render={({ field }) => <Input {...field} placeholder="votre@email.com" />}
            />
            {formState.errors.email?.message && (
                <p className="text-red-500 text-sm mt-1">{String(formState.errors.email.message)}</p>
            )}
        </div>
    );
}
