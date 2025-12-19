import { useState } from "react";
import { ShoppingCart, User, MapPin, CreditCard, CheckCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import DeliverySelector from "../DeliverySelector";
import { toast } from "sonner@2.0.3";

interface CartItem {
  id: number;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
}

// Mock cart data
const mockCartItems: CartItem[] = [
  {
    id: 1,
    name: "Elegancka koszula damska",
    price: 149.99,
    size: "M",
    quantity: 1,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400"
  },
  {
    id: 2,
    name: "Spodnie męskie slim fit",
    price: 199.99,
    size: "L",
    quantity: 2,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400"
  }
];

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [selectedDelivery, setSelectedDelivery] = useState("inpost");
  const [selectedPayment, setSelectedPayment] = useState("online");
  const [formData, setFormData] = useState({
    // User data
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    // Address
    street: "",
    houseNumber: "",
    apartmentNumber: "",
    city: "",
    postalCode: "",
    // Payment
    cardNumber: "",
    cardExpiry: "",
    cardCVV: "",
  });

  const cartItems = mockCartItems;
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryPrice = selectedDelivery === "inpost" ? 13.99 : 19.99;
  const total = subtotal + deliveryPrice;

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
        toast.error("Uzupełnij wszystkie dane osobowe");
        return;
      }
    } else if (step === 2) {
      if (!formData.street || !formData.houseNumber || !formData.city || !formData.postalCode) {
        toast.error("Uzupełnij adres dostawy");
        return;
      }
    } else if (step === 3) {
      if (!selectedDelivery) {
        toast.error("Wybierz metodę dostawy");
        return;
      }
    }
    setStep(step + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmitOrder = () => {
    toast.success("Zamówienie zostało złożone!", {
      description: "Potwierdzenie zostało wysłane na Twój email"
    });
    setTimeout(() => {
      setStep(5);
    }, 1500);
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center gap-2 mb-8">
      {[1, 2, 3, 4].map((num) => (
        <div key={num} className="flex items-center">
          <div
            className={`
              w-10 h-10 rounded-full flex items-center justify-center transition-all
              ${step >= num ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'}
              ${step === num ? 'ring-4 ring-orange-200' : ''}
            `}
          >
            {num}
          </div>
          {num < 4 && (
            <div className={`w-12 h-1 ${step > num ? 'bg-orange-500' : 'bg-gray-200'}`} />
          )}
        </div>
      ))}
    </div>
  );

  if (step === 5) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-gray-900 mb-2">Dziękujemy za zamówienie!</h1>
            <p className="text-gray-600 mb-6">
              Twoje zamówienie zostało przyjęte i jest w trakcie realizacji. <br />
              Potwierdzenie zostało wysłane na adres email: <strong>{formData.email}</strong>
            </p>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
              <h3 className="text-gray-900 mb-2">Szczegóły zamówienia</h3>
              <div className="space-y-1 text-sm">
                <p className="text-gray-600">Numer zamówienia: <strong className="text-gray-900">TRD-{Math.floor(Math.random() * 100000)}</strong></p>
                <p className="text-gray-600">Wartość: <strong className="text-gray-900">{total.toFixed(2)} zł</strong></p>
                <p className="text-gray-600">Dostawa: <strong className="text-gray-900">{selectedDelivery === "inpost" ? "Paczkomaty InPost" : "Kurier DHL"}</strong></p>
              </div>
            </div>
            <Button
              onClick={() => window.location.reload()}
              className="bg-orange-500 hover:bg-orange-600 text-white"
            >
              Powrót do strony głównej
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-gray-900 mb-2 text-center">Finalizacja zamówienia</h1>
        <p className="text-gray-600 text-center mb-8">
          Uzupełnij dane i wybierz metodę dostawy
        </p>

        {renderStepIndicator()}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              {/* Step 1: Personal Data */}
              {step === 1 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h2 className="text-gray-900">Dane osobowe</h2>
                      <p className="text-sm text-gray-600">Podaj swoje dane kontaktowe</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Imię *</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange("firstName", e.target.value)}
                        placeholder="Jan"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Nazwisko *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange("lastName", e.target.value)}
                        placeholder="Kowalski"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="jan.kowalski@example.com"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Telefon *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="+48 123 456 789"
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Address */}
              {step === 2 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h2 className="text-gray-900">Adres dostawy</h2>
                      <p className="text-sm text-gray-600">Podaj adres, na który mamy wysłać zamówienie</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="md:col-span-2">
                        <Label htmlFor="street">Ulica *</Label>
                        <Input
                          id="street"
                          value={formData.street}
                          onChange={(e) => handleInputChange("street", e.target.value)}
                          placeholder="Floriańska"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="houseNumber">Nr domu *</Label>
                        <Input
                          id="houseNumber"
                          value={formData.houseNumber}
                          onChange={(e) => handleInputChange("houseNumber", e.target.value)}
                          placeholder="12"
                          className="mt-1"
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="apartmentNumber">Nr mieszkania</Label>
                        <Input
                          id="apartmentNumber"
                          value={formData.apartmentNumber}
                          onChange={(e) => handleInputChange("apartmentNumber", e.target.value)}
                          placeholder="5"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="postalCode">Kod pocztowy *</Label>
                        <Input
                          id="postalCode"
                          value={formData.postalCode}
                          onChange={(e) => handleInputChange("postalCode", e.target.value)}
                          placeholder="31-019"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="city">Miasto *</Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) => handleInputChange("city", e.target.value)}
                          placeholder="Kraków"
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Delivery Method */}
              {step === 3 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <ShoppingCart className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h2 className="text-gray-900">Metoda dostawy</h2>
                      <p className="text-sm text-gray-600">Wybierz sposób dostawy zamówienia</p>
                    </div>
                  </div>

                  <DeliverySelector
                    selectedDelivery={selectedDelivery}
                    onDeliveryChange={setSelectedDelivery}
                  />
                </div>
              )}

              {/* Step 4: Payment */}
              {step === 4 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h2 className="text-gray-900">Płatność</h2>
                      <p className="text-sm text-gray-600">Wybierz metodę płatności</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {/* Online Payment */}
                    <button
                      onClick={() => setSelectedPayment("online")}
                      className={`w-full text-left p-4 border-2 rounded-lg transition-all ${
                        selectedPayment === "online"
                          ? "border-orange-500 bg-orange-50"
                          : "border-gray-200 hover:border-orange-300"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              selectedPayment === "online"
                                ? "border-orange-500"
                                : "border-gray-300"
                            }`}
                          >
                            {selectedPayment === "online" && (
                              <div className="w-3 h-3 rounded-full bg-orange-500" />
                            )}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-gray-900 mb-2">Płatność online - Przelewy24</h3>
                          <p className="text-sm text-gray-600 mb-3">
                            Bezpieczna płatność online za pomocą Przelewy24. Akceptujemy karty
                            płatnicze, BLIK oraz przelewy bankowe.
                          </p>
                          <div className="flex items-center gap-2 flex-wrap">
                            <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-semibold">
                              VISA
                            </div>
                            <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-semibold">
                              Mastercard
                            </div>
                            <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-semibold">
                              BLIK
                            </div>
                            <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-semibold">
                              PayPal
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>

                    {/* Cash on Delivery */}
                    <button
                      onClick={() => {
                        if (selectedDelivery === "dhl") {
                          setSelectedPayment("cash");
                        }
                      }}
                      disabled={selectedDelivery !== "dhl"}
                      className={`w-full text-left p-4 border-2 rounded-lg transition-all ${
                        selectedDelivery !== "dhl"
                          ? "border-gray-200 bg-gray-50 cursor-not-allowed opacity-60"
                          : selectedPayment === "cash"
                          ? "border-orange-500 bg-orange-50"
                          : "border-gray-200 hover:border-orange-300"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              selectedPayment === "cash" && selectedDelivery === "dhl"
                                ? "border-orange-500"
                                : "border-gray-300"
                            }`}
                          >
                            {selectedPayment === "cash" && selectedDelivery === "dhl" && (
                              <div className="w-3 h-3 rounded-full bg-orange-500" />
                            )}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-gray-900">Płatność gotówką przy odbiorze</h3>
                            {selectedDelivery !== "dhl" && (
                              <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                                Niedostępne
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">
                            Zapłać gotówką lub kartą przy odbiorze przesyłki.{" "}
                            {selectedDelivery !== "dhl" && (
                              <strong className="text-orange-600">
                                Dostępne tylko dla dostawy kurierem DHL.
                              </strong>
                            )}
                          </p>
                          {selectedDelivery !== "dhl" && (
                            <p className="text-xs text-gray-500 mt-2">
                              💡 Wróć do poprzedniego kroku i wybierz dostawę DHL, aby aktywować
                              tę opcję płatności.
                            </p>
                          )}
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <Separator className="my-6" />
              <div className="flex items-center justify-between">
                {step > 1 && (
                  <Button
                    variant="outline"
                    onClick={() => setStep(step - 1)}
                    className="border-gray-300"
                  >
                    Wstecz
                  </Button>
                )}
                <div className={step === 1 ? 'ml-auto' : ''}>
                  {step < 4 ? (
                    <Button
                      onClick={handleNextStep}
                      className="bg-orange-500 hover:bg-orange-600 text-white"
                    >
                      Dalej
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmitOrder}
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      Zamawiam i płacę
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-4">
              <h3 className="text-gray-900 mb-4">Podsumowanie</h3>
              
              {/* Cart Items */}
              <div className="space-y-3 mb-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 truncate">{item.name}</p>
                      <p className="text-xs text-gray-500">Rozmiar: {item.size}</p>
                      <p className="text-xs text-gray-500">Ilość: {item.quantity}</p>
                      <p className="text-sm font-semibold text-orange-600 mt-1">
                        {(item.price * item.quantity).toFixed(2)} zł
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              {/* Price Summary */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Produkty</span>
                  <span className="text-gray-900">{subtotal.toFixed(2)} zł</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Dostawa</span>
                  <span className="text-gray-900">{deliveryPrice.toFixed(2)} zł</span>
                </div>
                {step >= 4 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Płatność</span>
                    <span className="text-gray-900 font-medium">
                      {selectedPayment === "cash"
                        ? "Gotówka przy odbiorze"
                        : "Przelewy24 (online)"}
                    </span>
                  </div>
                )}
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between">
                <span className="text-gray-900">Razem</span>
                <span className="text-orange-600">{total.toFixed(2)} zł</span>
              </div>

              {/* Security badges */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  <span>Bezpieczna płatność SSL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}