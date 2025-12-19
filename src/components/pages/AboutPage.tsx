import { Award, Target, Heart, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Hero with slogan */}
      <div className="text-center mb-12">
        <h1 className="text-4xl mb-4">O nas</h1>
        <p className="text-2xl md:text-3xl font-serif italic text-orange-600 mb-2">
          Żyj modą, oddychaj stylem
        </p>
        <div className="flex items-center justify-center gap-4 mt-4">
          <div className="h-px bg-orange-300 w-24"></div>
          <p className="text-sm text-gray-500 uppercase tracking-widest">Nasza filozofia</p>
          <div className="h-px bg-orange-300 w-24"></div>
        </div>
      </div>

      {/* Hero section */}
      <div className="mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl mb-4">Witaj w Trendivo.pl</h2>
            <p className="text-gray-600 mb-4">
              Jesteśmy nowoczesnym sklepem internetowym z odzieżą dla kobiet i mężczyzn, 
              który powstał z pasji do mody i stylu. Od 2020 roku dostarczamy naszym klientom 
              najnowsze trendy w przystępnych cenach.
            </p>
            <p className="text-gray-600 mb-4">
              Nasza misja to umożliwienie każdemu dostępu do wysokiej jakości odzieży, 
              która łączy w sobie elegancję, komfort i nowoczesny design. Wierzymy, że 
              moda powinna być dostępna dla wszystkich.
            </p>
            <p className="text-gray-600">
              W Trendivo.pl starannie selekcjonujemy produkty od zaufanych marek i producentów, 
              aby zapewnić najwyższą jakość obsługi i satysfakcję z zakupów.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1582719188393-bb71ca45dbb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMHN0b3JlfGVufDF8fHx8MTc2MTI1MTU1N3ww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Sklep Trendivo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="mb-12">
        <h2 className="text-3xl mb-8 text-center">Nasze wartości</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-orange-500" />
            </div>
            <h3 className="mb-2">Jakość</h3>
            <p className="text-sm text-gray-600">
              Oferujemy tylko produkty najwyższej jakości od sprawdzonych marek
            </p>
          </div>
          <div className="text-center p-6">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="h-8 w-8 text-orange-500" />
            </div>
            <h3 className="mb-2">Innowacja</h3>
            <p className="text-sm text-gray-600">
              Śledzimy najnowsze trendy i dostarczamy modowe nowości
            </p>
          </div>
          <div className="text-center p-6">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-orange-500" />
            </div>
            <h3 className="mb-2">Pasja</h3>
            <p className="text-sm text-gray-600">
              Moda to nasza pasja, którą dzielimy się z klientami
            </p>
          </div>
          <div className="text-center p-6">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-orange-500" />
            </div>
            <h3 className="mb-2">Klient</h3>
            <p className="text-sm text-gray-600">
              Satysfakcja klienta jest dla nas najważniejsza
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-12 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl mb-2">5+</div>
            <p>Lat na rynku</p>
          </div>
          <div>
            <div className="text-4xl mb-2">50k+</div>
            <p>Zadowolonych klientów</p>
          </div>
          <div>
            <div className="text-4xl mb-2">10k+</div>
            <p>Produktów</p>
          </div>
          <div>
            <div className="text-4xl mb-2">99%</div>
            <p>Pozytywnych opinii</p>
          </div>
        </div>
      </div>

      {/* Why us */}
      <div>
        <h2 className="text-3xl mb-8">Dlaczego Trendivo.pl?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded-lg p-6">
            <h3 className="mb-3">🚚 Szybka dostawa</h3>
            <p className="text-gray-600">
              Współpracujemy z InPost i DHL, aby zapewnić szybką i bezpieczną dostawę. 
              Większość zamówień realizujemy w ciągu 24-48 godzin.
            </p>
          </div>
          <div className="border rounded-lg p-6">
            <h3 className="mb-3">💳 Bezpieczne płatności</h3>
            <p className="text-gray-600">
              Akceptujemy wszystkie popularne metody płatności. Twoje dane są w pełni 
              zabezpieczone dzięki szyfrowanym połączeniom.
            </p>
          </div>
          <div className="border rounded-lg p-6">
            <h3 className="mb-3">↩️ Łatwe zwroty</h3>
            <p className="text-gray-600">
              Masz 30 dni na zwrot produktu bez podania przyczyny. Proces zwrotu jest 
              prosty i szybki.
            </p>
          </div>
          <div className="border rounded-lg p-6">
            <h3 className="mb-3">💬 Obsługa klienta</h3>
            <p className="text-gray-600">
              Nasz zespół jest dostępny 7 dni w tygodniu, aby pomóc Ci w każdej sprawie. 
              Skontaktuj się z nami telefonicznie, mailowo lub przez czat.
            </p>
          </div>
        </div>
      </div>

      {/* Closing slogan quote */}
      <div className="mt-16 mb-8 text-center">
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-12 border-2 border-orange-200 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-6 left-6 text-orange-200 text-6xl opacity-30">"</div>
          <div className="absolute bottom-6 right-6 text-orange-200 text-6xl opacity-30">"</div>
          
          <p className="text-3xl md:text-4xl font-serif italic text-gray-900 mb-4 relative z-10">
            Żyj modą, oddychaj stylem
          </p>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px bg-orange-400 w-12"></div>
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            <div className="h-px bg-orange-400 w-12"></div>
          </div>
          <p className="text-gray-600 text-sm relative z-10">
            To nie tylko nasze motto - to sposób, w jaki postrzegamy modę.
            <br />
            Dołącz do nas w tej stylowej podróży.
          </p>
        </div>
      </div>
    </div>
  );
}