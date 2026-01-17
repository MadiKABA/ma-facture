'use client';

import { Check } from 'lucide-react';


export interface Country {
    code: string;
    name: string;
    flag: string;
    maxDigits: number;
}


export const CountrySelect = ({
    countries,
    selected,
    onSelect,
}: {
    countries: Country[];
    selected: Country;
    onSelect: (c: Country) => void;
}) => (
    <div role="listbox" aria-label="Choisir un pays">
        {countries.map((c) => (
            <button
                key={c.code}
                role="option"
                aria-selected={c.code === selected.code}
                onClick={() => onSelect(c)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50"
            >
                <span>{c.flag}</span>
                <span className="flex-1 text-left">{c.name}</span>
                <span>{c.code}</span>
                {c.code === selected.code && <Check aria-hidden />}
            </button>
        ))}
    </div>
);