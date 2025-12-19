import { useState } from "react";
import { useCart } from "../../lib/cart-context";
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight, ShoppingCart, Truck, Edit } from "lucide-react";
import { Button } from "../ui/button";
import DeliveryQuickAccess from "../DeliveryQuickAccess";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import DeliverySelector from "../DeliverySelector";

interface CartPageProps {
  onNavigate: (page: string) => void;
}

export default function CartPage({ onNavigate }: CartPageProps) {
  const { 
    items, 
    removeItem, 
    updateQuantity, 
    getTotalPrice, 
    selectedDelivery,
    setSelectedDelivery,
    deliveryPrice 
  } = useCart();

  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [localDelivery, setLocalDelivery] = useState(selectedDelivery);

  const subtotal = getTotalPrice();
  const discount = 0; // Możesz dodać logikę rabatów
  const total = subtotal + deliveryPrice - discount;

  const handleConfirmDelivery = () => {
    setSelectedDelivery(localDelivery);
    setShowDeliveryModal(false);
  };

  const deliveryOptions = {
    inpost: {
      name: "Paczkomat InPost",
      time: "24h",
      price: 12.99,
      logo: "📦"
    },
    dhl: {
      name: "Kurier DHL",
      time: "24-48h",
      price: 13.99,
      logo: "🚚"
    }
  };

  const currentDelivery = deliveryOptions[selectedDelivery as keyof typeof deliveryOptions];

  // Empty cart state
  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center py-16">
          <div className="bg-gray-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-16 h-16 text-gray-400" />
          </div>
          <h2 className="text-3xl mb-4">Twój koszyk jest pusty</h2>
          <p className="text-gray-600 mb-8">
            Dodaj produkty do koszyka, aby kontynuować zakupy
          </p>
          <Button 
            onClick={() => onNavigate("home")}
            className="bg-orange-500 hover:bg-orange-600 px-8 py-6 text-lg"
          >
            <ShoppingBag className="w-5 h-5 mr-2" />
            Wróć do sklepu
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl mb-2">Koszyk</h1>
        <p className="text-gray-600">
          {items.length} {items.length === 1 ? "produkt" : items.length < 5 ? "produkty" : "produktów"} w koszyku
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={`${item.id}-${item.size}`}
              className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-4">
                {/* Product Image */}
                <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h3 className="mb-1 line-clamp-2">{item.name}</h3>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                        {item.sku && <span>SKU: {item.sku}</span>}
                        <span>Rozmiar: <strong>{item.size}</strong></span>
                        {item.color && <span>Kolor: {item.color}</span>}
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id, item.size)}
                      className="text-gray-400 hover:text-red-500 transition-colors ml-2"
                      title="Usuń z koszyka"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                        className="w-8 h-8 border rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => {
                          const value = parseInt(e.target.value) || 1;
                          updateQuantity(item.id, item.size, value);
                        }}
                        className="w-16 h-8 border rounded-lg text-center"
                      />
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        className="w-8 h-8 border rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <div className="text-sm text-gray-600 mb-1">
                        {item.price.toFixed(2)} zł × {item.quantity}
                      </div>
                      <div className="text-orange-500">
                        {(item.price * item.quantity).toFixed(2)} zł
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white border-2 rounded-lg p-6 sticky top-4 shadow-lg">
            <h2 className="text-2xl mb-6 pb-4 border-b-2">Podsumowanie</h2>

            {/* Delivery Selection */}
            <div className="mb-6 p-5 bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-300 rounded-lg shadow-md">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Truck className="w-6 h-6 text-orange-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Dostawa</h3>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4 mb-3 border-2 border-orange-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-3xl">{currentDelivery.logo}</span>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">{currentDelivery.name}</div>
                      <div className="text-sm text-gray-600 flex items-center gap-2">
                        <span>{currentDelivery.time}</span>
                        <span>•</span>
                        <span className="font-medium text-orange-600">{currentDelivery.price.toFixed(2)} zł</span>
                      </div>
                    </div>
                  </div>
                  <Dialog open={showDeliveryModal} onOpenChange={setShowDeliveryModal}>
                    <DialogTrigger asChild>
                      <button 
                        className="text-orange-600 hover:text-orange-700 transition-colors p-2 hover:bg-orange-50 rounded-lg"
                        title="Zmień sposób dostawy"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl">
                      <DialogHeader>
                        <DialogTitle>Wybierz sposób dostawy</DialogTitle>
                        <DialogDescription>
                          Wybierz najwygodniejszą dla Ciebie opcję
                        </DialogDescription>
                      </DialogHeader>
                      <DeliverySelector
                        selectedDelivery={localDelivery}
                        onDeliveryChange={setLocalDelivery}
                      />
                      <div className="flex justify-end gap-3 mt-4">
                        <Button variant="outline" onClick={() => setShowDeliveryModal(false)}>
                          Anuluj
                        </Button>
                        <Button
                          onClick={handleConfirmDelivery}
                          className="bg-orange-500 hover:bg-orange-600 text-white"
                        >
                          Zatwierdź wybór
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <button
                onClick={() => setShowDeliveryModal(true)}
                className="w-full text-sm text-orange-600 hover:text-orange-700 font-medium transition-colors underline hover:no-underline"
              >
                Zmień sposób dostawy
              </button>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-4 mb-6 pb-6 border-b-2">
              <div className="flex justify-between text-lg text-gray-700">
                <span>Wartość produktów:</span>
                <span className="font-semibold">{subtotal.toFixed(2)} zł</span>
              </div>
              <div className="flex justify-between text-lg text-gray-700">
                <span>Koszt dostawy:</span>
                <span className="font-semibold text-orange-600">{deliveryPrice.toFixed(2)} zł</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-lg text-green-600">
                  <span>Rabat:</span>
                  <span className="font-semibold">-{discount.toFixed(2)} zł</span>
                </div>
              )}
            </div>

            {/* Total - Main Visual Accent */}
            <div className="flex justify-between items-center mb-8 p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
              <span className="text-2xl font-bold">Łączna kwota:</span>
              <span className="text-3xl font-bold text-orange-500">{total.toFixed(2)} zł</span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={() => onNavigate("checkout")}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 text-lg"
              >
                Przejdź do kasy
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                onClick={() => onNavigate("home")}
                variant="outline"
                className="w-full"
              >
                Kontynuuj zakupy
              </Button>
            </div>

            {/* Trust Elements */}
            <div className="mt-6 pt-6 border-t space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xs">✓</span>
                </div>
                <span>Bezpieczne płatności SSL</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xs">✓</span>
                </div>
                <span>Darmowy zwrot do 30 dni</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xs">✓</span>
                </div>
                <span>Gwarancja najniższej ceny</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="mt-12 p-6 bg-gray-50 rounded-lg">
        <h3 className="mb-4">Informacje o dostawie</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <p className="mb-2">📦 <strong>Paczkomaty InPost</strong></p>
            <p>Odbiór w ciągu 24h od nadania. Ponad 20 000 punktów w całej Polsce.</p>
          </div>
          <div>
            <p className="mb-2">🚚 <strong>Kurier DHL</strong></p>
            <p>Dostawa pod wskazany adres w ciągu 24-48h. Możliwość wyboru godzin dostawy.</p>
          </div>
        </div>
      </div>
    </div>
  );
}