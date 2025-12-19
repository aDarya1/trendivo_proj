import HeroSlider from "../HeroSlider";
import ProductCard from "../ProductCard";
import { Button } from "../ui/button";
import { ArrowRight, Tag, Truck, Shield, Headphones } from "lucide-react";
import DeliveryQuickAccess from "../DeliveryQuickAccess";

const featuredProducts = [
  {
    id: 1,
    name: "Elegancka sukienka damska",
    price: 189.99,
    oldPrice: 249.99,
    image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRyZXNzfGVufDF8fHx8MTc2MTMwMDMwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    isPromo: true,
  },
  {
    id: 2,
    name: "Męska kurtka jeansowa",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1549237511-bbe6a0979d6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBqYWNrZXR8ZW58MXx8fHwxNzYxMjM1OTEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    isNew: true,
  },
  {
    id: 3,
    name: "Damskie spodnie jeans",
    price: 159.99,
    oldPrice: 199.99,
    image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGplYW5zfGVufDF8fHx8MTc2MTIxNTgxOXww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    isPromo: true,
  },
  {
    id: 4,
    name: "Męski t-shirt premium",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1516442443906-71605254b628?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB0c2hpcnR8ZW58MXx8fHwxNzYxMzE0MzU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
  },
  {
    id: 5,
    name: "Bluza z kapturem unisex",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1621027212913-da785ebe2bcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob29kaWUlMjBzd2VhdHNoaXJ0fGVufDF8fHx8MTc2MTIyODg4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    category: "unisex",
    isNew: true,
  },
  {
    id: 6,
    name: "Elegancka sukienka wieczorowa",
    price: 349.99,
    oldPrice: 499.99,
    image: "https://images.unsplash.com/photo-1678637803384-947954f11c10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBlbGVnYW50fGVufDF8fHx8MTc2MTIzMDgzOHww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["S", "M", "L"],
    category: "women",
    isPromo: true,
  },
  {
    id: 7,
    name: "Męskie spodnie casualowe",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1656786779124-3eb10b7014a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MTMxNDM1NHww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
  },
  {
    id: 8,
    name: "Damska bluzka elegancka",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRyZXNzfGVufDF8fHx8MTc2MTMwMDMwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["XS", "S", "M", "L"],
    category: "women",
    isNew: true,
  },
];

const newArrivals = [
  {
    id: 9,
    name: "Męska koszulka sportowa",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1516442443906-71605254b628?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB0c2hpcnR8ZW58MXx8fHwxNzYxMzE0MzU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    isNew: true,
  },
  {
    id: 10,
    name: "Damska spódnica sportowa",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGplYW5zfGVufDF8fHx8MTc2MTIxNTgxOXww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    isNew: true,
  },
  {
    id: 11,
    name: "Męska kurtka sportowa",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1549237511-bbe6a0979d6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBqYWNrZXR8ZW58MXx8fHwxNzYxMjM1OTEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    isNew: true,
  },
  {
    id: 12,
    name: "Damska koszulka sportowa",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1621027212913-da785ebe2bcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob29kaWUlMjBzd2VhdHNoaXJ0fGVufDF8fHx8MTc2MTIyODg4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    category: "women",
    isNew: true,
  },
];

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero slider */}
      <HeroSlider onNavigate={onNavigate} />

      {/* Features */}
      <div className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-4">
              <Truck className="h-10 w-10 text-orange-500" />
              <div>
                <h4>Darmowa dostawa</h4>
                <p className="text-sm text-gray-600">od 200 zł</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Shield className="h-10 w-10 text-orange-500" />
              <div>
                <h4>Bezpieczne płatności</h4>
                <p className="text-sm text-gray-600">100% zabezpieczone</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Tag className="h-10 w-10 text-orange-500" />
              <div>
                <h4>Promocje</h4>
                <p className="text-sm text-gray-600">Codziennie nowe oferty</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Headphones className="h-10 w-10 text-orange-500" />
              <div>
                <h4>Wsparcie 24/7</h4>
                <p className="text-sm text-gray-600">Pomożemy Ci</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Promotions Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Featured Products */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl mb-2">Polecane produkty</h2>
              <p className="text-gray-600">Odkryj nasze najpopularniejsze produkty</p>
            </div>
            <Button variant="outline" onClick={() => onNavigate("offer")}>
              Zobacz wszystkie
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} {...product} onBuyNow={() => onNavigate("cart")} />
            ))}
          </div>
        </div>

        {/* Promo Banner */}
        <div className="mb-16 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-12 text-center">
          <Tag className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-3xl mb-4">Promocje do -50%</h2>
          <p className="text-xl mb-6 opacity-90">
            Nie przegap naszych limitowanych ofert specjalnych
          </p>
          <Button
            className="bg-white text-orange-600 hover:bg-gray-100"
            onClick={() => onNavigate("promotions")}
          >
            Zobacz promocje
          </Button>
        </div>

        {/* New Arrivals */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl mb-2">Nowości</h2>
              <p className="text-gray-600">Najnowsze produkty w naszej ofercie</p>
            </div>
            <Button variant="outline" onClick={() => onNavigate("offer")}>
              Zobacz wszystkie
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} {...product} onBuyNow={() => onNavigate("cart")} />
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-12">
          <h2 className="text-3xl mb-6">Kategorie</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => onNavigate("women")}
              className="relative h-64 rounded-lg overflow-hidden group"
            >
              <img
                src="https://images.unsplash.com/photo-1678637803384-947954f11c10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBlbGVnYW50fGVufDF8fHx8MTc2MTIzMDgzOHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Ubrania dla kobiet"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white text-3xl">Ubrania dla kobiet</h3>
              </div>
            </button>
            <button
              onClick={() => onNavigate("men")}
              className="relative h-64 rounded-lg overflow-hidden group"
            >
              <img
                src="https://images.unsplash.com/photo-1656786779124-3eb10b7014a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MTMxNDM1NHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Ubrania dla mężczyzn"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white text-3xl">Ubrania dla mężczyzn</h3>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}