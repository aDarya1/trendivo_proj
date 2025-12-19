import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { BrandData } from "../lib/brands-data";

interface BrandCardNewProps {
  brand: BrandData;
  onNavigate: (brandId: string) => void;
}

// Unique hover animations per brand style
const getCardAnimation = (style: string) => {
  const animations = {
    luxury: {
      whileHover: { scale: 1.02, y: -8 },
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
    },
    minimal: {
      whileHover: { scale: 1.01, boxShadow: "0 20px 60px rgba(0,0,0,0.1)" },
      transition: { duration: 0.5, ease: "easeInOut" },
    },
    urban: {
      whileHover: { x: 8, rotate: 1 },
      transition: { duration: 0.3, ease: [0.6, 0.05, 0.28, 0.91] },
    },
    elegant: {
      whileHover: { y: -12, scale: 1.01 },
      transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
    },
    sport: {
      whileHover: { scale: 1.05, rotate: -2 },
      transition: { duration: 0.3, type: "spring", stiffness: 300 },
    },
    craft: {
      whileHover: { rotateY: 5, scale: 1.02 },
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  };
  return animations[style as keyof typeof animations] || animations.luxury;
};

// Unique visual styles per brand type
const getCardStyle = (brand: BrandData) => {
  const styles = {
    luxury: {
      overlayGradient: "from-black/80 via-black/60 to-transparent",
      taglineColor: brand.colors.secondary,
      logoBackground: "bg-white",
      logoTextColor: "text-black",
      accentBorder: `border-t-4 border-[${brand.colors.secondary}]`,
      hoverEffect: "group-hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]",
    },
    minimal: {
      overlayGradient: "from-white/95 via-white/80 to-transparent",
      taglineColor: brand.colors.accent,
      logoBackground: "bg-black",
      logoTextColor: "text-white",
      accentBorder: "border-b-2 border-black",
      hoverEffect: "group-hover:shadow-xl",
    },
    urban: {
      overlayGradient: "from-orange-500/80 via-black/70 to-transparent",
      taglineColor: brand.colors.accent,
      logoBackground: "bg-gradient-to-br from-orange-500 to-yellow-400",
      logoTextColor: "text-black",
      accentBorder: `border-l-8 border-[${brand.colors.primary}]`,
      hoverEffect: "group-hover:shadow-[0_0_40px_rgba(255,107,53,0.6)]",
    },
    elegant: {
      overlayGradient: "from-black/90 via-black/70 to-transparent",
      taglineColor: brand.colors.accent,
      logoBackground: "bg-gradient-to-br from-gray-900 to-black border-2 border-silver",
      logoTextColor: "text-silver",
      accentBorder: "border-t-2 border-silver",
      hoverEffect: "group-hover:shadow-[0_0_30px_rgba(192,192,192,0.4)]",
    },
    sport: {
      overlayGradient: "from-cyan-500/80 via-black/60 to-transparent",
      taglineColor: brand.colors.accent,
      logoBackground: "bg-gradient-to-br from-cyan-500 to-blue-600",
      logoTextColor: "text-white",
      accentBorder: `border-r-8 border-[${brand.colors.primary}]`,
      hoverEffect: "group-hover:shadow-[0_0_50px_rgba(0,217,255,0.6)]",
    },
    craft: {
      overlayGradient: "from-amber-900/80 via-amber-800/60 to-transparent",
      taglineColor: brand.colors.accent,
      logoBackground: "bg-gradient-to-br from-amber-700 to-amber-900",
      logoTextColor: "text-wheat",
      accentBorder: `border-b-4 border-[${brand.colors.secondary}]`,
      hoverEffect: "group-hover:shadow-[0_0_30px_rgba(139,69,19,0.5)]",
    },
  };
  return styles[brand.cardStyle as keyof typeof styles] || styles.luxury;
};

export default function BrandCardNew({ brand, onNavigate }: BrandCardNewProps) {
  const animation = getCardAnimation(brand.cardStyle);
  const style = getCardStyle(brand);

  return (
    <motion.div
      className={`group relative overflow-hidden rounded-2xl cursor-pointer ${style.hoverEffect} ${
        brand.featured ? "lg:col-span-2 lg:row-span-2" : ""
      } ${style.accentBorder}`}
      onClick={() => onNavigate(brand.id)}
      whileHover={animation.whileHover}
      transition={animation.transition}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      {/* Background Image with Parallax Effect */}
      <div className={`relative w-full ${brand.featured ? "h-full min-h-[600px]" : "h-[500px]"} overflow-hidden`}>
        <motion.img
          src={brand.cardImage}
          alt={brand.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
        
        {/* Unique Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t ${style.overlayGradient}`} />
        
        {/* Animated Pattern Overlay (brand-specific) */}
        {brand.cardStyle === "urban" && (
          <motion.div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)",
            }}
            animate={{ x: [0, 20], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        )}
        
        {brand.cardStyle === "minimal" && (
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 transform skew-x-12" />
        )}
      </div>

      {/* Content Container */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        {/* Logo */}
        <motion.div
          className="mb-6"
          whileHover={{ scale: 1.1, rotate: brand.cardStyle === "sport" ? 5 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className={`${style.logoBackground} inline-block px-8 py-4 rounded-xl shadow-2xl`}>
            <span className={`text-3xl font-bold ${style.logoTextColor} tracking-widest`}>
              {brand.logo}
            </span>
          </div>
        </motion.div>

        {/* Brand Name */}
        <motion.h3
          className={`mb-2 ${brand.featured ? "text-5xl" : "text-3xl"} ${
            brand.cardStyle === "minimal" ? "text-black" : "text-white"
          } tracking-wide`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {brand.name}
        </motion.h3>

        {/* Tagline */}
        <motion.p
          className={`mb-4 ${brand.featured ? "text-2xl" : "text-lg"} tracking-wider uppercase`}
          style={{ color: style.taglineColor }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          {brand.tagline}
        </motion.p>

        {/* Description */}
        <motion.p
          className={`mb-6 ${
            brand.cardStyle === "minimal" ? "text-gray-700" : "text-gray-200"
          } ${brand.featured ? "text-lg max-w-2xl" : "text-sm max-w-md"}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {brand.description}
        </motion.p>

        {/* Categories Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {brand.category.map((cat, index) => (
            <motion.span
              key={cat}
              className={`px-4 py-2 ${
                brand.cardStyle === "minimal"
                  ? "bg-black/10 text-black border border-black/20"
                  : "bg-white/20 text-white border border-white/30"
              } backdrop-blur-sm rounded-full text-xs tracking-wide`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              {cat}
            </motion.span>
          ))}
        </div>

        {/* CTA Button */}
        <motion.button
          className={`w-fit px-6 py-3 rounded-full flex items-center gap-2 
            ${
              brand.cardStyle === "minimal"
                ? "bg-black text-white hover:bg-gray-800"
                : "bg-white text-black hover:bg-gray-100"
            } 
            transform transition-all duration-300 shadow-lg`}
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ scale: 1.05, x: 5 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            opacity: [0, 1],
            y: [20, 0],
          }}
          transition={{ delay: 0.6 }}
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(brand.id);
          }}
        >
          <span className="tracking-wide">Zobacz kolekcję</span>
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowRight className="w-5 h-5" />
          </motion.div>
        </motion.button>
      </div>

      {/* Animated Corner Accent (luxury/craft only) */}
      {(brand.cardStyle === "luxury" || brand.cardStyle === "craft") && (
        <motion.div
          className="absolute top-0 right-0 w-32 h-32"
          style={{
            background: `linear-gradient(135deg, transparent 50%, ${brand.colors.secondary} 50%)`,
            opacity: 0.3,
          }}
          animate={{ rotate: [0, 90, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* Hover Indicator Line */}
      <motion.div
        className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r`}
        style={{
          background: `linear-gradient(to right, ${brand.colors.primary}, ${brand.colors.secondary})`,
        }}
        initial={{ width: "0%" }}
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  );
}
