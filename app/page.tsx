import LoginForm from "@/components/auth/LoginForm";
import Image from "next/image";

export default function Home() {
  return (

    <main className="min-h-screen bg-linear-to-b from-gray-50 to-white flex items-center justify-center p-4">

      <div className="w-full max-w-md flex flex-col">
        <div className="w-full bg-white rounded-lg shadow-xl p-6 sm:p-8 lg:p-10">
          <div className="flex justify-center mb-6 sm:mb-8">
            <Image
              src="/logo-factural.png"
              alt="Logo Factural"
              width={150}
              height={50}
              className="object-contain"
            />
          </div>
          <div className="text-center space-y-2 mb-8 sm:mb-10">
            <h1 className="text-3xl sm:text-4xl lg:text-3xl font-bold text-gray-900">Connexion</h1>
          </div>
          <LoginForm />
        </div>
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

    </main>
  );
}
