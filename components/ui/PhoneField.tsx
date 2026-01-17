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
            <label htmlFor="phoneNumber" className='text-gray-700 mb-2'>Numéro de téléphone</label>
            <div className="flex gap-2 mt-2">
                <Controller
                    name="countryCode"
                    control={control}
                    render={({ field }) => (
                        <Popover open={open} onOpenChange={setOpen}>
                            <PopoverTrigger asChild>
                                <Input {...field} readOnly className="w-24 cursor-pointer text-gray-700" />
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
                                        >
                                            <span>{c.flag} {c.name}</span> {c.code === countryCode && <Check />}
                                        </CommandItem>
                                    ))}
                                </Command>
                            </PopoverContent>
                        </Popover>
                    )}
                />

                <Controller
                    name="phoneNumber"
                    control={control}
                    render={({ field }) => (
                        <Input {...field} placeholder="77 123 45 67" className="flex-1" />
                    )}
                />
            </div>

            {formState.errors.phoneNumber?.message && (
                <p className="text-red-500 text-sm mt-1">
                    {String(formState.errors.phoneNumber.message)}
                </p>
            )}
        </div>
    );
}
