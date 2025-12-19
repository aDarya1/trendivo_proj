import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl mb-8">Kontakt</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact info */}
        <div>
          <h2 className="text-2xl mb-6">Skontaktuj się z nami</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-orange-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="mb-2">Adres</h3>
                <p className="text-gray-600">
                  ul. Modowa 15<br />
                  00-001 Warszawa<br />
                  Polska
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="h-6 w-6 text-orange-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="mb-2">Telefon</h3>
                <p className="text-gray-600">
                  Infolinia: <a href="tel:+48123456789" className="text-orange-500 hover:underline">+48 123 456 789</a><br />
                  Poniedziałek - Piątek: 8:00 - 20:00<br />
                  Sobota - Niedziela: 9:00 - 17:00
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="h-6 w-6 text-orange-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="mb-2">Email</h3>
                <p className="text-gray-600">
                  Ogólne zapytania: <a href="mailto:kontakt@trendivo.pl" className="text-orange-500 hover:underline">kontakt@trendivo.pl</a><br />
                  Zamówienia: <a href="mailto:zamowienia@trendivo.pl" className="text-orange-500 hover:underline">zamowienia@trendivo.pl</a><br />
                  Reklamacje: <a href="mailto:reklamacje@trendivo.pl" className="text-orange-500 hover:underline">reklamacje@trendivo.pl</a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="h-6 w-6 text-orange-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="mb-2">Godziny otwarcia</h3>
                <p className="text-gray-600">
                  Poniedziałek - Piątek: 8:00 - 20:00<br />
                  Sobota: 9:00 - 17:00<br />
                  Niedziela: 10:00 - 16:00
                </p>
              </div>
            </div>
          </div>

          {/* Delivery info */}
          <div className="mt-8 p-6 bg-orange-50 rounded-lg">
            <h3 className="mb-4">Opcje dostawy</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded">
                  <span className="text-sm">📦</span>
                </div>
                <div>
                  <p>InPost Paczkomaty</p>
                  <p className="text-sm text-gray-600">Dostawa od 9.99 zł</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded">
                  <span className="text-sm">🚚</span>
                </div>
                <div>
                  <p>DHL Kurier</p>
                  <p className="text-sm text-gray-600">Dostawa od 14.99 zł</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                * Darmowa dostawa przy zakupach powyżej 200 zł
              </p>
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div>
          <h2 className="text-2xl mb-6">Wyślij wiadomość</h2>
          <form className="space-y-4">
            <div>
              <label className="block mb-2">Imię i nazwisko</label>
              <Input placeholder="Jan Kowalski" />
            </div>
            <div>
              <label className="block mb-2">Email</label>
              <Input type="email" placeholder="jan@example.com" />
            </div>
            <div>
              <label className="block mb-2">Numer telefonu</label>
              <Input type="tel" placeholder="+48 123 456 789" />
            </div>
            <div>
              <label className="block mb-2">Temat</label>
              <Input placeholder="W czym możemy pomóc?" />
            </div>
            <div>
              <label className="block mb-2">Wiadomość</label>
              <Textarea 
                placeholder="Twoja wiadomość..." 
                rows={6}
              />
            </div>
            <Button className="w-full bg-orange-500 hover:bg-orange-600">
              Wyślij wiadomość
            </Button>
          </form>

          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="mb-3">FAQ - Najczęściej zadawane pytania</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Jak śledzić moje zamówienie?</li>
              <li>• Jakie są koszty dostawy?</li>
              <li>• Jak zwrócić produkt?</li>
              <li>• Jakie formy płatności akceptujecie?</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
