// components/ui/PhoneField.tsx
'use client';
import React, { useState } from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Command, CommandItem } from '@/components/ui/command';
import { Check } from 'lucide-react';

const countries = [
    { code: '+221', name: 'Sénégal', flag: '🇸🇳', maxDigits: 9 },
    { code: '+224', name: 'Guinée', flag: '🇬🇳', maxDigits: 9 },
    { code: '+225', name: "Côte d'Ivoire", flag: '🇨🇮', maxDigits: 10 },
];

export default function PhoneField() {
    const { control, watch, setValue, formState } = useFormContext();
    const [open, setOpen] = useState(false);
    const countryCode = watch('countryCode') || '+221';
    const selectedCountry = countries.find(c => c.code === countryCode) || countries[0];

    return (
        <div className="space-y-1">
            <label htmlFor="phoneNumber" className="text-gray-700 mb-2">
                Numéro de téléphone
            </label>

            {/* Bloc unique country + number */}
            <div className="flex border-2 border-gray-200 rounded-lg overflow-hidden focus-within:border-black transition-colors">
                {/* Sélecteur pays */}
                <Controller
                    name="countryCode"
                    control={control}
                    render={({ field }) => (
                        <Popover open={open} onOpenChange={setOpen}>
                            <PopoverTrigger asChild>
                                <button
                                    type="button"
                                    className="flex items-center gap-2 px-4 bg-gray-100 hover:bg-gray-200 transition-colors"
                                >
                                    {/* <span className="text-lg">{selectedCountry.flag}</span> */}
                                    <span className="font-medium">{selectedCountry.code}</span>
                                </button>
                            </PopoverTrigger>
                            <PopoverContent className="w-48">
                                <Command>
                                    {countries.map(c => (
                                        <CommandItem
                                            key={c.code}
                                            onSelect={() => {
                                                field.onChange(c.code);
                                                setOpen(false);
                                            }}
                                            className="flex justify-between items-center"
                                        >
                                            <span>{c.flag} {c.name}</span>
                                            {c.code === countryCode && <Check />}
                                        </CommandItem>
                                    ))}
                                </Command>
                            </PopoverContent>
                        </Popover>
                    )}
                />

                {/* Input téléphone */}
                <Controller
                    name="phoneNumber"
                    control={control}
                    render={({ field }) => (
                        <Input
                            {...field}
                            placeholder="77 123 45 67"
                            className="flex-1 rounded-none border-none focus:ring-0 focus:outline-none"
                        />
                    )}
                />
            </div>

            {/* Erreurs */}
            {formState.errors.phoneNumber?.message && (
                <p className="text-red-500 text-sm mt-1">{String(formState.errors.phoneNumber.message)}</p>
            )}
        </div>
    );
}
