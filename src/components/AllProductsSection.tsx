import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";
import { getProductsByBrand } from "../lib/brand-products-data";
import { BrandData } from "../lib/brands-data";
import { useCart } from "../lib/cart-context";

interface AllProductsSectionProps {
  brand: BrandData;
  brandId: string;
  onNavigate?: (page: string) => void;
}

export default function AllProductsSection({
  brand,
  brandId,
  onNavigate,
}: AllProductsSectionProps) {
  const allProducts = getProductsByBrand(brandId);
  const { addItem } = useCart();

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: "M", // Default size
      quantity: 1,
      category: product.category,
    });
  };

  // Determine grid layout based on brand style
  const getGridClass = () => {
    switch (brand.cardStyle) {
      case "luxury":
      case "elegant":
        return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
      case "minimal":
        return "grid-cols-1 md:grid-cols-2 lg:grid-cols-4";
      default:
        return "grid-cols-1 md:grid-cols-3 lg:grid-cols-4";
    }
  };

  return (
    <section id="all-products" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl mb-4" style={{ color: brand.colors.primary }}>
            Wszystkie Produkty
          </h2>
          <p className="text-xl text-gray-600">
            Kompletna kolekcja {brand.name} - {allProducts.length} produktów
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className={`grid gap-6 ${getGridClass()}`}>
          {allProducts.map((product, index) => (
            <motion.div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              onClick={() => onNavigate && onNavigate(`product-${product.id}`)}
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />

                {/* Iconic Badge for bestsellers */}
                {product.isIconic && (
                  <div
                    className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-xl backdrop-blur-sm shadow-lg"
                    style={{
                      background: `${brand.colors.secondary}F0`,
                    }}
                  >
                    ⭐
                  </div>
                )}

                {/* Category Badge */}
                <div className="absolute bottom-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs">
                  {product.category}
                </div>

                {/* Quick View Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <motion.button
                    className="px-6 py-2 bg-white rounded-full text-sm shadow-xl flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Dodaj do koszyka
                  </motion.button>
                </motion.div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="mb-2 line-clamp-2 min-h-[3rem] cursor-pointer group-hover:text-orange-500 transition-colors">{product.name}</h3>
                
                <div className="flex items-center justify-between">
                  <p className="text-xl" style={{ color: brand.colors.primary }}>
                    {product.price.toFixed(2)} zł
                  </p>
                  
                  <motion.button
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                    style={{
                      background: `${brand.colors.primary}10`,
                      color: brand.colors.primary,
                    }}
                    whileHover={{
                      scale: 1.1,
                      background: brand.colors.primary,
                      color: brand.colors.accent,
                    }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More Hint (если товаров будет больше) */}
        {allProducts.length > 0 && (
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-500 mb-4">
              Pokazano wszystkie {allProducts.length} produktów z kolekcji {brand.name}
            </p>
            <motion.div
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2"
              style={{
                borderColor: brand.colors.primary,
                color: brand.colors.primary,
              }}
              whileHover={{
                scale: 1.05,
                background: `${brand.colors.primary}10`,
              }}
            >
              <span>Odkryj więcej marek</span>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}