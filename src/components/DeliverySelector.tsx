import { useState } from "react";
import { Package, Truck, MapPin, Info } from "lucide-react";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";

interface DeliveryOption {
  id: string;
  name: string;
  provider: "inpost" | "dhl";
  description: string;
  price: number;
  estimatedTime: string;
  logo: string;
}

const deliveryOptions: DeliveryOption[] = [
  {
    id: "inpost",
    name: "Paczkomaty InPost",
    provider: "inpost",
    description: "Dostawa do paczkomatu w 24h",
    price: 13.99,
    estimatedTime: "24h",
    logo: "inpost"
  },
  {
    id: "dhl",
    name: "Kurier DHL",
    provider: "dhl",
    description: "Dostawa kurierem na adres",
    price: 19.99,
    estimatedTime: "1-2 dni",
    logo: "dhl"
  }
];

interface DeliverySelectorProps {
  selectedDelivery?: string;
  onDeliveryChange: (deliveryId: string) => void;
}

export default function DeliverySelector({ selectedDelivery, onDeliveryChange }: DeliverySelectorProps) {
  const [showInPostMap, setShowInPostMap] = useState(false);
  const [showDHLTracking, setShowDHLTracking] = useState(false);
  const [selectedParcelLocker, setSelectedParcelLocker] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");

  const handleInPostSelect = () => {
    setShowInPostMap(true);
  };

  const handleParcelLockerSelect = (lockerCode: string) => {
    setSelectedParcelLocker(lockerCode);
    setShowInPostMap(false);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-gray-900 mb-2">Wybierz preferowaną metodę dostawy</h3>
        <p className="text-sm text-gray-600">
          Wybierz opcję dostawy, która najlepiej Ci odpowiada
        </p>
      </div>

      {/* Delivery Options */}
      <RadioGroup value={selectedDelivery} onValueChange={onDeliveryChange} className="gap-3">
        {deliveryOptions.map((option) => (
          <div key={option.id}>
            <label
              htmlFor={option.id}
              className={`
                relative flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all
                ${selectedDelivery === option.id 
                  ? 'border-orange-500 bg-orange-50 shadow-sm' 
                  : 'border-gray-200 bg-white hover:border-orange-300 hover:shadow-sm'
                }
              `}
            >
              {/* Radio Button */}
              <div className="flex items-start gap-4 flex-1">
                <RadioGroupItem value={option.id} id={option.id} className="mt-1" />
                
                {/* Logo */}
                <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center bg-white rounded-lg border border-gray-200">
                  {option.provider === "inpost" ? (
                    <div className="text-center">
                      <Package className="w-8 h-8 text-yellow-500 mx-auto mb-1" />
                      <span className="text-xs font-semibold text-gray-700">InPost</span>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Truck className="w-8 h-8 text-red-600 mx-auto mb-1" />
                      <span className="text-xs font-semibold text-gray-700">DHL</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-gray-900">{option.name}</h4>
                    <span className="text-orange-600 font-semibold whitespace-nowrap">
                      {option.price.toFixed(2)} zł
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{option.description}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Info className="w-3 h-3" />
                    <span>Czas dostawy: {option.estimatedTime}</span>
                  </div>

                  {/* Action Buttons - Show when selected */}
                  {selectedDelivery === option.id && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      {option.provider === "inpost" ? (
                        <div className="space-y-2">
                          {selectedParcelLocker ? (
                            <div className="flex items-center gap-2 text-sm">
                              <MapPin className="w-4 h-4 text-orange-600" />
                              <span className="text-gray-700">
                                Wybrany paczkomat: <span className="font-semibold">{selectedParcelLocker}</span>
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={handleInPostSelect}
                                className="ml-auto text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                              >
                                Zmień
                              </Button>
                            </div>
                          ) : (
                            <Dialog open={showInPostMap} onOpenChange={setShowInPostMap}>
                              <DialogTrigger asChild>
                                <Button
                                  type="button"
                                  variant="outline"
                                  className="w-full border-orange-300 text-orange-600 hover:bg-orange-50 hover:text-orange-700"
                                >
                                  <MapPin className="w-4 h-4 mr-2" />
                                  Wybierz paczkomat
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>Wybierz paczkomat InPost</DialogTitle>
                                  <DialogDescription>
                                    Poniżej znajduje się lista dostępnych paczkomatów w Twojej okolicy
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-2 max-h-96 overflow-y-auto">
                                  {/* Mock parcel locker list */}
                                  {[
                                    { code: "KRA01M", address: "ul. Floriańska 12, 31-019 Kraków", distance: "0.5 km" },
                                    { code: "KRA02A", address: "ul. Karmelicka 45, 31-128 Kraków", distance: "1.2 km" },
                                    { code: "KRA03N", address: "ul. Dietla 67, 31-054 Kraków", distance: "1.8 km" },
                                    { code: "KRA04P", address: "ul. Starowiślna 23, 31-038 Kraków", distance: "2.1 km" },
                                    { code: "KRA05K", address: "ul. Józefa 14, 31-056 Kraków", distance: "2.5 km" },
                                  ].map((locker) => (
                                    <button
                                      key={locker.code}
                                      onClick={() => handleParcelLockerSelect(locker.code)}
                                      className="w-full p-3 text-left border rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors"
                                    >
                                      <div className="flex items-start justify-between">
                                        <div>
                                          <div className="font-semibold text-gray-900">{locker.code}</div>
                                          <div className="text-sm text-gray-600">{locker.address}</div>
                                        </div>
                                        <div className="text-sm text-orange-600 font-semibold whitespace-nowrap ml-4">
                                          {locker.distance}
                                        </div>
                                      </div>
                                    </button>
                                  ))}
                                </div>
                              </DialogContent>
                            </Dialog>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Dialog open={showDHLTracking} onOpenChange={setShowDHLTracking}>
                            <DialogTrigger asChild>
                              <Button
                                type="button"
                                variant="outline"
                                className="w-full border-orange-300 text-orange-600 hover:bg-orange-50 hover:text-orange-700"
                              >
                                <Info className="w-4 h-4 mr-2" />
                                Sprawdź dostępność
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Dostawa kurierem DHL</DialogTitle>
                                <DialogDescription>
                                  Kurier DHL dostarczy paczkę pod wskazany adres w ciągu 1-2 dni roboczych
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                                  <h4 className="font-semibold text-gray-900 mb-2">Informacje o dostawie</h4>
                                  <ul className="space-y-1 text-sm text-gray-600">
                                    <li>• Dostawa w dni robocze (pon-pt) w godz. 8:00-18:00</li>
                                    <li>• Możliwość wyboru preferowanego okna czasowego</li>
                                    <li>• SMS z powiadomieniem o dostawie</li>
                                    <li>• Śledzenie przesyłki online</li>
                                  </ul>
                                </div>
                                <div>
                                  <Label htmlFor="tracking">Numer śledzenia (opcjonalnie)</Label>
                                  <Input
                                    id="tracking"
                                    placeholder="Wprowadź numer śledzenia"
                                    value={trackingNumber}
                                    onChange={(e) => setTrackingNumber(e.target.value)}
                                    className="mt-1"
                                  />
                                  <p className="text-xs text-gray-500 mt-1">
                                    Numer śledzenia otrzymasz po wysłaniu zamówienia
                                  </p>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Selected indicator */}
              {selectedDelivery === option.id && (
                <div className="absolute top-3 right-3">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                </div>
              )}
            </label>
          </div>
        ))}
      </RadioGroup>

      {/* Info box */}
      <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded-lg">
        <p className="text-sm text-gray-600">
          💡 <span className="font-semibold">Wskazówka:</span> Paczkomaty InPost to najszybsza i najbardziej elastyczna forma dostawy. 
          Możesz odebrać paczkę o dowolnej porze, 7 dni w tygodniu.
        </p>
      </div>
    </div>
  );
}
