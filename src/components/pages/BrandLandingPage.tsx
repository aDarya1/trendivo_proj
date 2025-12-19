import { ArrowLeft, Play } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import BrandCampaignBlock from "../BrandCampaignBlock";
import BrandBestsellersBlock from "../BrandBestsellersBlock";
import BrandHistoryBlock from "../BrandHistoryBlock";
import ProductCard from "../ProductCard";

interface BrandLandingPageProps {
  brandId: string;
  onNavigate: (page: string) => void;
}

const brandData: Record<string, any> = {
  "luxe-modern": {
    name: "LUXE MODERN",
    tagline: "Minimalistyczny luksus spotyka współczesną elegancję",
    heroImage: "https://images.unsplash.com/photo-1719518411339-5158cea86caf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwZWRpdG9yaWFsfGVufDF8fHx8MTc2NjAwMjI3MHww&ixlib=rb-4.1.0&q=80&w=1080",
    heroVideo: null,
    description:
      "LUXE MODERN to marka, która łączy ponadczasową elegancję z nowoczesnym designem. Nasza filozofia opiera się na prostocie form, najwyższej jakości materiałach i perfekcyjnym wykonaniu.",
    
    // KAMPANIE - Unique images for this brand
    campaigns: {
      title: "Aktualne Kampanie",
      description: "Poznaj najnowsze kolekcje i sesje edytorskie LUXE MODERN",
      images: [
        { url: "https://images.unsplash.com/photo-1634829862578-62786f89f2d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2FtcGFpZ24lMjBsb29rYm9va3xlbnwxfHx8fDE3NjYwMDYzNDl8MA&ixlib=rb-4.1.0&q=80&w=1080", alt: "Kampania Wiosna/Lato 2025" },
        { url: "https://images.unsplash.com/photo-1642618277064-73c0bd608111?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBzdHVkaW98ZW58MXx8fHwxNzY1ODg4NjM4fDA&ixlib=rb-4.1.0&q=80&w=1080", alt: "Studio Collection" },
        { url: "https://images.unsplash.com/photo-1613728455120-d00493b5e77e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwd2hpdGUlMjBmYXNoaW9ufGVufDF8fHx8MTc2NjAwNjM0N3ww&ixlib=rb-4.1.0&q=80&w=1080", alt: "Minimalist Essence" },
      ],
    },

    // BESTSELLERY
    bestsellers: [
      {
        id: 201,
        name: "Minimalistyczna sukienka cocktail premium",
        price: 449.99,
        image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRyZXNzfGVufDF8fHx8MTc2MTMwMDMwMHww&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.9,
        sales: 1240,
      },
      {
        id: 202,
        name: "Blazer wełniany z jedwabną podszewką",
        price: 699.99,
        image: "https://images.unsplash.com/photo-1549237511-bbe6a0979d6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBqYWNrZXR8ZW58MXx8fHwxNzYxMjM1OTEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.8,
        sales: 980,
      },
      {
        id: 203,
        name: "Spodnie z organicznej bawełny",
        price: 329.99,
        image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGplYW5zfGVufDF8fHx8MTc2MTIxNTgxOXww&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.7,
        sales: 1560,
      },
      {
        id: 204,
        name: "Koszula premium z lnu GOTS",
        price: 279.99,
        image: "https://images.unsplash.com/photo-1516442443906-71605254b628?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB0c2hpcnR8ZW58MXx8fHwxNzYxMzE0MzU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.9,
        sales: 2100,
      },
    ],

    // HISTORIA MARKI
    history: [
      {
        year: "2018",
        title: "Narodziny wizji",
        description: "LUXE MODERN powstał z pasji do minimalizmu i wysokiej jakości rzemiosła. Nasz pierwszy atelier otworzył się w Warszawie, łącząc skandynawską prostotę z polską tradycją krawiecką.",
        image: "https://images.unsplash.com/photo-1761526362171-3eb21706032d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwZmFzaGlvbiUyMGFyY2hpdmV8ZW58MXx8fHwxNzY2MDA2MzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        year: "2020",
        title: "Pierwsza kolekcja międzynarodowa",
        description: "Debiut na Paris Fashion Week z kolekcją 'Essence of White'. Minimalistyczna estetyka zyskała uznanie globalnej prasy modowej.",
        image: "https://images.unsplash.com/photo-1642618277064-73c0bd608111?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBzdHVkaW98ZW58MXx8fHwxNzY1ODg4NjM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        year: "2023",
        title: "Zrównoważony Luksus",
        description: "Wprowadziliśmy certyfikowane tkaniny organiczne i program recyklingu. 100% naszych materiałów pochodzi z etycznych źródeł.",
        image: "https://images.unsplash.com/photo-1728881652468-49f4d6771752?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBlY28lMjBzdXN0YWluYWJsZXxlbnwxfHx8fDE3NjYwMDYzNTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],

    // LIFESTYLE PRODUCTS - Mixed with lifestyle photography
    lifestyleProducts: [
      {
        id: 101,
        name: "Minimalistyczna sukienka cocktail",
        price: 449.99,
        image: "https://images.unsplash.com/photo-1648483085782-4bc8f957e37c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWZlc3R5bGUlMjBmYXNoaW9uJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjU5MDA5NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
        sizes: ["XS", "S", "M", "L", "XL"],
        category: "women",
      },
      {
        id: 102,
        name: "Premium blazer wełniany",
        price: 599.99,
        image: "https://images.unsplash.com/photo-1550948506-9a85c307d4a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGNpdHklMjBmYXNoaW9ufGVufDF8fHx8MTc2NjAwNjM1MXww&ixlib=rb-4.1.0&q=80&w=1080",
        sizes: ["S", "M", "L", "XL"],
        category: "men",
      },
      {
        id: 103,
        name: "Spodnie z wysokiej jakości bawełny",
        price: 329.99,
        image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGplYW5zfGVufDF8fHx8MTc2MTIxNTgxOXww&ixlib=rb-4.1.0&q=80&w=1080",
        sizes: ["XS", "S", "M", "L", "XL"],
        category: "women",
      },
      {
        id: 104,
        name: "Koszula z lnu premium",
        price: 279.99,
        image: "https://images.unsplash.com/photo-1634829862578-62786f89f2d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2FtcGFpZ24lMjBsb29rYm9va3xlbnwxfHx8fDE3NjYwMDYzNDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
        sizes: ["S", "M", "L", "XL", "XXL"],
        category: "men",
      },
    ],
  },
};

export default function BrandLandingPage({ brandId, onNavigate }: BrandLandingPageProps) {
  const brand = brandData[brandId] || brandData["luxe-modern"];
  const [playingVideo, setPlayingVideo] = useState(false);

  return (
    <div className="min-h-screen">
      {/* HERO SECTION - Full-screen with video/image */}
      <div className="relative h-screen overflow-hidden">
        {brand.heroVideo && playingVideo ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={brand.heroVideo} type="video/mp4" />
          </video>
        ) : (
          <img
            src={brand.heroImage}
            alt={brand.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-between text-white p-8 max-w-7xl mx-auto">
          <Button
            variant="ghost"
            className="w-fit text-white hover:text-orange-500 hover:bg-white/10"
            onClick={() => onNavigate("brands")}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Wróć do marek
          </Button>
          
          <div className="mb-16">
            <h1 className="text-7xl md:text-9xl mb-6 tracking-wider font-light">
              {brand.name}
            </h1>
            <p className="text-3xl md:text-4xl text-gray-200 max-w-3xl mb-8 font-light italic">
              {brand.tagline}
            </p>
            
            {brand.heroVideo && !playingVideo && (
              <button
                onClick={() => setPlayingVideo(true)}
                className="flex items-center gap-3 bg-white/20 backdrop-blur-md hover:bg-white/30 px-8 py-4 rounded-full transition-all group"
              >
                <Play className="w-6 h-6 fill-white" />
                <span className="text-lg">Obejrzyj film o marce</span>
              </button>
            )}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20">
        {/* Brand Story */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-5xl mb-8">Nasza Filozofia</h2>
          <p className="text-2xl text-gray-600 leading-relaxed">
            {brand.description}
          </p>
        </div>

        {/* KAMPANIE BLOCK */}
        <BrandCampaignBlock
          title={brand.campaigns.title}
          description={brand.campaigns.description}
          images={brand.campaigns.images}
        />

        {/* BESTSELLERY BLOCK - Horizontal Scroll */}
        <BrandBestsellersBlock
          products={brand.bestsellers}
          onAddToCart={(id) => console.log("Add to cart:", id)}
        />

        {/* HISTORIA MARKI BLOCK */}
        <BrandHistoryBlock milestones={brand.history} />

        {/* Slogan Integration */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl p-16 text-center mb-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
          </div>
          <h2 className="text-5xl mb-6 italic relative z-10">Żyj modą, oddychaj stylem</h2>
          <p className="text-2xl opacity-90 relative z-10">
            Odkryj kolekcję {brand.name} i wyraź siebie przez modę
          </p>
        </div>

        {/* LIFESTYLE PRODUCTS GRID - Mixed photography */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-5xl mb-4">Najnowsza Kolekcja</h2>
            <p className="text-xl text-gray-600">
              Wybrane produkty z lookbook i sesji lifestyle
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {brand.lifestyleProducts.map((product: any) => (
              <ProductCard
                key={product.id}
                {...product}
                onBuyNow={() => onNavigate("cart")}
              />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gray-50 rounded-2xl p-16 border-2">
          <h3 className="text-4xl mb-6">Odkryj pełną kolekcję {brand.name}</h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Przeglądaj wszystkie produkty i znajdź swój idealny look inspirowany
            najnowszymi trendami światowej mody
          </p>
          <Button
            onClick={() => onNavigate("offer")}
            className="bg-orange-500 hover:bg-orange-600 px-12 py-6 text-xl h-auto"
          >
            Zobacz wszystkie produkty
          </Button>
        </div>
      </div>
    </div>
  );
}
