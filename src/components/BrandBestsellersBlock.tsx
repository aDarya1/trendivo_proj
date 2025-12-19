import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState, useRef } from "react";
import { Button } from "./ui/button";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  rating: number;
  sales: number;
}

interface BrandBestsellersBlockProps {
  products: Product[];
  onAddToCart?: (productId: number) => void;
}

export default function BrandBestsellersBlock({
  products,
  onAddToCart,
}: BrandBestsellersBlockProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      );
    }
  };

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 320;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <div className="mb-20 bg-gradient-to-br from-orange-50 to-white py-16 -mx-4 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl mb-2">Bestsellery marki</h2>
            <p className="text-gray-600">Najchętniej wybierane przez naszych klientów</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="rounded-full"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="rounded-full"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Horizontal Scroll */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-72 bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow snap-start group"
            >
              {/* Product Image */}
              <div className="relative h-80 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <Star className="w-4 h-4 fill-white" />
                  <span>{product.rating}</span>
                </div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                  {product.sales}+ sprzedanych
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="text-lg mb-2 line-clamp-2 h-14">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-orange-500">
                    {product.price.toFixed(2)} zł
                  </span>
                  <Button
                    size="sm"
                    className="bg-orange-500 hover:bg-orange-600"
                    onClick={() => onAddToCart?.(product.id)}
                  >
                    Dodaj
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
