import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";
import DeliveryQuickAccess from "./DeliveryQuickAccess";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo i opis */}
          <div>
            <div className="bg-orange-500 text-white px-4 py-2 rounded inline-block mb-4">
              <span className="tracking-wider">TRENDIVO</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Twój sklep z najnowszymi trendami w modzie. Elegancja i styl dla kobiet i mężczyzn.
            </p>
            <p className="text-xs text-orange-400 italic">
              Żyj modą, oddychaj stylem
            </p>
          </div>

          {/* Informacje */}
          <div>
            <h3 className="mb-4">Informacje</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button onClick={() => onNavigate("about")} className="hover:text-orange-500 transition-colors">
                  O nas
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("contact")} className="hover:text-orange-500 transition-colors">
                  Kontakt
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("regulations")} className="hover:text-orange-500 transition-colors">
                  Regulamin
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("promotions")} className="hover:text-orange-500 transition-colors">
                  Promocje
                </button>
              </li>
            </ul>
          </div>

          {/* Pomoc */}
          <div>
            <h3 className="mb-4">Pomoc</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button className="hover:text-orange-500 transition-colors">
                  Śledzenie zamówień
                </button>
              </li>
              <li>
                <button className="hover:text-orange-500 transition-colors">
                  Zwroty i reklamacje
                </button>
              </li>
              <li>
                <button className="hover:text-orange-500 transition-colors">
                  Metody płatności
                </button>
              </li>
            </ul>
            {/* Delivery Quick Access Card */}
            <div className="mt-4">
              <DeliveryQuickAccess variant="card" onNavigateToCheckout={() => onNavigate("checkout")} />
            </div>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="mb-4">Kontakt</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-orange-500 flex-shrink-0" />
                <span>ul. Modowa 15<br />00-001 Warszawa</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-orange-500" />
                <a href="tel:+48123456789" className="hover:text-orange-500 transition-colors">
                  +48 123 456 789
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-orange-500" />
                <a href="mailto:kontakt@trendivo.pl" className="hover:text-orange-500 transition-colors">
                  kontakt@trendivo.pl
                </a>
              </li>
            </ul>

            {/* Social media */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-full hover:bg-orange-500 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-full hover:bg-orange-500 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 Trendivo.pl. Wszelkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  );
}