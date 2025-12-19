import { Truck, ArrowRight, Package } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import DeliverySelector from "./DeliverySelector";
import { useState } from "react";

interface DeliveryQuickAccessProps {
  variant?: "link" | "badge" | "card" | "button";
  onNavigateToCheckout?: () => void;
}

export default function DeliveryQuickAccess({ 
  variant = "link",
  onNavigateToCheckout 
}: DeliveryQuickAccessProps) {
  const [showModal, setShowModal] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState("inpost");

  const handleSelectDelivery = () => {
    setShowModal(false);
    if (onNavigateToCheckout) {
      onNavigateToCheckout();
    }
  };

  // Link variant - small text link
  if (variant === "link") {
    return (
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogTrigger asChild>
          <button className="text-sm text-orange-500 hover:text-orange-600 underline decoration-dotted transition-colors inline-flex items-center gap-1">
            <Truck className="w-3 h-3" />
            (wybierz metodę)
          </button>
        </DialogTrigger>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Wybierz metodę dostawy</DialogTitle>
            <DialogDescription>
              Wybierz najwygodniejszą dla Ciebie opcję dostawy
            </DialogDescription>
          </DialogHeader>
          <DeliverySelector
            selectedDelivery={selectedDelivery}
            onDeliveryChange={setSelectedDelivery}
          />
          <div className="flex justify-end gap-3 mt-4">
            <Button variant="outline" onClick={() => setShowModal(false)}>
              Anuluj
            </Button>
            <Button
              onClick={handleSelectDelivery}
              className="bg-orange-500 hover:bg-orange-600 text-white"
            >
              Kontynuuj do zamówienia
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  // Badge variant - small interactive badge
  if (variant === "badge") {
    return (
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogTrigger asChild>
          <button className="inline-flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-semibold hover:bg-orange-200 transition-colors">
            <Package className="w-3 h-3" />
            Wybierz dostawę
          </button>
        </DialogTrigger>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Wybierz metodę dostawy</DialogTitle>
            <DialogDescription>
              Wybierz najwygodniejszą dla Ciebie opcję dostawy
            </DialogDescription>
          </DialogHeader>
          <DeliverySelector
            selectedDelivery={selectedDelivery}
            onDeliveryChange={setSelectedDelivery}
          />
          <div className="flex justify-end gap-3 mt-4">
            <Button variant="outline" onClick={() => setShowModal(false)}>
              Anuluj
            </Button>
            <Button
              onClick={handleSelectDelivery}
              className="bg-orange-500 hover:bg-orange-600 text-white"
            >
              Kontynuuj do zamówienia
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  // Card variant - larger clickable card for footer
  if (variant === "card") {
    return (
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogTrigger asChild>
          <button className="group w-full p-4 bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg text-white transition-all transform hover:scale-105 hover:shadow-lg">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-lg group-hover:bg-white/30 transition-colors">
                <Truck className="w-6 h-6" />
              </div>
              <div className="flex-1 text-left">
                <h4 className="font-semibold mb-1">Sprawdź opcje dostawy</h4>
                <p className="text-xs text-orange-100">
                  InPost • DHL • Dostawa w 24h
                </p>
              </div>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </DialogTrigger>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Wybierz metodę dostawy</DialogTitle>
            <DialogDescription>
              Wybierz najwygodniejszą dla Ciebie opcję dostawy
            </DialogDescription>
          </DialogHeader>
          <DeliverySelector
            selectedDelivery={selectedDelivery}
            onDeliveryChange={setSelectedDelivery}
          />
          <div className="flex justify-end gap-3 mt-4">
            <Button variant="outline" onClick={() => setShowModal(false)}>
              Anuluj
            </Button>
            <Button
              onClick={handleSelectDelivery}
              className="bg-orange-500 hover:bg-orange-600 text-white"
            >
              Kontynuuj do zamówienia
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  // Button variant - standard button
  return (
    <Dialog open={showModal} onOpenChange={setShowModal}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="border-orange-300 text-orange-600 hover:bg-orange-50 hover:text-orange-700"
        >
          <Truck className="w-4 h-4 mr-2" />
          Wybierz metodę dostawy
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Wybierz metodę dostawy</DialogTitle>
          <DialogDescription>
            Wybierz najwygodniejszą dla Ciebie opcję dostawy
          </DialogDescription>
        </DialogHeader>
        <DeliverySelector
          selectedDelivery={selectedDelivery}
          onDeliveryChange={setSelectedDelivery}
        />
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="outline" onClick={() => setShowModal(false)}>
            Anuluj
          </Button>
          <Button
            onClick={handleSelectDelivery}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          >
            Kontynuuj do zamówienia
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
