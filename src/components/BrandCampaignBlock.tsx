import { motion } from "motion/react";

interface BrandCampaignBlockProps {
  title: string;
  description: string;
  images: { url: string; alt: string }[];
}

export default function BrandCampaignBlock({
  title,
  description,
  images,
}: BrandCampaignBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="mb-20"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl mb-4">{title}</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">{description}</p>
      </div>

      {/* Asymmetric Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-auto md:h-[600px]">
        {/* Large Image - Left */}
        <div className="md:col-span-7 h-80 md:h-full overflow-hidden rounded-lg group cursor-pointer">
          <img
            src={images[0]?.url}
            alt={images[0]?.alt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>

        {/* Two Stacked Images - Right */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="h-40 md:h-[48%] overflow-hidden rounded-lg group cursor-pointer">
            <img
              src={images[1]?.url}
              alt={images[1]?.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          <div className="h-40 md:h-[48%] overflow-hidden rounded-lg group cursor-pointer">
            <img
              src={images[2]?.url}
              alt={images[2]?.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
