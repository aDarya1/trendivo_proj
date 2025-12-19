import { ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";
import { getBrandById } from "../../lib/brands-data";
import { getProductsByBrand } from "../../lib/brand-products-data";
import ProductCard from "../ProductCard";
import { toast } from "sonner";

interface BrandProductsPageProps {
  brandId: string;
  onNavigate: (page: string) => void;
}

export default function BrandProductsPage({
  brandId,
  onNavigate,
}: BrandProductsPageProps) {
  const brand = getBrandById(brandId);
  const products = getProductsByBrand(brandId);

  if (!brand) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl mb-4">Marka nie znaleziona</h2>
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm">
            <button
              onClick={() => onNavigate("home")}
              className="text-gray-600 hover:text-orange-500 transition-colors"
            >
              Strona główna
            </button>
            <span className="text-gray-400">/</span>
            <button
              onClick={() => onNavigate("brands")}
              className="text-gray-600 hover:text-orange-500 transition-colors"
            >
              Marki
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{brand.name}</span>
          </div>
        </div>
      </div>

      {/* Brand Header */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => onNavigate("brands")}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Powrót do wszystkich marek
          </Button>

          <div className="text-center mb-12">
            {/* Brand Logo */}
            <div className="mb-4">
              <div className="inline-block px-8 py-6 bg-white rounded-lg shadow-md">
                <span className="text-5xl font-bold" style={{ color: brand.colors.primary }}>
                  {brand.logo}
                </span>
              </div>
            </div>
            
            {/* Brand Name */}
            <h1 className="text-5xl font-bold mb-4" style={{ color: brand.colors.primary }}>
              {brand.name}
            </h1>
            
            {/* Tagline */}
            <p className="text-xl text-gray-600">{brand.tagline}</p>
          </div>
        </div>

        {/* Products Grid */}
        <div>
          <h2 className="text-3xl font-semibold mb-6">
            Produkty ({products.length})
          </h2>
          
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  sizes={["XS", "S", "M", "L", "XL", "XXL"]}
                  category={product.category}
                  disableRedirect={true}
                  onAddToCartSuccess={() => {
                    toast.success("Produkt dodany do koszyka!", {
                      description: product.name,
                      duration: 3000,
                    });
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">
                Brak produktów dla tej marki
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

