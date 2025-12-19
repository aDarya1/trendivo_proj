import { ShoppingCart, User, Search, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { useCart } from "../lib/cart-context";

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Header({ onNavigate, currentPage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const cartItemsCount = getTotalItems();

  const menuItems = [
    { name: "Strona główna", id: "home" },
    { name: "O nas", id: "about" },
    { name: "Oferta", id: "offer" },
    { name: "Promocje", id: "promotions" },
    { name: "Marki", id: "brands" },
    { name: "Spodnie", id: "pants" },
    { name: "Koszulki", id: "tshirts" },
    { name: "Bluzy", id: "hoodies" },
  ];

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-orange-500 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <p className="text-sm">Darmowa dostawa od 200 zł!</p>
          <div className="flex gap-4 text-sm">
            <button className="hover:underline">Pomoc</button>
            <button className="hover:underline" onClick={() => onNavigate("contact")}>Kontakt</button>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <button onClick={() => onNavigate("home")} className="flex items-center gap-2">
            <div className="bg-orange-500 text-white px-4 py-2 rounded">
              <span className="tracking-wider">TRENDIVO</span>
            </div>
          </button>

          {/* Search bar - desktop */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Szukaj produktów..."
                className="w-full px-4 py-2 border rounded-lg pr-10"
              />
              <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => onNavigate("profile")}
              className="transition-all active:scale-95 hover:bg-orange-50"
            >
              <User className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative"
              onClick={() => onNavigate("cart")}
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Search bar - mobile */}
        <div className="md:hidden mt-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Szukaj produktów..."
              className="w-full px-4 py-2 border rounded-lg pr-10"
            />
            <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-gray-50 border-t">
        <div className="max-w-7xl mx-auto px-4">
          {/* Desktop menu */}
          <ul className="hidden md:flex justify-center gap-6 py-3">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`hover:text-orange-500 transition-colors ${
                    currentPage === item.id ? "text-orange-500" : ""
                  }`}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <ul className="md:hidden py-4 space-y-3">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onNavigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left py-2 hover:text-orange-500 transition-colors ${
                      currentPage === item.id ? "text-orange-500" : ""
                    }`}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>

      {/* Category bar */}
      <div className="bg-white border-t py-3">
        <div className="max-w-7xl mx-auto px-4 flex justify-center gap-8">
          <button
            onClick={() => onNavigate("women")}
            className={`hover:text-orange-500 transition-colors ${
              currentPage === "women" ? "text-orange-500" : ""
            }`}
          >
            Ubrania dla kobiet
          </button>
          <button
            onClick={() => onNavigate("men")}
            className={`hover:text-orange-500 transition-colors ${
              currentPage === "men" ? "text-orange-500" : ""
            }`}
          >
            Ubrania dla mężczyzn
          </button>
        </div>
      </div>
    </header>
  );
}