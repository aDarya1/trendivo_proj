import { useState } from "react";
import BrandCardNew from "../BrandCardNew";
import { Sparkles, Search } from "lucide-react";
import { brandsData } from "../../lib/brands-data";
import { motion } from "motion/react";

interface BrandsPageProps {
  onNavigate: (page: string) => void;
}

const filters = [
  "Wszystkie marki",
  "Premium",
  "Sportowe",
  "Odzież damska",
  "Odzież męska",
];

export default function BrandsPage({ onNavigate }: BrandsPageProps) {
  const [activeFilter, setActiveFilter] = useState("Wszystkie marki");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBrands = brandsData.filter((brand) => {
    const matchesFilter =
      activeFilter === "Wszystkie marki" || brand.category.includes(activeFilter);
    const matchesSearch =
      searchQuery === "" ||
      brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      brand.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      brand.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Hero Header Section */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex justify-center items-center gap-4 mb-6">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-10 h-10 text-orange-500" />
          </motion.div>
          <h1 className="text-6xl bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
            Nasze Marki
          </h1>
          <motion.div
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-10 h-10 text-orange-500" />
          </motion.div>
        </div>
        <motion.p
          className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Odkryj ekskluzywne marki modowe, które definiują styl i elegancję.
          <br />
          <span className="text-orange-500 italic">Każda z unikalną historią do opowiedzenia.</span>
        </motion.p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        className="max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="relative">
          <input
            type="text"
            placeholder="Szukaj marki po nazwie, stylu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-8 py-5 pl-14 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-orange-500 transition-all duration-300 shadow-lg text-lg"
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        className="flex flex-wrap justify-center gap-4 mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {filters.map((filter, index) => (
          <motion.button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-8 py-4 rounded-full border-2 transition-all duration-300 text-lg ${
              activeFilter === filter
                ? "bg-orange-500 text-white border-orange-500 shadow-xl scale-110"
                : "bg-white border-gray-300 hover:border-orange-500 hover:text-orange-500 hover:scale-105"
            }`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            {filter}
          </motion.button>
        ))}
      </motion.div>

      {/* Brands Grid - Asymmetric Masonry Layout */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr mb-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        {filteredBrands.map((brand, index) => (
          <motion.div
            key={brand.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + index * 0.1 }}
          >
            <BrandCardNew
              brand={brand}
              onNavigate={(brandId) => onNavigate(`brand-${brandId}`)}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* No Results */}
      {filteredBrands.length === 0 && (
        <motion.div
          className="text-center py-20"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <p className="text-2xl text-gray-600 mb-6">
            Nie znaleziono marek spełniających kryteria
          </p>
          <button
            onClick={() => {
              setActiveFilter("Wszystkie marki");
              setSearchQuery("");
            }}
            className="px-8 py-4 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors text-lg"
          >
            Wyczyść filtry
          </button>
        </motion.div>
      )}

      {/* Bottom CTA */}
      <motion.div
        className="mt-20 text-center bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl p-16 shadow-2xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="text-4xl mb-6">Nie znalazłeś swojej ulubionej marki?</h2>
        <p className="text-2xl mb-8 opacity-90">
          Regularnie dodajemy nowe marki i kolekcje
        </p>
        <motion.button
          onClick={() => onNavigate("contact")}
          className="bg-white text-orange-600 px-10 py-5 rounded-full hover:bg-gray-100 transition-colors text-xl shadow-xl"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Skontaktuj się z nami
        </motion.button>
      </motion.div>
    </div>
  );
}