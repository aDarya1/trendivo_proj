import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";
import { getIconicProductsByBrand } from "../lib/brand-products-data";
import { BrandData } from "../lib/brands-data";
import { useCart } from "../lib/cart-context";

interface IconicProductsSectionProps {
  brand: BrandData;
  brandId: string;
}

export default function IconicProductsSection({
  brand,
  brandId,
}: IconicProductsSectionProps) {
  const iconicProducts = getIconicProductsByBrand(brandId);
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

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl mb-4" style={{ color: brand.colors.primary }}>
            Ikoniczne Produkty
          </h2>
          <p className="text-xl text-gray-600">
            Nasze bestsellery, które pokochali klienci na całym świecie
          </p>
        </motion.div>

        {/* Horizontal Scroll Container */}
        <div className="overflow-x-auto scrollbar-hide -mx-4 px-4">
          <div className="flex gap-6 pb-4">
            {iconicProducts.map((product, index) => (
              <motion.div
                key={product.id}
                className="flex-shrink-0 w-80"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  className="bg-gray-50 rounded-2xl overflow-hidden h-full hover:shadow-2xl transition-all group"
                  whileHover={{ y: -8 }}
                >
                  {/* Product Image */}
                  <div className="relative aspect-square overflow-hidden bg-white">
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    {/* Iconic Badge */}
                    <div
                      className="absolute top-4 right-4 px-4 py-2 rounded-full text-white text-sm backdrop-blur-sm"
                      style={{
                        background: `${brand.colors.secondary}E6`,
                      }}
                    >
                      ⭐ Bestseller
                    </div>

                    {/* Quick Add Overlay */}
                    <motion.div
                      className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <motion.button
                        className="px-6 py-3 bg-white rounded-full flex items-center gap-2 shadow-xl"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAddToCart(product)}
                      >
                        <ShoppingCart className="w-5 h-5" />
                        <span>Szybki dodaj</span>
                      </motion.button>
                    </motion.div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <div className="mb-2">
                      <span
                        className="text-xs uppercase tracking-wider"
                        style={{ color: brand.colors.secondary }}
                      >
                        {product.category}
                      </span>
                    </div>
                    <h3 className="mb-3 line-clamp-2 min-h-[3rem]">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-2xl" style={{ color: brand.colors.primary }}>
                        {product.price.toFixed(2)} zł
                      </p>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-yellow-400">★</span>
                        ))}
                      </div>
                    </div>
                    <motion.button
                      className="w-full py-3 rounded-xl text-white transition-all flex items-center justify-center gap-2"
                      style={{ background: brand.colors.primary }}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Dodaj do koszyka
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll Hint */}
        {iconicProducts.length > 3 && (
          <motion.div
            className="text-center mt-8 text-gray-500 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ← Przewiń aby zobaczyć więcej →
          </motion.div>
        )}
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}