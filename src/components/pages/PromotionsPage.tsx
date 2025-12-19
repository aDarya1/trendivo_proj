import ProductCard from "../ProductCard";
import { Clock } from "lucide-react";

const promotionalProducts = [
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
    name: "Damskie spodnie jeans",
    price: 159.99,
    oldPrice: 199.99,
    image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGplYW5zfGVufDF8fHx8MTc2MTIxNTgxOXww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    isPromo: true,
  },
  {
    id: 3,
    name: "Elegancka sukienka wieczorowa - WYPRZEDANE",
    price: 349.99,
    oldPrice: 499.99,
    image: "https://images.unsplash.com/photo-1678637803384-947954f11c10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBlbGVnYW50fGVufDF8fHx8MTc2MTIzMDgzOHww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["S", "M", "L"],
    category: "women",
    isPromo: true,
    isOutOfStock: true,
  },
  {
    id: 4,
    name: "Męska kurtka skórzana",
    price: 449.99,
    oldPrice: 699.99,
    image: "https://images.unsplash.com/photo-1549237511-bbe6a0979d6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBqYWNrZXR8ZW58MXx8fHwxNzYxMjM1OTEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    isPromo: true,
  },
  {
    id: 5,
    name: "Zestaw t-shirtów męskich (3 szt.)",
    price: 119.99,
    oldPrice: 179.99,
    image: "https://images.unsplash.com/photo-1516442443906-71605254b628?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB0c2hpcnR8ZW58MXx8fHwxNzYxMzE0MzU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    isPromo: true,
  },
  {
    id: 6,
    name: "Bluza z kapturem premium",
    price: 199.99,
    oldPrice: 299.99,
    image: "https://images.unsplash.com/photo-1621027212913-da785ebe2bcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob29kaWUlMjBzd2VhdHNoaXJ0fGVufDF8fHx8MTc2MTIyODg4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    category: "unisex",
    isPromo: true,
  },
  {
    id: 7,
    name: "Spodnie casualowe męskie",
    price: 149.99,
    oldPrice: 229.99,
    image: "https://images.unsplash.com/photo-1656786779124-3eb10b7014a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MTMxNDM1NHww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    isPromo: true,
  },
  {
    id: 8,
    name: "Damska bluzka elegancka",
    price: 89.99,
    oldPrice: 139.99,
    image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRyZXNzfGVufDF8fHx8MTc2MTMwMDMwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["XS", "S", "M", "L"],
    category: "women",
    isPromo: true,
  },
];

export default function PromotionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg p-8 md:p-12 mb-12">
        <h1 className="text-4xl md:text-5xl mb-4">Promocje do -50%</h1>
        <p className="text-xl mb-6">
          Nie przegap wyjątkowych okazji! Oferta ograniczona czasowo.
        </p>
        <div className="flex items-center gap-2 bg-white/20 inline-block px-4 py-2 rounded">
          <Clock className="h-5 w-5" />
          <span>Promocja kończy się za: 3 dni 12 godz.</span>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-4">
        <button className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
          Wszystkie
        </button>
        <button className="px-6 py-2 border rounded-lg hover:border-orange-500 transition-colors">
          Dla kobiet
        </button>
        <button className="px-6 py-2 border rounded-lg hover:border-orange-500 transition-colors">
          Dla mężczyzn
        </button>
        <button className="px-6 py-2 border rounded-lg hover:border-orange-500 transition-colors">
          Powyżej -40%
        </button>
        <button className="px-6 py-2 border rounded-lg hover:border-orange-500 transition-colors">
          Powyżej -50%
        </button>
      </div>

      {/* Products grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl">Produkty w promocji</h2>
          <select className="px-4 py-2 border rounded-lg">
            <option>Sortuj: Polecane</option>
            <option>Cena: od najniższej</option>
            <option>Cena: od najwyższej</option>
            <option>Nazwa: A-Z</option>
            <option>Rabat: od najwyższego</option>
          </select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {promotionalProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>

      {/* Promotion info */}
      <div className="mt-12 bg-orange-50 rounded-lg p-8">
        <h3 className="text-2xl mb-4">Regulamin promocji</h3>
        <ul className="space-y-2 text-gray-600">
          <li>• Promocja obowiązuje od 20.10.2025 do 27.10.2025</li>
          <li>• Rabaty nie łączą się z innymi promocjami</li>
          <li>• Ceny promocyjne obowiązują do wyczerpania zapasów</li>
          <li>• Darmowa dostawa przy zakupach powyżej 200 zł</li>
          <li>• Możliwość zwrotu w ciągu 30 dni</li>
        </ul>
      </div>
    </div>
  );
}