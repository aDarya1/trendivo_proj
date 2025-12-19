import { motion } from "motion/react";
import { Calendar } from "lucide-react";

interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
  image: string;
}

interface BrandHistoryBlockProps {
  milestones: HistoryMilestone[];
}

export default function BrandHistoryBlock({ milestones }: BrandHistoryBlockProps) {
  return (
    <div className="mb-20 bg-gray-50 py-16 -mx-4 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Historia marki</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Odkryj kluczowe momenty, które ukształtowały tożsamość naszej marki
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-12">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`flex flex-col ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } gap-8 items-center`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2">
                <div className="relative overflow-hidden rounded-lg shadow-xl group">
                  <img
                    src={milestone.image}
                    alt={milestone.title}
                    className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2">
                <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-orange-500">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-orange-100 p-2 rounded-full">
                      <Calendar className="w-5 h-5 text-orange-500" />
                    </div>
                    <span className="text-3xl font-bold text-orange-500">
                      {milestone.year}
                    </span>
                  </div>
                  <h3 className="text-2xl mb-3">{milestone.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
