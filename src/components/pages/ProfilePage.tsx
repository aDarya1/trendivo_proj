import { User, Package, Heart, Settings, LogOut } from "lucide-react";
import { Button } from "../ui/button";

interface ProfilePageProps {
  onNavigate: (page: string) => void;
}

export default function ProfilePage({ onNavigate }: ProfilePageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-6">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">Moje Konto</h1>
                <p className="text-gray-600">Zarządzaj swoim kontem i zamówieniami</p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => {}}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all text-left group"
            >
              <Package className="w-8 h-8 text-orange-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-2">Moje Zamówienia</h3>
              <p className="text-gray-600">Sprawdź status swoich zamówień</p>
            </button>

            <button
              onClick={() => {}}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all text-left group"
            >
              <Heart className="w-8 h-8 text-orange-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-2">Ulubione</h3>
              <p className="text-gray-600">Zobacz zapisane produkty</p>
            </button>

            <button
              onClick={() => {}}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all text-left group"
            >
              <Settings className="w-8 h-8 text-orange-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-2">Ustawienia</h3>
              <p className="text-gray-600">Zarządzaj danymi konta</p>
            </button>

            <button
              onClick={() => {}}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all text-left group"
            >
              <LogOut className="w-8 h-8 text-orange-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-2">Wyloguj się</h3>
              <p className="text-gray-600">Zakończ sesję</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

