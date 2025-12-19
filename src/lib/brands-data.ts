// Comprehensive brand data structure for unique brand experiences

export interface BrandData {
  id: string;
  name: string;
  logo: string;
  tagline: string;
  description: string;
  category: string[];
  featured?: boolean;
  
  // Visual identity
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  
  // Card visuals
  cardImage: string;
  cardStyle: "luxury" | "minimal" | "urban" | "elegant" | "sport" | "craft";
  
  // Hero section
  hero: {
    type: "image" | "video" | "gradient";
    background: string;
    videoUrl?: string;
    title: string;
    subtitle: string;
  };
  
  // Campaign gallery
  campaigns: {
    title: string;
    images: string[];
  };
  
  // History/Philosophy
  story: {
    title: string;
    year: string;
    text: string;
    image: string;
  };
  
  // Iconic products (bestsellers)
  iconicProducts: number[]; // product IDs
  
  // Animation config
  animation: {
    card: string; // hover animation type
    transition: string; // page transition type
  };
}

export const brandsData: BrandData[] = [
  {
    id: "luxe-modern",
    name: "LUXE MODERN",
    logo: "LM",
    tagline: "Minimalistyczny luksus",
    description: "Minimalistyczny luksus spotyka współczesną elegancję",
    category: ["Premium", "Odzież damska", "Odzież męska"],
    featured: true,
    
    colors: {
      primary: "#000000",
      secondary: "#D4AF37", // gold
      accent: "#FFFFFF",
    },
    
    cardImage: "https://images.unsplash.com/photo-1761429945744-6a4cacfa2648?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwZWRpdG9yaWFsJTIwYmxhY2slMjBnb2xkfGVufDF8fHx8MTc2NjA5ODY4OHww&ixlib=rb-4.1.0&q=80&w=1080",
    cardStyle: "luxury",
    
    hero: {
      type: "image",
      background: "https://images.unsplash.com/photo-1763069228076-c7e3995e1769?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwY2FtcGFpZ24lMjBtb2RlbHxlbnwxfHx8fDE3NjYwOTg2OTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Gdzie luksus spotyka minimalizm",
      subtitle: "Ponadczasowa elegancja w każdym detalu",
    },
    
    campaigns: {
      title: "Nasze Kampanie",
      images: [
        "https://images.unsplash.com/photo-1763069228076-c7e3995e1769?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwY2FtcGFpZ24lMjBtb2RlbHxlbnwxfHx8fDE3NjYwOTg2OTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1761429945744-6a4cacfa2648?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwZWRpdG9yaWFsJTIwYmxhY2slMjBnb2xkfGVufDF8fHx8MTc2NjA5ODY4OHww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1719518411339-5158cea86caf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwZWRpdG9yaWFsfGVufDF8fHx8MTc2NjAwMjI3MHww&ixlib=rb-4.1.0&q=80&w=1080",
      ],
    },
    
    story: {
      title: "Historia Elegancji",
      year: "2020",
      text: "LUXE MODERN narodził się z przekonania, że prawdziwy luksus tkwi w prostocie. Nasz brand łączy ponadczasowe formy z najwyższej jakości materiałami, tworząc kolekcje dla tych, którzy cenią sobie wyrafinowaną estetykę bez zbędnych ozdobników.",
      image: "https://images.unsplash.com/photo-1763069228076-c7e3995e1769?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwY2FtcGFpZ24lMjBtb2RlbHxlbnwxfHx8fDE3NjYwOTg2OTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    
    iconicProducts: [101, 104, 111, 201],
    
    animation: {
      card: "luxury-fade",
      transition: "elegant-wipe",
    },
  },
  
  {
    id: "minimal-form",
    name: "MINIMAL FORM",
    logo: "MF",
    tagline: "Czystość linii",
    description: "Czystość linii, perfekcja formy",
    category: ["Premium", "Odzież damska"],
    
    colors: {
      primary: "#FFFFFF",
      secondary: "#F5F5F5",
      accent: "#000000",
    },
    
    cardImage: "https://images.unsplash.com/photo-1626498113368-54bf1eda4f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwd2hpdGUlMjBmYXNoaW9uJTIwY2xlYW58ZW58MXx8fHwxNzY2MDk4Njg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    cardStyle: "minimal",
    
    hero: {
      type: "image",
      background: "https://images.unsplash.com/photo-1744148621897-5fb0b6323543?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYXJjaGl0ZWN0dXJlJTIwY29uY3JldGV8ZW58MXx8fHwxNzY2MDg0OTQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Less is More",
      subtitle: "Architektura w każdym kroju",
    },
    
    campaigns: {
      title: "Kampanie",
      images: [
        "https://images.unsplash.com/photo-1626498113368-54bf1eda4f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwd2hpdGUlMjBmYXNoaW9uJTIwY2xlYW58ZW58MXx8fHwxNzY2MDk4Njg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1523297531913-a2053f0205df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwd2hpdGUlMjBzcGFjZSUyMHN0dWRpb3xlbnwxfHx8fDE3NjYwOTg2OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1613728455120-d00493b5e77e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwd2hpdGUlMjBmYXNoaW9ufGVufDF8fHx8MTc2NjAwNjM0N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      ],
    },
    
    story: {
      title: "Filozofia Prostoty",
      year: "2019",
      text: "MINIMAL FORM to odpowiedź na przeładowany świat. Każda kreacja to rezultat starannej redukcji - usuwamy wszystko, co zbędne, pozostawiając jedynie esencję piękna. To moda dla umysłów ceniących harmonię i spokój.",
      image: "https://images.unsplash.com/photo-1744148621897-5fb0b6323543?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYXJjaGl0ZWN0dXJlJTIwY29uY3JldGV8ZW58MXx8fHwxNzY2MDg0OTQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    
    iconicProducts: [103, 111, 202, 210],
    
    animation: {
      card: "minimal-scale",
      transition: "smooth-fade",
    },
  },
  
  {
    id: "urban-vibe",
    name: "URBAN VIBE",
    logo: "UV",
    tagline: "Miejska energia",
    description: "Miejska energia w każdym detalu",
    category: ["Sportowe", "Odzież męska"],
    
    colors: {
      primary: "#FF6B35", // vibrant orange
      secondary: "#1A1A1A",
      accent: "#FFFF00", // neon yellow
    },
    
    cardImage: "https://images.unsplash.com/photo-1758198046728-99a115f975c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldCUyMHN0eWxlJTIwZ3JhZmZpdGl8ZW58MXx8fHwxNzY2MDk4Njg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    cardStyle: "urban",
    
    hero: {
      type: "image",
      background: "https://images.unsplash.com/photo-1557654459-943391e2140c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBmYXNoaW9uJTIwdXJiYW4lMjBjaXR5fGVufDF8fHx8MTc2NjA5ODY5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Born on the Streets",
      subtitle: "Autentyczny głos ulicy",
    },
    
    campaigns: {
      title: "Street Sessions",
      images: [
        "https://images.unsplash.com/photo-1758198046728-99a115f975c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldCUyMHN0eWxlJTIwZ3JhZmZpdGl8ZW58MXx8fHwxNzY2MDk4Njg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1655499843342-4e45f71c459f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFmZml0aSUyMHN0cmVldCUyMGFydCUyMHVyYmFufGVufDF8fHx8MTc2NjA5ODY5NHww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1765600361840-0c24ffaaa902?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldCUyMHN0eWxlfGVufDF8fHx8MTc2NTkyNTU5NXww&ixlib=rb-4.1.0&q=80&w=1080",
      ],
    },
    
    story: {
      title: "Ulica to Nasz Dom",
      year: "2021",
      text: "URBAN VIBE wyrósł z kultury skatingu, graffiti i hip-hopu. Każda kolekcja to hołd dla nieustającej energii miasta, dla tych, którzy tworzą własne reguły i żyją na pełnych obrotach. Autentyczność ponad wszystko.",
      image: "https://images.unsplash.com/photo-1655499843342-4e45f71c459f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFmZml0aSUyMHN0cmVldCUyMGFydCUyMHVyYmFufGVufDF8fHx8MTc2NjA5ODY5NHww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    
    iconicProducts: [108, 110, 205, 209],
    
    animation: {
      card: "urban-slide",
      transition: "sharp-cut",
    },
  },
  
  {
    id: "elegance-noir",
    name: "ELEGANCE NOIR",
    logo: "EN",
    tagline: "Wyrafinowana czerń",
    description: "Wyrafinowana elegancja w czerni",
    category: ["Premium", "Odzież damska"],
    
    colors: {
      primary: "#000000",
      secondary: "#1F1F1F",
      accent: "#C0C0C0", // silver
    },
    
    cardImage: "https://images.unsplash.com/photo-1761574028262-6d834741bfd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYmxhY2slMjBldmVuaW5nJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjYwOTg2OTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    cardStyle: "elegant",
    
    hero: {
      type: "image",
      background: "https://images.unsplash.com/photo-1752950823536-2db75f37980d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwc29waGlzdGljYXRlZCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NjA5ODY5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "L'élégance en Noir",
      subtitle: "Ponadczasowa siła czerni",
    },
    
    campaigns: {
      title: "Black Collection",
      images: [
        "https://images.unsplash.com/photo-1761574028262-6d834741bfd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYmxhY2slMjBldmVuaW5nJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjYwOTg2OTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1668972022223-8aba817ce671?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub2lyJTIwYmxhY2slMjBlbGVnYW50JTIwZHJhbWF0aWN8ZW58MXx8fHwxNzY2MDk4Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1752950823536-2db75f37980d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwc29waGlzdGljYXRlZCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NjA5ODY5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      ],
    },
    
    story: {
      title: "Czarna Elegancja",
      year: "2018",
      text: "ELEGANCE NOIR to dedykacja dla mocy czerni. Wierzymy, że czerń to nie brak koloru, lecz jego esencja. Nasze kolekcje to celebracja wyrafinowania, które nigdy nie wychodzi z mody - dla kobiet pewnych siebie i swojego stylu.",
      image: "https://images.unsplash.com/photo-1668972022223-8aba817ce671?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub2lyJTIwYmxhY2slMjBlbGVnYW50JTIwZHJhbWF0aWN8ZW58MXx8fHwxNzY2MDk4Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    
    iconicProducts: [101, 103, 106, 202],
    
    animation: {
      card: "elegant-lift",
      transition: "noir-fade",
    },
  },
  
  {
    id: "active-pulse",
    name: "ACTIVE PULSE",
    logo: "AP",
    tagline: "Dynamika ruchu",
    description: "Dynamika ruchu, komfort performansu",
    category: ["Sportowe", "Odzież damska", "Odzież męska"],
    
    colors: {
      primary: "#00D9FF", // electric blue
      secondary: "#000000",
      accent: "#FF3366", // hot pink
    },
    
    cardImage: "https://images.unsplash.com/photo-1642506539297-6021bf65badc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMHNwb3J0cyUyMGVuZXJneSUyMGR5bmFtaWN8ZW58MXx8fHwxNzY2MDk4NjkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    cardStyle: "sport",
    
    hero: {
      type: "image",
      background: "https://images.unsplash.com/photo-1761774957927-f133e8daff25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBwZXJmb3JtYW5jZSUyMGF0aGxldGUlMjBhY3Rpb258ZW58MXx8fHwxNzY2MDk4NjkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Feel the Energy",
      subtitle: "Performance meets style",
    },
    
    campaigns: {
      title: "Training Sessions",
      images: [
        "https://images.unsplash.com/photo-1642506539297-6021bf65badc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMHNwb3J0cyUyMGVuZXJneSUyMGR5bmFtaWN8ZW58MXx8fHwxNzY2MDk4NjkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1761774957927-f133e8daff25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBwZXJmb3JtYW5jZSUyMGF0aGxldGUlMjBhY3Rpb258ZW58MXx8fHwxNzY2MDk4NjkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1666979290238-2d862b573345?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZ3ltJTIwd29ya291dCUyMGVuZXJneXxlbnwxfHx8fDE3NjYwOTg2OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
    },
    
    story: {
      title: "Energia w Ruchu",
      year: "2022",
      text: "ACTIVE PULSE to marka dla tych, którzy nie znają granic. Łączymy zaawansowane technologie z dynamicznym designem, tworząc odzież, która wspiera Cię w każdym wyzwaniu. Od sali treningowej po ulice miasta - czuj puls życia.",
      image: "https://images.unsplash.com/photo-1666979290238-2d862b573345?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZ3ltJTIwd29ya291dCUyMGVuZXJneXxlbnwxfHx8fDE3NjYwOTg2OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    
    iconicProducts: [107, 110, 206, 309],
    
    animation: {
      card: "sport-bounce",
      transition: "energy-zoom",
    },
  },
  
  {
    id: "crafted-details",
    name: "CRAFTED DETAILS",
    logo: "CD",
    tagline: "Rzemieślnicza precyzja",
    description: "Rzemieślnicza precyzja najwyższej jakości",
    category: ["Premium", "Odzież męska"],
    
    colors: {
      primary: "#8B4513", // saddle brown
      secondary: "#D2691E", // chocolate
      accent: "#F5DEB3", // wheat
    },
    
    cardImage: "https://images.unsplash.com/photo-1762111908716-4e42d554e9ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwY3JhZnQlMjB0ZXh0aWxlJTIwZGV0YWlsfGVufDF8fHx8MTc2NjA5ODY5MHww&ixlib=rb-4.1.0&q=80&w=1080",
    cardStyle: "craft",
    
    hero: {
      type: "image",
      background: "https://images.unsplash.com/photo-1535551393484-1a1907f51759?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNyYWZ0JTIwd29ya3Nob3AlMjBkZXRhaWx8ZW58MXx8fHwxNzY2MDk4NjkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Handcrafted Excellence",
      subtitle: "Tradycja spotyka innowację",
    },
    
    campaigns: {
      title: "Craftmanship",
      images: [
        "https://images.unsplash.com/photo-1762111908716-4e42d554e9ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwY3JhZnQlMjB0ZXh0aWxlJTIwZGV0YWlsfGVufDF8fHx8MTc2NjA5ODY5MHww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1535551393484-1a1907f51759?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNyYWZ0JTIwd29ya3Nob3AlMjBkZXRhaWx8ZW58MXx8fHwxNzY2MDk4NjkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1574240635388-2a6bdc8d3c3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwZmFicmljJTIwdGV4dHVyZSUyMGRldGFpbHxlbnwxfHx8fDE3NjYwOTg2OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
    },
    
    story: {
      title: "Sztuka Rzemiosła",
      year: "2017",
      text: "CRAFTED DETAILS to hołd dla tradycyjnego rzemiosła. Każdy element naszych kolekcji powstaje z myślą o trwałości i doskonałości wykonania. Pracujemy z najlepszymi tkaniami i wykończeniami, tworząc ubrania, które przetrwają próbę czasu.",
      image: "https://images.unsplash.com/photo-1574240635388-2a6bdc8d3c3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwZmFicmljJTIwdGV4dHVyZSUyMGRldGFpbHxlbnwxfHx8fDE3NjYwOTg2OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    
    iconicProducts: [102, 104, 112, 203],
    
    animation: {
      card: "craft-rotate",
      transition: "artisan-reveal",
    },
  },
];

export const getBrandById = (id: string): BrandData | undefined => {
  return brandsData.find((brand) => brand.id === id);
};
