export default function RegulationsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl mb-8">Regulamin sklepu Trendivo.pl</h1>

      <div className="prose max-w-none space-y-8">
        <section>
          <h2 className="text-2xl mb-4">§1 Postanowienia ogólne</h2>
          <p className="text-gray-600 mb-3">
            1. Niniejszy Regulamin określa zasady korzystania ze sklepu internetowego Trendivo.pl.
          </p>
          <p className="text-gray-600 mb-3">
            2. Sklep internetowy Trendivo.pl, działający pod adresem www.trendivo.pl, prowadzony 
            jest przez Trendivo Sp. z o.o. z siedzibą w Warszawie.
          </p>
          <p className="text-gray-600">
            3. Niniejszy Regulamin jest regulaminem, o którym mowa w art. 8 ustawy z dnia 18 lipca 
            2002 r. o świadczeniu usług drogą elektroniczną.
          </p>
        </section>

        <section>
          <h2 className="text-2xl mb-4">§2 Definicje</h2>
          <p className="text-gray-600 mb-3">
            <strong>Sklep internetowy</strong> - serwis internetowy dostępny pod adresem www.trendivo.pl, 
            za pośrednictwem którego Klient może składać Zamówienia.
          </p>
          <p className="text-gray-600 mb-3">
            <strong>Klient</strong> - osoba fizyczna, osoba prawna lub jednostka organizacyjna 
            nieposiadająca osobowości prawnej, która dokonuje zakupu w Sklepie internetowym.
          </p>
          <p className="text-gray-600">
            <strong>Produkt</strong> - rzecz ruchoma będąca przedmiotem Umowy sprzedaży.
          </p>
        </section>

        <section>
          <h2 className="text-2xl mb-4">§3 Składanie zamówień</h2>
          <p className="text-gray-600 mb-3">
            1. Zamówienia można składać 24 godziny na dobę przez cały rok.
          </p>
          <p className="text-gray-600 mb-3">
            2. Warunkiem złożenia Zamówienia w Sklepie internetowym jest akceptacja niniejszego Regulaminu.
          </p>
          <p className="text-gray-600 mb-3">
            3. W celu złożenia Zamówienia należy:
          </p>
          <ul className="list-disc list-inside text-gray-600 ml-4 space-y-1">
            <li>Wybrać Produkt będący przedmiotem Zamówienia, a następnie kliknąć przycisk "Kup teraz"</li>
            <li>Wybrać rozmiar produktu</li>
            <li>Zalogować się lub skorzystać z możliwości złożenia Zamówienia bez rejestracji</li>
            <li>Wybrać metodę dostawy i płatności</li>
            <li>Kliknąć przycisk "Zamawiam z obowiązkiem zapłaty"</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl mb-4">§4 Dostawa</h2>
          <p className="text-gray-600 mb-3">
            1. Dostawa Produktów odbywa się na terenie Polski.
          </p>
          <p className="text-gray-600 mb-3">
            2. Dostawa Produktów jest płatna, chyba że Umowa sprzedaży stanowi inaczej.
          </p>
          <p className="text-gray-600 mb-3">
            3. Dostępne formy dostawy:
          </p>
          <ul className="list-disc list-inside text-gray-600 ml-4 space-y-1">
            <li>InPost Paczkomaty - 9.99 zł (darmowa przy zamówieniach powyżej 200 zł)</li>
            <li>DHL Kurier - 14.99 zł (darmowa przy zamówieniach powyżej 200 zł)</li>
          </ul>
          <p className="text-gray-600 mt-3">
            4. Termin dostawy wynosi od 1 do 3 dni roboczych od dnia złożenia zamówienia.
          </p>
        </section>

        <section>
          <h2 className="text-2xl mb-4">§5 Płatności</h2>
          <p className="text-gray-600 mb-3">
            1. Sklep internetowy akceptuje następujące formy płatności:
          </p>
          <ul className="list-disc list-inside text-gray-600 ml-4 space-y-1">
            <li>Płatność online (przelewy24, PayU)</li>
            <li>Płatność kartą kredytową/debetową</li>
            <li>Płatność przy odbiorze (pobranie)</li>
            <li>Przelew tradycyjny</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl mb-4">§6 Prawo odstąpienia od umowy</h2>
          <p className="text-gray-600 mb-3">
            1. Klient będący konsumentem ma prawo odstąpić od umowy zawartej na odległość bez 
            podawania przyczyny i bez ponoszenia kosztów, z wyjątkiem kosztów określonych w 
            niniejszym Regulaminie, w terminie 14 dni od dnia otrzymania Produktu.
          </p>
          <p className="text-gray-600 mb-3">
            2. Aby skorzystać z prawa odstąpienia od umowy, Klient musi poinformować Sprzedawcę 
            o swojej decyzji w drodze jednoznacznego oświadczenia.
          </p>
          <p className="text-gray-600">
            3. Produkt należy zwrócić niezwłocznie, nie później niż 14 dni od dnia, w którym 
            Klient poinformował Sprzedawcę o odstąpieniu od umowy.
          </p>
        </section>

        <section>
          <h2 className="text-2xl mb-4">§7 Reklamacje</h2>
          <p className="text-gray-600 mb-3">
            1. Sprzedawca ma obowiązek dostarczyć Klientowi Produkt bez wad.
          </p>
          <p className="text-gray-600 mb-3">
            2. Reklamacje można składać:
          </p>
          <ul className="list-disc list-inside text-gray-600 ml-4 space-y-1">
            <li>Pisemnie na adres: ul. Modowa 15, 00-001 Warszawa</li>
            <li>Drogą elektroniczną na adres: reklamacje@trendivo.pl</li>
          </ul>
          <p className="text-gray-600 mt-3">
            3. Sprzedawca ustosunkuje się do reklamacji w terminie 14 dni od dnia jej otrzymania.
          </p>
        </section>

        <section>
          <h2 className="text-2xl mb-4">§8 Dane osobowe</h2>
          <p className="text-gray-600 mb-3">
            1. Administratorem danych osobowych Klientów jest Trendivo Sp. z o.o.
          </p>
          <p className="text-gray-600 mb-3">
            2. Dane osobowe Klientów przetwarzane są zgodnie z ustawą o ochronie danych osobowych 
            oraz RODO.
          </p>
          <p className="text-gray-600">
            3. Szczegółowe informacje dotyczące przetwarzania danych osobowych znajdują się w 
            Polityce Prywatności.
          </p>
        </section>

        <section>
          <h2 className="text-2xl mb-4">§9 Postanowienia końcowe</h2>
          <p className="text-gray-600 mb-3">
            1. Umowy zawierane poprzez Sklep internetowy zawierane są w języku polskim.
          </p>
          <p className="text-gray-600 mb-3">
            2. Sprzedawca zastrzega sobie prawo do wprowadzania zmian w Regulaminie.
          </p>
          <p className="text-gray-600">
            3. W sprawach nieuregulowanych w niniejszym Regulaminie mają zastosowanie przepisy 
            prawa polskiego.
          </p>
        </section>

        <div className="mt-12 p-6 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Data ostatniej aktualizacji:</strong> 24 października 2025 r.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            W razie pytań dotyczących Regulaminu prosimy o kontakt: kontakt@trendivo.pl
          </p>
        </div>
      </div>
    </div>
  );
}
