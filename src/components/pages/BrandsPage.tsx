import { brandsData } from "../../lib/brands-data";

interface BrandsPageProps {
  onNavigate: (page: string) => void;
}

export default function BrandsPage({ onNavigate }: BrandsPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Nasze Marki</h1>
        <p className="text-xl text-gray-600">
          Odkryj ekskluzywne marki modowe, które definiują styl i elegancję
        </p>
      </div>

      {/* Brands Grid - Simple Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {brandsData.map((brand) => (
          <div
            key={brand.id}
            onClick={() => onNavigate(`brand-${brand.id}`)}
            className="bg-white rounded-lg border-2 border-gray-200 p-8 text-center cursor-pointer hover:border-orange-500 hover:shadow-lg transition-all group"
          >
            {/* Brand Logo */}
            <div className="mb-4">
              <div className="inline-block px-6 py-4 bg-gray-100 rounded-lg group-hover:bg-orange-50 transition-colors">
                <span className="text-3xl font-bold text-gray-800 group-hover:text-orange-600">
                  {brand.logo}
                </span>
              </div>
            </div>
            
            {/* Brand Name */}
            <h3 className="text-2xl font-semibold mb-2 group-hover:text-orange-600 transition-colors">
              {brand.name}
            </h3>
            
            {/* Tagline */}
            <p className="text-gray-600 text-sm">{brand.tagline}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
