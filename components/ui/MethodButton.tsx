import React, { useState } from 'react';
import { Eye, EyeOff, Phone, Mail, Check } from 'lucide-react';

interface Country {
    code: string;
    name: string;
    flag: string;
    maxDigits: number;
}

export default function LoginComponent() {
    const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone');
    const [countryCode, setCountryCode] = useState<string>('+221');
    const [phoneNumber, setPhoneNumber] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [rememberMe, setRememberMe] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [showCountrySelect, setShowCountrySelect] = useState<boolean>(false);

    const countries: Country[] = [
        { code: '+221', name: 'Sénégal', flag: '🇸🇳', maxDigits: 9 },
        { code: '+224', name: 'Guinée', flag: '🇬🇳', maxDigits: 9 },
        { code: '+225', name: 'Côte d\'Ivoire', flag: '🇨🇮', maxDigits: 10 },
        { code: '+226', name: 'Burkina Faso', flag: '🇧🇫', maxDigits: 8 },
        { code: '+227', name: 'Niger', flag: '🇳🇪', maxDigits: 8 },
        { code: '+228', name: 'Togo', flag: '🇹🇬', maxDigits: 8 },
        { code: '+229', name: 'Bénin', flag: '🇧🇯', maxDigits: 8 },
        { code: '+33', name: 'France', flag: '🇫🇷', maxDigits: 9 },
    ];

    const selectedCountry = countries.find(c => c.code === countryCode) || countries[0];

    const handleSubmit = async (e: React.FormEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setIsLoading(true);

        setTimeout(() => {
            console.log('Connexion avec:', { loginMethod, countryCode, phoneNumber, email, password, rememberMe });
            setIsLoading(false);
        }, 1500);
    };

    const formatPhoneNumber = (value: string): string => {
        const cleaned = value.replace(/\D/g, '');
        const limited = cleaned.slice(0, selectedCountry.maxDigits);

        if (limited.length <= 2) return limited;
        if (limited.length <= 5) return `${limited.slice(0, 2)} ${limited.slice(2)}`;
        if (limited.length <= 7) return `${limited.slice(0, 2)} ${limited.slice(2, 5)} ${limited.slice(5)}`;
        return `${limited.slice(0, 2)} ${limited.slice(2, 5)} ${limited.slice(5, 7)} ${limited.slice(7)}`;
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatPhoneNumber(e.target.value);
        setPhoneNumber(formatted);
    };

    return (
        <div className="min-h-screen bg-linear-to-b from-gray-50 to-white flex items-center justify-center p-4">

            {/* Container principal - Mobile First */}
            <div className="w-full max-w-md flex flex-col">

                <div className="w-full bg-white rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10">

                    {/* Logo - Plus grand sur mobile */}
                    <div className="flex justify-center mb-6 sm:mb-8">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-20 lg:h-20 bg-black rounded-2xl flex items-center justify-center shadow-xl">
                            <svg className="w-12 h-12 sm:w-14 sm:h-14 lg:w-12 lg:h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                    </div>

                    {/* Titre - Texte plus grand sur mobile */}
                    <div className="text-center space-y-2 mb-8 sm:mb-10">
                        <h1 className="text-3xl sm:text-4xl lg:text-3xl font-bold text-gray-900">Connexion</h1>
                        <p className="text-base sm:text-lg lg:text-base text-gray-500">Accédez à votre compte</p>
                    </div>

                    {/* Sélection de méthode - Boutons plus grands sur mobile */}
                    <div className="grid grid-cols-2 gap-3 mb-8">
                        <button
                            type="button"
                            onClick={() => setLoginMethod('phone')}
                            className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-5 sm:py-4 px-4 rounded-2xl font-semibold transition-all active:scale-95 ${loginMethod === 'phone'
                                ? 'bg-black text-white shadow-lg'
                                : 'bg-gray-100 text-gray-600 active:bg-gray-200'
                                }`}
                        >
                            <Phone className="w-6 h-6 sm:w-5 sm:h-5" />
                            <span className="text-sm sm:text-base">Téléphone</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setLoginMethod('email')}
                            className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-5 sm:py-4 px-4 rounded-2xl font-semibold transition-all active:scale-95 ${loginMethod === 'email'
                                ? 'bg-black text-white shadow-lg'
                                : 'bg-gray-100 text-gray-600 active:bg-gray-200'
                                }`}
                        >
                            <Mail className="w-6 h-6 sm:w-5 sm:h-5" />
                            <span className="text-sm sm:text-base">Email</span>
                        </button>
                    </div>

                    {/* Formulaire */}
                    <div className="space-y-6 mb-6">

                        {/* Champ Téléphone ou Email */}
                        {loginMethod === 'phone' ? (
                            <div className="space-y-3">
                                <label className="block text-base sm:text-lg font-semibold text-gray-700">
                                    Numéro de téléphone
                                </label>
                                <div className="relative">
                                    {/* Sélecteur de pays */}
                                    <button
                                        type="button"
                                        onClick={() => setShowCountrySelect(!showCountrySelect)}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 bg-gray-50 hover:bg-gray-100 active:bg-gray-200 px-3 py-2 rounded-xl border-r-2 border-gray-300 transition-colors z-10"
                                    >
                                        <Phone className="w-5 h-5 text-gray-500" />
                                        <span className="text-2xl">{selectedCountry.flag}</span>
                                        <span className="text-base font-semibold text-gray-700">{countryCode}</span>
                                        <svg className={`w-4 h-4 text-gray-500 transition-transform ${showCountrySelect ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {/* Dropdown des pays */}
                                    {showCountrySelect && (
                                        <>
                                            <div
                                                className="fixed inset-0 z-20"
                                                onClick={() => setShowCountrySelect(false)}
                                            />
                                            <div className="absolute left-0 top-full mt-2 w-full max-w-xs bg-white rounded-2xl shadow-2xl border-2 border-gray-100 max-h-80 overflow-y-auto z-30">
                                                {countries.map((country) => (
                                                    <button
                                                        key={country.code}
                                                        type="button"
                                                        onClick={() => {
                                                            setCountryCode(country.code);
                                                            setShowCountrySelect(false);
                                                            setPhoneNumber('');
                                                        }}
                                                        className={`w-full flex items-center gap-3 px-4 py-4 hover:bg-gray-50 active:bg-gray-100 transition-colors ${countryCode === country.code ? 'bg-gray-50 font-semibold' : ''
                                                            }`}
                                                    >
                                                        <span className="text-2xl">{country.flag}</span>
                                                        <span className="flex-1 text-left text-base">{country.name}</span>
                                                        <span className="font-semibold text-gray-700">{country.code}</span>
                                                        {countryCode === country.code && (
                                                            <Check className="w-5 h-5 text-black" strokeWidth={3} />
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                        </>
                                    )}

                                    <input
                                        type="tel"
                                        value={phoneNumber}
                                        onChange={handlePhoneChange}
                                        placeholder="77 123 45 67"
                                        className="w-full pl-44 pr-5 py-5 sm:py-6 text-xl sm:text-2xl lg:text-xl font-medium border-2 border-gray-200 rounded-2xl focus:border-black focus:outline-none transition-colors"
                                        required
                                        inputMode="numeric"
                                    />
                                </div>
                                <p className="text-sm text-gray-500 ml-1">
                                    📱 {selectedCountry.name === 'Sénégal' ? 'Exemple: 77 123 45 67' : `Exemple: ${selectedCountry.name}`}
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <label className="block text-base sm:text-lg font-semibold text-gray-700">
                                    Adresse email
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="votre@email.com"
                                        className="w-full pl-16 pr-5 py-5 sm:py-6 text-xl sm:text-2xl lg:text-xl font-medium border-2 border-gray-200 rounded-2xl focus:border-black focus:outline-none transition-colors"
                                        required
                                        inputMode="email"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Champ Mot de passe */}
                        <div className="space-y-3">
                            <label className="block text-base sm:text-lg font-semibold text-gray-700">
                                Mot de passe
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-5 pr-16 py-5 sm:py-6 text-xl sm:text-2xl lg:text-xl font-medium border-2 border-gray-200 rounded-2xl focus:border-black focus:outline-none transition-colors"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 active:text-gray-600 transition-colors p-2"
                                >
                                    {showPassword ? <EyeOff className="w-6 h-6 sm:w-7 sm:h-7" /> : <Eye className="w-6 h-6 sm:w-7 sm:h-7" />}
                                </button>
                            </div>
                        </div>

                        {/* Se souvenir & Mot de passe oublié - Empilé sur mobile */}
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <button
                                type="button"
                                onClick={() => setRememberMe(!rememberMe)}
                                className="flex items-center gap-3 active:opacity-70"
                            >
                                <div className={`w-6 h-6 sm:w-5 sm:h-5 rounded-lg border-2 flex items-center justify-center transition-all ${rememberMe
                                    ? 'bg-black border-black'
                                    : 'border-gray-300'
                                    }`}>
                                    {rememberMe && <Check className="w-4 h-4 sm:w-3 sm:h-3 text-white" strokeWidth={3} />}
                                </div>
                                <span className="text-base sm:text-sm text-gray-600">
                                    Se souvenir de moi
                                </span>
                            </button>

                            <a
                                href="/mot-de-passe-oublie"
                                className="text-base sm:text-sm text-gray-600 active:text-black font-semibold transition-colors text-center sm:text-right"
                            >
                                Mot de passe oublié ?
                            </a>
                        </div>

                        {/* Bouton de connexion - Extra large sur mobile */}
                        <button
                            onClick={handleSubmit}
                            disabled={isLoading}
                            className="w-full bg-black text-white py-6 sm:py-5 rounded-2xl font-bold text-xl sm:text-lg active:scale-98 transition-all disabled:opacity-50 disabled:active:scale-100 shadow-xl mt-8"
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
                    </div>

                    {/* Ligne de séparation */}
                    <div className="relative py-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t-2 border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-base sm:text-sm">
                            <span className="px-4 bg-white text-gray-500 font-medium">Nouveau sur la plateforme ?</span>
                        </div>
                    </div>

                    {/* Lien d'inscription - Large sur mobile */}
                    <div>
                        <a
                            href="/inscription"
                            className="flex items-center justify-center w-full py-6 sm:py-5 px-4 border-2 border-gray-200 rounded-2xl font-bold text-xl sm:text-lg text-gray-700 active:border-black active:text-black active:scale-98 transition-all shadow-sm"
                        >
                            Créer un compte
                        </a>
                    </div>
                </div>

                {/* Footer d'aide */}
                <div className="mt-6 text-center space-y-4">
                    <p className="text-base sm:text-sm text-gray-500 font-medium">
                        Besoin d&apos;aide ?
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 text-base sm:text-sm">
                        <a href="/support" className="text-gray-600 active:text-black font-semibold px-4 py-2 active:bg-gray-100 rounded-lg transition-colors">
                            📞 Contactez-nous
                        </a>
                        <span className="hidden sm:inline text-gray-300">•</span>
                        <a href="/guide" className="text-gray-600 active:text-black font-semibold px-4 py-2 active:bg-gray-100 rounded-lg transition-colors">
                            📖 Guide d&apos;utilisation
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}