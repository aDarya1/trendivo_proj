import { ArrowLeft, ShoppingCart, Heart } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { useState } from "react";
import { getProductById } from "../../lib/brand-products-data";
import { useCart } from "../../lib/cart-context";
import { motion } from "motion/react";

interface ProductDetailPageProps {
  productId: number;
  onNavigate: (page: string) => void;
}

export default function ProductDetailPage({
  productId,
  onNavigate,
}: ProductDetailPageProps) {
  const product = getProductById(productId);
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState("M");
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl mb-4">Produkt nie znaleziony</h2>
          <button
            onClick={() => onNavigate("brands")}
            className="text-orange-500 hover:underline"
          >
            Powrót do marek
          </button>
        </div>
      </div>
    );
  }

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      quantity: 1,
      category: product.category,
    });

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm">
            <button
              onClick={() => onNavigate("brands")}
              className="flex items-center gap-1 text-gray-600 hover:text-orange-500 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Marki
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{product.category}</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square bg-white rounded-2xl overflow-hidden shadow-lg">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.isIconic && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-yellow-500 text-white text-lg px-4 py-2">
                    ⭐ Bestseller
                  </Badge>
                </div>
              )}
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="absolute top-4 left-4 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
              >
                <Heart
                  className={`h-6 w-6 transition-all ${
                    isFavorite ? "fill-red-500 text-red-500 scale-110" : "text-gray-600"
                  }`}
                />
              </button>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div>
              <Badge className="mb-3">{product.category}</Badge>
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
              <p className="text-3xl font-semibold text-orange-500 mb-6">
                {product.price.toFixed(2)} zł
              </p>
            </div>

            {/* Size Selection */}
            <div>
              <p className="text-sm font-medium mb-3">Wybierz rozmiar:</p>
              <div className="flex flex-wrap gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 border-2 rounded-lg font-medium transition-all ${
                      selectedSize === size
                        ? "bg-orange-500 text-white border-orange-500 scale-105 shadow-md"
                        : "hover:border-orange-400 hover:text-orange-500"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="space-y-4">
              <Button
                className={`w-full py-6 text-lg transition-all ${
                  isAdded
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-orange-500 hover:bg-orange-600"
                }`}
                onClick={handleAddToCart}
                disabled={!selectedSize}
              >
                {isAdded ? (
                  <>
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Dodano do koszyka!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    DODAJ DO KOSZYKA
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                className="w-full py-6 text-lg"
                onClick={() => onNavigate("cart")}
              >
                Przejdź do koszyka
              </Button>
            </div>

            {/* Product Description */}
            <div className="pt-6 border-t">
              <h3 className="text-xl font-semibold mb-3">Opis produktu</h3>
              <p className="text-gray-600 leading-relaxed">
                Wysokiej jakości produkt z kolekcji {product.category}. 
                Wykonany z najlepszych materiałów, zapewniających komfort i trwałość.
                Idealny wybór dla osób ceniących sobie jakość i styl.
              </p>
            </div>

            {/* Delivery Info */}
            <div className="bg-gray-100 rounded-lg p-4">
              <p className="text-sm text-gray-600">
                <strong>Dostawa:</strong> Od 13.99 zł | Darmowa dostawa od 200 zł
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <strong>Zwroty:</strong> 30 dni na zwrot bez podania przyczyny
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

