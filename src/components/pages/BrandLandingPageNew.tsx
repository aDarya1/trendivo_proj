import { motion } from "motion/react";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { getBrandById } from "../../lib/brands-data";
import IconicProductsSection from "../IconicProductsSection";
import AllProductsSection from "../AllProductsSection";

interface BrandLandingPageNewProps {
  brandId: string;
  onNavigate: (page: string) => void;
}

// Get all products from CategoryPageUpdated
const getAllProducts = () => {
  // This will be imported from the products data
  // For now, using placeholder - will be integrated with real product data
  return [];
};

export default function BrandLandingPageNew({
  brandId,
  onNavigate,
}: BrandLandingPageNewProps) {
  const brand = getBrandById(brandId);
  const [currentCampaign, setCurrentCampaign] = useState(0);

  if (!brand) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl mb-4">Brand nie znaleziony</h2>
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

  // Page transition animation based on brand style
  const getPageTransition = () => {
    const transitions = {
      "elegant-wipe": {
        initial: { opacity: 0, x: -100 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: 100 },
        transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
      },
      "smooth-fade": {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 1.05 },
        transition: { duration: 0.6, ease: "easeInOut" },
      },
      "sharp-cut": {
        initial: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
        animate: { opacity: 1, clipPath: "inset(0 0% 0 0)" },
        exit: { opacity: 0, clipPath: "inset(0 0 0 100%)" },
        transition: { duration: 0.5, ease: [0.6, 0.05, 0.28, 0.91] },
      },
      "noir-fade": {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -30 },
        transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
      },
      "energy-zoom": {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 1.2 },
        transition: { duration: 0.4, type: "spring" },
      },
      "artisan-reveal": {
        initial: { opacity: 0, rotateX: -10 },
        animate: { opacity: 1, rotateX: 0 },
        exit: { opacity: 0, rotateX: 10 },
        transition: { duration: 0.6, ease: "easeInOut" },
      },
    };
    return (
      transitions[brand.animation.transition as keyof typeof transitions] ||
      transitions["smooth-fade"]
    );
  };

  const pageTransition = getPageTransition();

  return (
    <motion.div
      className="min-h-screen"
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
      transition={pageTransition.transition}
    >
      {/* Breadcrumb Navigation */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <motion.div
            className="flex items-center gap-2 text-sm"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <button
              onClick={() => onNavigate("brands")}
              className="flex items-center gap-1 text-gray-600 hover:text-orange-500 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Marki
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{brand.name}</span>
          </motion.div>
        </div>
      </div>

      {/* Hero Section - Unique for each brand */}
      <motion.section
        className="relative h-screen overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        {/* Background Image/Video */}
        <div className="absolute inset-0">
          <motion.img
            src={brand.hero.background}
            alt={brand.name}
            className="w-full h-full object-cover"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          
          {/* Brand-specific gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${brand.colors.primary}CC 0%, transparent 50%, ${brand.colors.secondary}80 100%)`,
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-5xl">
            {/* Logo */}
            <motion.div
              className="mb-8 inline-block"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div
                className="px-12 py-6 rounded-2xl shadow-2xl backdrop-blur-sm"
                style={{
                  background: `linear-gradient(135deg, ${brand.colors.accent}20, ${brand.colors.accent}40)`,
                  border: `2px solid ${brand.colors.accent}`,
                }}
              >
                <span
                  className="text-6xl font-bold tracking-[0.3em]"
                  style={{ color: brand.colors.accent }}
                >
                  {brand.logo}
                </span>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              className="text-7xl mb-6"
              style={{ color: brand.colors.accent }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              {brand.hero.title}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-3xl mb-12"
              style={{ color: brand.colors.accent, opacity: 0.9 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              {brand.hero.subtitle}
            </motion.p>

            {/* CTA */}
            <motion.button
              className="px-12 py-6 rounded-full text-xl shadow-2xl transition-all duration-300"
              style={{
                background: brand.colors.accent,
                color: brand.colors.primary,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const element = document.getElementById("all-products");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Odkryj Kolekcję
            </motion.button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div
            className="w-6 h-10 rounded-full border-2 flex items-start justify-center p-1"
            style={{ borderColor: brand.colors.accent }}
          >
            <motion.div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: brand.colors.accent }}
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.section>

      {/* Campaign Gallery Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl mb-4" style={{ color: brand.colors.primary }}>
              {brand.campaigns.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Zanurz się w świecie naszych kampanii i odkryj inspirujące sesje fotograficzne
            </p>
          </motion.div>

          {/* Campaign Carousel */}
          <div className="relative">
            <motion.div
              className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <img
                src={brand.campaigns.images[currentCampaign]}
                alt={`Campaign ${currentCampaign + 1}`}
                className="w-full h-full object-cover"
              />
              
              {/* Navigation Arrows */}
              <button
                onClick={() =>
                  setCurrentCampaign((prev) =>
                    prev === 0 ? brand.campaigns.images.length - 1 : prev - 1
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/40 transition-all"
              >
                <ChevronLeft className="w-8 h-8 text-white" />
              </button>
              
              <button
                onClick={() =>
                  setCurrentCampaign((prev) =>
                    prev === brand.campaigns.images.length - 1 ? 0 : prev + 1
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/40 transition-all"
              >
                <ChevronRight className="w-8 h-8 text-white" />
              </button>
            </motion.div>

            {/* Thumbnail Navigation */}
            <div className="flex justify-center gap-4 mt-8">
              {brand.campaigns.images.map((img, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentCampaign(index)}
                  className={`w-24 h-24 rounded-xl overflow-hidden transition-all ${
                    currentCampaign === index
                      ? "ring-4 ring-offset-2 scale-110"
                      : "opacity-50 hover:opacity-100"
                  }`}
                  style={{
                    ringColor: currentCampaign === index ? brand.colors.primary : "transparent",
                  }}
                  whileHover={{ scale: currentCampaign === index ? 1.1 : 1.05 }}
                >
                  <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* History/Philosophy Section */}
      <section
        className="py-24"
        style={{
          background: `linear-gradient(135deg, ${brand.colors.primary}10 0%, ${brand.colors.secondary}20 100%)`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div
                className="text-sm tracking-widest uppercase mb-4"
                style={{ color: brand.colors.secondary }}
              >
                Od {brand.story.year}
              </div>
              <h2 className="text-5xl mb-6" style={{ color: brand.colors.primary }}>
                {brand.story.title}
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                {brand.story.text}
              </p>
              <motion.button
                className="px-8 py-4 rounded-full border-2 transition-all duration-300"
                style={{
                  borderColor: brand.colors.primary,
                  color: brand.colors.primary,
                }}
                whileHover={{
                  scale: 1.05,
                  background: brand.colors.primary,
                  color: brand.colors.accent,
                }}
                whileTap={{ scale: 0.95 }}
              >
                Poznaj Naszą Historię
              </motion.button>
            </motion.div>

            {/* Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={brand.story.image}
                  alt={brand.story.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Decorative Element */}
              <div
                className="absolute -z-10 top-8 right-8 w-full h-full rounded-3xl"
                style={{ background: brand.colors.secondary, opacity: 0.2 }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Iconic Products - Horizontal Scroll */}
      <IconicProductsSection brand={brand} brandId={brandId} />

      {/* All Products Grid */}
      <AllProductsSection brand={brand} brandId={brandId} onNavigate={onNavigate} />

      {/* Back to Brands CTA */}
      <section className="py-16 bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.button
            onClick={() => onNavigate("brands")}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 transition-all text-lg"
            style={{
              borderColor: brand.colors.primary,
              color: brand.colors.primary,
            }}
            whileHover={{
              scale: 1.05,
              background: brand.colors.primary,
              color: brand.colors.accent,
            }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-5 h-5" />
            Powrót do wszystkich marek
          </motion.button>
        </div>
      </section>
    </motion.div>
  );
}