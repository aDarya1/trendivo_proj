import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";

interface HeroSliderProps {
  onNavigate?: (page: string) => void;
}

const slides = [
  {
    id: 1,
    title: "Żyj modą, oddychaj stylem",
    subtitle: "Odkryj swoją unikalną elegancję z Trendivo",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBlbGVnYW50fGVufDF8fHx8MTczNDQ2NzIwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    cta: "Odkryj naszą kolekcję",
    isMainSlogan: true,
  },
  {
    id: 2,
    title: "Nowa Kolekcja Wiosna 2025",
    subtitle: "Świeże kolory, nowoczesne fasony",
    image: "https://images.unsplash.com/photo-1678637803384-947954f11c10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBlbGVnYW50fGVufDF8fHx8MTc2MTIzMDgzOHww&ixlib=rb-4.1.0&q=80&w=1080",
    cta: "Zobacz kolekcję",
    isMainSlogan: false,
  },
  {
    id: 3,
    title: "Promocje do -50%",
    subtitle: "Limitowane oferty na wybrane produkty",
    image: "https://images.unsplash.com/photo-1582719188393-bb71ca45dbb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMHN0b3JlfGVufDF8fHx8MTc2MTI1MTU1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    cta: "Zobacz promocje",
    isMainSlogan: false,
  },
];

export default function HeroSlider({ onNavigate }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full h-[400px] md:h-[600px] overflow-hidden bg-gray-100">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4 max-w-5xl">
              {slide.isMainSlogan ? (
                <>
                  {/* MAIN SLOGAN - Dominant H1 with animation */}
                  <h1 
                    className={`text-5xl md:text-7xl lg:text-8xl mb-6 font-serif italic tracking-tight leading-tight transition-all duration-1000 ${
                      index === currentSlide 
                        ? "opacity-100 translate-y-0" 
                        : "opacity-0 translate-y-8"
                    }`}
                    style={{
                      textShadow: "0 4px 12px rgba(0,0,0,0.5)",
                      fontFamily: "'Playfair Display', serif",
                    }}
                  >
                    {slide.title}
                  </h1>
                  <div 
                    className={`flex items-center justify-center gap-4 mb-8 transition-all duration-1000 delay-200 ${
                      index === currentSlide 
                        ? "opacity-100 translate-y-0" 
                        : "opacity-0 translate-y-8"
                    }`}
                  >
                    <div className="h-px bg-white/60 w-20 animate-pulse"></div>
                    <p className="text-xl md:text-2xl text-white/95 font-light tracking-wide">
                      {slide.subtitle}
                    </p>
                    <div className="h-px bg-white/60 w-20 animate-pulse"></div>
                  </div>
                </>
              ) : (
                <>
                  <h1 className="text-4xl md:text-6xl mb-4">{slide.title}</h1>
                  <p className="text-xl md:text-2xl mb-8">{slide.subtitle}</p>
                </>
              )}
              <Button 
                className="bg-orange-500 hover:bg-orange-600 px-8 py-6 text-lg shadow-lg transition-all hover:scale-105"
                onClick={() => {
                  if (onNavigate) {
                    if (slide.cta.toLowerCase().includes("promocje")) {
                      onNavigate("promotions");
                    } else if (slide.cta.toLowerCase().includes("kolekcj")) {
                      onNavigate("offer");
                    }
                  }
                }}
              >
                {slide.cta}
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? "bg-orange-500" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}