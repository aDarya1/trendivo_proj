import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import { useState } from "react";

interface BrandCardProps {
  id: string;
  name: string;
  logo: string;
  description: string;
  image: string;
  category: string[];
  featured?: boolean;
  onNavigate: (brandId: string) => void;
}

// Brand-specific animation configurations
const getBrandAnimation = (brandId: string) => {
  const animations = {
    "luxe-modern": {
      // Luxury: Elegant fade and subtle scale
      initial: { opacity: 0, scale: 0.98 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 1.02 },
      transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
    },
    "minimal-form": {
      // Minimalism: Smooth scale from center
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 },
      transition: { duration: 0.6, ease: "easeInOut" }
    },
    "urban-vibe": {
      // Street: Sharp slide from left
      initial: { opacity: 0, x: -60 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 60 },
      transition: { duration: 0.5, ease: [0.6, 0.05, 0.28, 0.91] }
    },
    "elegance-noir": {
      // Elegance: Graceful fade with vertical movement
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
      transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] }
    },
    "active-pulse": {
      // Sport: Dynamic zoom and bounce
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 1.1 },
      transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] } // bounce effect
    },
    "crafted-details": {
      // Craft: Subtle transform with rotation
      initial: { opacity: 0, scale: 0.96, rotateX: 5 },
      animate: { opacity: 1, scale: 1, rotateX: 0 },
      exit: { opacity: 0, scale: 0.96, rotateX: -5 },
      transition: { duration: 0.65, ease: "easeInOut" }
    }
  };

  return animations[brandId as keyof typeof animations] || animations["luxe-modern"];
};

export default function BrandCard({
  id,
  name,
  logo,
  description,
  image,
  category,
  featured = false,
  onNavigate,
}: BrandCardProps) {
  const brandAnimation = getBrandAnimation(id);

  return (
    <motion.div
      className={`group relative overflow-hidden rounded-lg cursor-pointer transition-all duration-500 hover:shadow-2xl ${
        featured ? "lg:col-span-2 lg:row-span-2" : ""
      }`}
      onClick={() => onNavigate(id)}
      initial={brandAnimation.initial}
      animate={brandAnimation.animate}
      exit={brandAnimation.exit}
      transition={brandAnimation.transition}
    >
      {/* Background Image */}
      <div className="relative w-full h-full overflow-hidden bg-gray-900">
        <img
          src={image}
          alt={name}
          className={`w-full object-cover transition-all duration-700 group-hover:scale-110 ${
            featured ? "h-full min-h-[600px]" : "h-96"
          }`}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
        {/* Logo */}
        <div className="mb-4 transform group-hover:scale-105 transition-transform duration-500">
          <div className="bg-white inline-block px-6 py-3 rounded-lg shadow-xl">
            <span className="text-2xl font-bold text-gray-900 tracking-wider">
              {logo}
            </span>
          </div>
        </div>

        {/* Brand Name */}
        <h3 className={`mb-3 ${featured ? "text-4xl" : "text-2xl"} tracking-wide`}>
          {name}
        </h3>

        {/* Description */}
        <p className={`text-gray-200 mb-4 ${featured ? "text-lg max-w-xl" : "text-sm"}`}>
          {description}
        </p>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-6">
          {category.map((cat) => (
            <span
              key={cat}
              className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs border border-white/30"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <Button
          className="w-fit bg-orange-500 hover:bg-orange-600 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(id);
          }}
        >
          Zobacz kolekcję
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      {/* Animated Border on Hover */}
      <div className="absolute inset-0 border-2 border-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
    </motion.div>
  );
}