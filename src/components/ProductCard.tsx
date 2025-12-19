import { ShoppingCart, Heart, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useState } from "react";
import DeliveryQuickAccess from "./DeliveryQuickAccess";
import { useCart } from "../lib/cart-context";
import { motion } from "motion/react";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  colorImages?: Record<string, string>; // NEW: mapping color hex to image URL
  sizes: string[];
  category: string;
  isNew?: boolean;
  isPromo?: boolean;
  isOutOfStock?: boolean;
  colors?: string[];
  onBuyNow?: () => void;
  disableRedirect?: boolean; // NEW: disable redirect after adding to cart
  onAddToCartSuccess?: () => void; // NEW: callback when item is added successfully
}

export default function ProductCard({
  id,
  name,
  price,
  oldPrice,
  image,
  colorImages,
  sizes,
  category,
  isNew,
  isPromo,
  isOutOfStock = false,
  colors,
  onBuyNow,
  disableRedirect = false,
  onAddToCartSuccess,
}: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [hoveredColor, setHoveredColor] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { addItem } = useCart();

  // Determine which image to show
  const getCurrentImage = () => {
    // Priority: hovered color > selected color > default image
    if (hoveredColor && colorImages && colorImages[hoveredColor]) {
      return colorImages[hoveredColor];
    }
    if (selectedColor && colorImages && colorImages[selectedColor]) {
      return colorImages[selectedColor];
    }
    return image;
  };

  const currentImage = getCurrentImage();

  // Get color name for display
  const getColorName = (hex: string) => {
    const colorNames: Record<string, string> = {
      "#FFFFFF": "Biały",
      "#000000": "Czarny",
      "#6B7280": "Szary",
      "#1F2937": "Grafitowy",
      "#374151": "Ciemnoszary",
      "#1E3A8A": "Granatowy",
      "#3B82F6": "Niebieski",
      "#EF4444": "Czerwony",
      "#F59E0B": "Pomarańczowy",
      "#D4A574": "Beżowy",
      "#8B7355": "Brązowy",
      "#4A90E2": "Błękitny",
      "#78350F": "Brąz",
      "#1E40AF": "Niebieski"
    };
    return colorNames[hex.toUpperCase()] || "Kolor";
  };

  const handleAddToCart = () => {
    if (!selectedSize || isOutOfStock) return;
    
    addItem({
      id,
      name,
      price,
      oldPrice,
      image,
      size: selectedSize,
      quantity: 1,
      category,
      sku: `SKU-${id}-${Date.now().toString().slice(-4)}`
    });

    // Show "Dodano!" state for 2 seconds
    setIsAdded(true);
    
    // Call success callback if provided
    if (onAddToCartSuccess) {
      onAddToCartSuccess();
    }
    
    setTimeout(() => {
      setIsAdded(false);
      // Only redirect if not disabled and onBuyNow is provided
      if (!disableRedirect && onBuyNow) {
        onBuyNow();
      }
    }, 2000);
  };

  return (
    <div className="group bg-white rounded-lg overflow-hidden border hover:shadow-lg transition-all duration-300">
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
        <img
          src={currentImage}
          alt={name}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
            isOutOfStock ? "opacity-50 grayscale" : ""
          }`}
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <Badge className="bg-gray-800 text-white text-lg px-4 py-2">
              WYPRZEDANE
            </Badge>
          </div>
        )}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
        >
          <Heart
            className={`h-5 w-5 transition-all ${isFavorite ? "fill-red-500 text-red-500 scale-110" : "text-gray-600"}`}
          />
        </button>
        {isNew && !isPromo && (
          <Badge className="absolute top-2 left-2 bg-orange-500">
            NOWOŚĆ
          </Badge>
        )}
        {isPromo && (
          <Badge className="absolute top-2 left-2 bg-red-500 animate-pulse">
            PROMOCJA
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="mb-2 line-clamp-2 h-12 group-hover:text-orange-500 transition-colors">{name}</h3>
        
        {/* Price */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-orange-500 text-xl">{price.toFixed(2)} zł</span>
          {oldPrice && (
            <>
              <span className="text-gray-400 line-through text-sm">
                {oldPrice.toFixed(2)} zł
              </span>
              <Badge variant="outline" className="text-xs text-green-600 border-green-600">
                -{Math.round(((oldPrice - price) / oldPrice) * 100)}%
              </Badge>
            </>
          )}
        </div>

        {/* Delivery info with quick access */}
        <div className="mb-3 flex items-center gap-2 text-xs text-gray-500">
          <span>Dostawa od 13.99 zł</span>
          <DeliveryQuickAccess variant="link" onNavigateToCheckout={onBuyNow} />
        </div>

        {/* Color Swatches with Animation */}
        {colors && colors.length > 0 && (
          <div className="mb-3">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Dostępne kolory:</p>
              {selectedColor && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xs text-orange-600 font-medium"
                >
                  {getColorName(selectedColor)}
                </motion.span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {colors.map((color, index) => (
                <motion.div
                  key={index}
                  className={`relative w-8 h-8 rounded-full cursor-pointer transition-all ${
                    selectedColor === color
                      ? "ring-2 ring-orange-500 ring-offset-2 scale-110"
                      : "border-2 border-gray-300 hover:border-orange-400 hover:scale-110"
                  }`}
                  style={{ backgroundColor: color }}
                  title={getColorName(color)}
                  onMouseEnter={() => setHoveredColor(color)}
                  onMouseLeave={() => setHoveredColor(null)}
                  onClick={() => setSelectedColor(color)}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {selectedColor === color && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <Check
                        className="w-4 h-4 drop-shadow-lg"
                        style={{
                          color: color === "#FFFFFF" || color.toUpperCase().includes("FF") ? "#000000" : "#FFFFFF",
                        }}
                      />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
            {hoveredColor && !selectedColor && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-xs text-gray-500 mt-1"
              >
                Najedź: {getColorName(hoveredColor)}
              </motion.p>
            )}
          </div>
        )}

        {/* Sizes */}
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Wybierz rozmiar:</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                disabled={isOutOfStock}
                className={`px-3 py-1.5 border rounded-md text-sm font-medium transition-all duration-200 ${
                  selectedSize === size
                    ? "bg-orange-500 text-white border-orange-500 scale-105 shadow-md"
                    : "hover:border-orange-400 hover:text-orange-500"
                } ${isOutOfStock ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* GLOBAL ADD TO CART BUTTON */}
        <Button 
          className={`w-full transition-all duration-300 ${
            isAdded 
              ? "bg-green-500 hover:bg-green-600" 
              : "bg-orange-500 hover:bg-orange-600"
          } ${!selectedSize && !isOutOfStock ? "opacity-75" : ""}`}
          disabled={!selectedSize || isOutOfStock}
          onClick={handleAddToCart}
        >
          {isAdded ? (
            <>
              <Check className="h-5 w-5 mr-2 animate-bounce" />
              Dodano!
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4 mr-2" />
              {isOutOfStock ? "Niedostępny" : "DODAJ DO KOSZYKA"}
            </>
          )}
        </Button>
        
        {!selectedSize && !isOutOfStock && (
          <p className="text-xs text-center mt-2 text-gray-500">
            Wybierz rozmiar, aby dodać do koszyka
          </p>
        )}
      </div>
    </div>
  );
}