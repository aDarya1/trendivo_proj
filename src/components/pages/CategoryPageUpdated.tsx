import ProductCard from "../ProductCard";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";

interface CategoryPageProps {
  title: string;
  description: string;
  category: string;
  onNavigate?: (page: string) => void;
}

const allProducts = [
  // SPODNIE - 12 products with UNIQUE IMAGES + colorImages
  {
    id: 101,
    name: "Damskie spodnie jeans slim fit",
    price: 159.99,
    oldPrice: 199.99,
    image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsdWUlMjBqZWFucyUyMHNsaW18ZW58MXx8fHwxNzY2MDk2NjQxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#1E3A8A": "https://images.unsplash.com/photo-1475178626620-a4d074967452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsdWUlMjBqZWFucyUyMHNsaW18ZW58MXx8fHwxNzY2MDk2NjQxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1673839869872-d8715706f9de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwamVhbnMlMjBkYXJrfGVufDF8fHx8MTc2NjA5NjY0Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1763499389959-f9e8d93f99ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGdyZXklMjBqZWFucyUyMGNhc3VhbHxlbnwxfHx8fDE3NjYwOTY2NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "pants",
    isPromo: true,
    colors: ["#1E3A8A", "#000000", "#6B7280"],
  },
  {
    id: 102,
    name: "Męskie spodnie casualowe beżowe",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1565728769229-e6e5b989a824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBjYXN1YWwlMjB0cm91c2VycyUyMGJlaWdlfGVufDF8fHx8MTc2NjA5NjY2NXww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#D4A574": "https://images.unsplash.com/photo-1565728769229-e6e5b989a824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBjYXN1YWwlMjB0cm91c2VycyUyMGJlaWdlfGVufDF8fHx8MTc2NjA5NjY2NXww&ixlib=rb-4.1.0&q=80&w=1080",
      "#8B7355": "https://images.unsplash.com/photo-1725781535657-29d825bc7824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBjYXJnbyUyMGJyb3duJTIwdXRpbGl0eXxlbnwxfHx8fDE3NjYwOTY2NTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1695918428860-a3bc6a2f1d4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB3aGl0ZSUyMGNoaW5vcyUyMHBhbnRzfGVufDF8fHx8MTc2NjA5NjY0M3ww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "pants",
    colors: ["#D4A574", "#8B7355", "#FFFFFF"],
  },
  {
    id: 103,
    name: "Damskie spodnie casualowe wide leg",
    price: 179.99,
    image: "https://images.unsplash.com/photo-1760031033670-e062ac87aac9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwd2lkZSUyMHBhbnRzfGVufDF8fHx8MTc2NjA5NjY0NHww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1760031033670-e062ac87aac9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwd2lkZSUyMHBhbnRzfGVufDF8fHx8MTc2NjA5NjY0NHww&ixlib=rb-4.1.0&q=80&w=1080",
      "#4B5563": "https://images.unsplash.com/photo-1755059703487-8551d6875f54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGdyZXklMjB3aWRlJTIwdHJvdXNlcnN8ZW58MXx8fHwxNzY2MDk2NjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1765828594000-1605dd96033e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdoaXRlJTIwd2lkZSUyMHBhbnRzfGVufDF8fHx8MTc2NjA5NjY0NHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L"],
    category: "women",
    type: "pants",
    colors: ["#000000", "#4B5563", "#FFFFFF"],
  },
  {
    id: 104,
    name: "Męskie spodnie chino premium",
    price: 229.99,
    image: "https://images.unsplash.com/photo-1737735511362-bc20cd3591bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBuYXZ5JTIwY2hpbm8lMjBwcmVtaXVtfGVufDF8fHx8MTc2NjA5NjY0NXww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#1E3A8A": "https://images.unsplash.com/photo-1737735511362-bc20cd3591bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBuYXZ5JTIwY2hpbm8lMjBwcmVtaXVtfGVufDF8fHx8MTc2NjA5NjY0NXww&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1734669579657-7bb97f1c0fc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGFjayUyMGNoaW5vJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjYwOTY2NDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1734203313724-f218673cdca8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBncmV5JTIwZm9ybWFsJTIwcGFudHN8ZW58MXx8fHwxNzY2MDk2NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "pants",
    isNew: true,
    colors: ["#1E3A8A", "#000000", "#6B7280"],
  },
  {
    id: 105,
    name: "Damskie jeans denim lifestyle",
    price: 189.99,
    oldPrice: 249.99,
    image: "https://images.unsplash.com/photo-1762343291569-680a1efe1fbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRlbmltJTIwbGlmZXN0eWxlJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjYwOTY2NTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#1E3A8A": "https://images.unsplash.com/photo-1762343291569-680a1efe1fbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRlbmltJTIwbGlmZXN0eWxlJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjYwOTY2NTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#4A90E2": "https://images.unsplash.com/photo-1582225295589-18fca734d523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGxpZ2h0JTIwYmx1ZSUyMGplYW5zfGVufDF8fHx8MTc2NjA5NjY1MXww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "pants",
    isPromo: true,
    colors: ["#1E3A8A", "#4A90E2"],
  },
  {
    id: 106,
    name: "Męskie spodnie formalne office",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1763627556400-3f861fd6bd98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBmb3JtYWwlMjBibGFjayUyMHRyb3VzZXJzfGVufDF8fHx8MTc2NjA5NjY1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1763627556400-3f861fd6bd98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBmb3JtYWwlMjBibGFjayUyMHRyb3VzZXJzfGVufDF8fHx8MTc2NjA5NjY1MXww&ixlib=rb-4.1.0&q=80&w=1080",
      "#1F2937": "https://images.unsplash.com/photo-1734203313724-f218673cdca8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBncmV5JTIwZm9ybWFsJTIwcGFudHN8ZW58MXx8fHwxNzY2MDk2NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#374151": "https://images.unsplash.com/photo-1580192985053-9f4c4c269142?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBuYXZ5JTIwZm9ybWFsJTIwdHJvdXNlcnN8ZW58MXx8fHwxNzY2MDk2NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL"],
    category: "men",
    type: "pants",
    colors: ["#000000", "#1F2937", "#374151"],
  },
  {
    id: 107,
    name: "Damskie spodnie sportowe active",
    price: 139.99,
    image: "https://images.unsplash.com/photo-1595885274237-038dc6b1504e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNwb3J0c3dlYXIlMjBibGFjayUyMGxlZ2dpbmdzfGVufDF8fHx8MTc2NjA5NjY1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1595885274237-038dc6b1504e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNwb3J0c3dlYXIlMjBibGFjayUyMGxlZ2dpbmdzfGVufDF8fHx8MTc2NjA5NjY1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1762337384113-31eedcfa2e89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGdyZXklMjBhdGhsZXRpYyUyMHBhbnRzfGVufDF8fHx8MTc2NjA5NjY1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "#EF4444": "https://images.unsplash.com/photo-1722507288954-edfaf7aee8d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHJlZCUyMHNwb3J0c3dlYXIlMjBhY3RpdmV8ZW58MXx8fHwxNzY2MDk2NjU0fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "pants",
    isNew: true,
    colors: ["#000000", "#6B7280", "#EF4444"],
  },
  {
    id: 108,
    name: "Męskie spodnie cargo utility",
    price: 219.99,
    image: "https://images.unsplash.com/photo-1725781535657-29d825bc7824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBjYXJnbyUyMGJyb3duJTIwdXRpbGl0eXxlbnwxfHx8fDE3NjYwOTY2NTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#78350F": "https://images.unsplash.com/photo-1725781535657-29d825bc7824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBjYXJnbyUyMGJyb3duJTIwdXRpbGl0eXxlbnwxfHx8fDE3NjYwOTY2NTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1575419262040-61aaba02f078?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBjYXJnbyUyMGJsYWNrJTIwbWlsaXRhcnl8ZW58MXx8fHwxNzY2MDk2NjU1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#4B5563": "https://images.unsplash.com/photo-1730030239760-2b1eee9eb2ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBjYXJnbyUyMGdyZXklMjBvdXRkb29yfGVufDF8fHx8MTc2NjA5NjY1NXww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "pants",
    colors: ["#78350F", "#000000", "#4B5563"],
  },
  {
    id: 109,
    name: "Damskie jeans boyfriend fit",
    price: 169.99,
    image: "https://images.unsplash.com/photo-1737998517953-3d3befc8803a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJveWZyaWVuZCUyMGplYW5zJTIwYmx1ZXxlbnwxfHx8fDE3NjYwOTY2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#1E40AF": "https://images.unsplash.com/photo-1737998517953-3d3befc8803a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJveWZyaWVuZCUyMGplYW5zJTIwYmx1ZXxlbnwxfHx8fDE3NjYwOTY2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1517453802135-cfebc7c35cc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJveWZyaWVuZCUyMGplYW5zJTIwYmxhY2t8ZW58MXx8fHwxNzY2MDk2NjU5fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "pants",
    colors: ["#1E40AF", "#000000"],
  },
  {
    id: 110,
    name: "Męskie spodnie joggery sportowe",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1737229490905-179cc73daeec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBqb2dnZXJzJTIwYmxhY2slMjBzcG9ydHxlbnwxfHx8fDE3NjYwOTY2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1737229490905-179cc73daeec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBqb2dnZXJzJTIwYmxhY2slMjBzcG9ydHxlbnwxfHx8fDE3NjYwOTY2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1695918428487-7934244c19ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBqb2dnZXJzJTIwZ3JleSUyMHN3ZWF0cGFudHN8ZW58MXx8fHwxNzY2MDk2NjYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#1F2937": "https://images.unsplash.com/photo-1752778598489-ae34ac74ab34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBqb2dnZXJzJTIwZGFyayUyMGF0aGxldGljfGVufDF8fHx8MTc2NjA5NjY2MHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "pants",
    colors: ["#000000", "#6B7280", "#1F2937"],
  },
  {
    id: 111,
    name: "Damskie spodnie eleganckie high-waist",
    price: 209.99,
    oldPrice: 279.99,
    image: "https://images.unsplash.com/photo-1704775989365-eebfd4659a23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGVsZWdhbnQlMjBwYW50cyUyMGJsYWNrfGVufDF8fHx8MTc2NjA5NjY2MHww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1704775989365-eebfd4659a23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGVsZWdhbnQlMjBwYW50cyUyMGJsYWNrfGVufDF8fHx8MTc2NjA5NjY2MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "#D4A574": "https://images.unsplash.com/photo-1638396637969-956ca903df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGVsZWdhbnQlMjBwYW50cyUyMGJlaWdlfGVufDF8fHx8MTc2NjA5NjY2M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1760551600960-173d2623e154?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGVsZWdhbnQlMjBwYW50cyUyMHdoaXRlfGVufDF8fHx8MTc2NjA5NjY2Mnww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L"],
    category: "women",
    type: "pants",
    isPromo: true,
    colors: ["#000000", "#D4A574", "#FFFFFF"],
  },
  {
    id: 112,
    name: "Męskie spodnie lniane letnie",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1516540896870-2aed89d0288f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBsaW5lbiUyMHBhbnRzJTIwYmVpZ2V8ZW58MXx8fHwxNzY2MDk2NjY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#D4A574": "https://images.unsplash.com/photo-1516540896870-2aed89d0288f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBsaW5lbiUyMHBhbnRzJTIwYmVpZ2V8ZW58MXx8fHwxNzY2MDk2NjY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1744389486824-261f87bc76ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBsaW5lbiUyMHBhbnRzJTIwd2hpdGV8ZW58MXx8fHwxNzY2MDk2NjYyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#E5E7EB": "https://images.unsplash.com/photo-1516540896870-2aed89d0288f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBsaW5lbiUyMHBhbnRzJTIwbGlnaHR8ZW58MXx8fHwxNzY2MDk2NjYyfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL"],
    category: "men",
    type: "pants",
    isNew: true,
    colors: ["#D4A574", "#FFFFFF", "#E5E7EB"],
  },

  // KOSZULKI - 12 products with UNIQUE IMAGES
  {
    id: 201,
    name: "Męski t-shirt premium basic",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB3aGl0ZSUyMHRzaGlydCUyMGJhc2ljfGVufDF8fHx8MTc2NjA5NjY2OXww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#FFFFFF": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB3aGl0ZSUyMHRzaGlydCUyMGJhc2ljfGVufDF8fHx8MTc2NjA5NjY2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGFjayUyMHRzaGlydCUyMG1pbmltYWx8ZW58MXx8fHwxNzY2MDk2NjY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1609360075696-72d2fb9da98e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBncmV5JTIwdHNoaXJ0JTIwY2FzdWFsfGVufDF8fHx8MTc2NjA5NjY3MHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "tshirt",
    colors: ["#FFFFFF", "#000000", "#6B7280"],
  },
  {
    id: 202,
    name: "Damski t-shirt basic cotton",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1671770324841-6cbc0cccb93d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdoaXRlJTIwdHNoaXJ0JTIwY290dG9ufGVufDF8fHx8MTc2NjA5NjY3MHww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#FFFFFF": "https://images.unsplash.com/photo-1671770324841-6cbc0cccb93d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdoaXRlJTIwdHNoaXJ0JTIwY290dG9ufGVufDF8fHx8MTc2NjA5NjY3MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1615561001778-c8588cb85033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwdHNoaXJ0JTIwYmFzaWN8ZW58MXx8fHwxNzY2MDk2NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#EF4444": "https://images.unsplash.com/photo-1667996112040-15e2cb3ea7d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHJlZCUyMHRzaGlydCUyMGNhc3VhbHxlbnwxfHx8fDE3NjYwOTY2NzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#3B82F6": "https://images.unsplash.com/photo-1752486268221-901251de97f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsdWUlMjB0c2hpcnQlMjBzaW1wbGV8ZW58MXx8fHwxNzY2MDk2NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "tshirt",
    colors: ["#FFFFFF", "#000000", "#EF4444", "#3B82F6"],
  },
  {
    id: 203,
    name: "Męska koszulka polo elegancka",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1761956252834-55c8c04498fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGFjayUyMHBvbG8lMjBzaGlydHxlbnwxfHx8fDE3NjYwOTY2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1761956252834-55c8c04498fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGFjayUyMHBvbG8lMjBzaGlydHxlbnwxfHx8fDE3NjYwOTY2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#1E3A8A": "https://images.unsplash.com/photo-1630921465220-9dc9ac5cc620?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBuYXZ5JTIwcG9sbyUyMGVsZWdhbnR8ZW58MXx8fHwxNzY2MDk2NjcyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1758883425523-2edd81973214?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB3aGl0ZSUyMHBvbG8lMjBjbGFzc2ljfGVufDF8fHx8MTc2NjA5NjY3Mnww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "tshirt",
    isNew: true,
    colors: ["#000000", "#1E3A8A", "#FFFFFF"],
  },
  {
    id: 204,
    name: "Damska koszulka oversize street",
    price: 89.99,
    oldPrice: 119.99,
    image: "https://images.unsplash.com/photo-1580713864129-e9d157c6b63d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdoaXRlJTIwb3ZlcnNpemUlMjB0ZWV8ZW58MXx8fHwxNzY2MDk2NjczfDA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#FFFFFF": "https://images.unsplash.com/photo-1580713864129-e9d157c6b63d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdoaXRlJTIwb3ZlcnNpemUlMjB0ZWV8ZW58MXx8fHwxNzY2MDk2NjczfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1597582927786-bae43be837a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwb3ZlcnNpemUlMjBzaGlydHxlbnwxfHx8fDE3NjYwOTY2NzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#F59E0B": "https://images.unsplash.com/photo-1572577695994-e3262ad01aeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG9yYW5nZSUyMHRzaGlydCUyMHN0cmVldHxlbnwxfHx8fDE3NjYwOTY2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "tshirt",
    isPromo: true,
    colors: ["#FFFFFF", "#000000", "#F59E0B"],
  },
  {
    id: 205,
    name: "Męski t-shirt z nadrukiem graphic",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1758214872848-7e904fc074fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBncmFwaGljJTIwdGVlJTIwYmxhY2t8ZW58MXx8fHwxNzY2MDk2Njc3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1758214872848-7e904fc074fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBncmFwaGljJTIwdGVlJTIwYmxhY2t8ZW58MXx8fHwxNzY2MDk2Njc3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB3aGl0ZSUyMHRzaGlydCUyMGJhc2ljfGVufDF8fHx8MTc2NjA5NjY2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1626200115283-4c0c73f0f4f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB2bmVjayUyMGdyZXklMjBtaW5pbWFsfGVufDF8fHx8MTc2NjA5NjY4MHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "tshirt",
    colors: ["#000000", "#FFFFFF", "#6B7280"],
  },
  {
    id: 206,
    name: "Damski top sportowy fitness",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1591050208162-34807da02a02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGZpdG5lc3MlMjB0b3AlMjBibGFja3xlbnwxfHx8fDE3NjYwOTY2Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1591050208162-34807da02a02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGZpdG5lc3MlMjB0b3AlMjBibGFja3xlbnwxfHx8fDE3NjYwOTY2Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#EF4444": "https://images.unsplash.com/photo-1643053623734-efd28fbcf0d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNwb3J0cyUyMHRvcCUyMHJlZHxlbnwxfHx8fDE3NjYwOTY2Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#3B82F6": "https://images.unsplash.com/photo-1591530347006-82116c5bf6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNwb3J0cyUyMHRvcCUyMGJsdWV8ZW58MXx8fHwxNzY2MDk2Njc5fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "tshirt",
    isNew: true,
    colors: ["#000000", "#EF4444", "#3B82F6"],
  },
  {
    id: 207,
    name: "Męski t-shirt V-neck minimalist",
    price: 74.99,
    image: "https://images.unsplash.com/photo-1671438118117-db657242c778?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB2bmVjayUyMGJsYWNrJTIwc2hpcnR8ZW58MXx8fHwxNzY2MDk2NjgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#FFFFFF": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB3aGl0ZSUyMHRzaGlydCUyMGJhc2ljfGVufDF8fHx8MTc2NjA5NjY2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1671438118117-db657242c778?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB2bmVjayUyMGJsYWNrJTIwc2hpcnR8ZW58MXx8fHwxNzY2MDk2NjgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#1F2937": "https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGFjayUyMHRzaGlydCUyMG1pbmltYWx8ZW58MXx8fHwxNzY2MDk2NjY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1626200115283-4c0c73f0f4f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB2bmVjayUyMGdyZXklMjBtaW5pbWFsfGVufDF8fHx8MTc2NjA5NjY4MHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "tshirt",
    colors: ["#FFFFFF", "#000000", "#1F2937", "#6B7280"],
  },
  {
    id: 208,
    name: "Damska koszulka crop top",
    price: 64.99,
    oldPrice: 89.99,
    image: "https://images.unsplash.com/photo-1673839869872-d8715706f9de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNyb3AlMjB0b3AlMjB3aGl0ZXxlbnwxfHx8fDE3NjYwOTY2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#FFFFFF": "https://images.unsplash.com/photo-1673839869872-d8715706f9de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNyb3AlMjB0b3AlMjB3aGl0ZXxlbnwxfHx8fDE3NjYwOTY2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1687610466676-88fa9cfc1206?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNyb3AlMjB0b3AlMjBibGFja3xlbnwxfHx8fDE3NjYwOTY2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#EF4444": "https://images.unsplash.com/photo-1596596866830-f01857e2ac4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNyb3AlMjB0b3AlMjByZWR8ZW58MXx8fHwxNzY2MDk2Njg1fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L"],
    category: "women",
    type: "tshirt",
    isPromo: true,
    colors: ["#FFFFFF", "#000000", "#EF4444"],
  },
  {
    id: 209,
    name: "Męski t-shirt długi rękaw longsleeve",
    price: 94.99,
    image: "https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBsb25nc2xlZXZlJTIwYmxhY2slMjBzaGlydHxlbnwxfHx8fDE3NjYwOTY2ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBsb25nc2xlZXZlJTIwYmxhY2slMjBzaGlydHxlbnwxfHx8fDE3NjYwOTY2ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1687454604689-d1d5d5bcd002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBsb25nc2xlZXZlJTIwd2hpdGUlMjB0ZWV8ZW58MXx8fHwxNzY2MDk2Njg2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#1F2937": "https://images.unsplash.com/photo-1529635229076-82fefed713c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBsb25nc2xlZXZlJTIwZ3JleSUyMGNhc3VhbHxlbnwxfHx8fDE3NjYwOTY2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "tshirt",
    colors: ["#000000", "#FFFFFF", "#1F2937"],
  },
  {
    id: 210,
    name: "Damski t-shirt z kieszenią pocket",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1628011061053-2f706a762877?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvY2tldCUyMHRlZSUyMHdoaXRlfGVufDF8fHx8MTc2NjA5NjY4N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#FFFFFF": "https://images.unsplash.com/photo-1628011061053-2f706a762877?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvY2tldCUyMHRlZSUyMHdoaXRlfGVufDF8fHx8MTc2NjA5NjY4N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1597582927786-bae43be837a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvY2tldCUyMHRlZSUyMGJsYWNrfGVufDF8fHx8MTc2NjA5NjY4N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1643699749961-d71e0866ee51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvY2tldCUyMHRlZSUyMGdyZXl8ZW58MXx8fHwxNzY2MDk2Njg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "tshirt",
    colors: ["#FFFFFF", "#000000", "#6B7280"],
  },
  {
    id: 211,
    name: "Męski t-shirt henley buttons",
    price: 84.99,
    image: "https://images.unsplash.com/photo-1609360075696-72d2fb9da98e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBoZW5sZXklMjBzaGlydCUyMGdyZXl8ZW58MXx8fHwxNzY2MDk2Njg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#1F2937": "https://images.unsplash.com/photo-1609360075696-72d2fb9da98e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBoZW5sZXklMjBzaGlydCUyMGdyZXl8ZW58MXx8fHwxNzY2MDk2Njg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1671438118257-cefa6c86fd50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBoZW5sZXklMjBzaGlydCUyMHdoaXRlfGVufDF8fHx8MTc2NjA5NjY4OHww&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBoZW5sZXklMjBzaGlydCUyMGRhcmt8ZW58MXx8fHwxNzY2MDk2Njg5fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "tshirt",
    isNew: true,
    colors: ["#1F2937", "#FFFFFF", "#6B7280"],
  },
  {
    id: 212,
    name: "Damski t-shirt vintage wash",
    price: 74.99,
    image: "https://images.unsplash.com/photo-1641186010510-28a4282015f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHZpbnRhZ2UlMjB0ZWUlMjBncmV5fGVufDF8fHx8MTc2NjA5NjY4OXww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#6B7280": "https://images.unsplash.com/photo-1641186010510-28a4282015f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHZpbnRhZ2UlMjB0ZWUlMjBncmV5fGVufDF8fHx8MTc2NjA5NjY4OXww&ixlib=rb-4.1.0&q=80&w=1080",
      "#1F2937": "https://images.unsplash.com/photo-1729069002411-92b4fdcf1951?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHZpbnRhZ2UlMjB0ZWUlMjBkYXJrfGVufDF8fHx8MTc2NjA5NjY4OXww&ixlib=rb-4.1.0&q=80&w=1080",
      "#374151": "https://images.unsplash.com/photo-1615561001778-c8588cb85033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwdHNoaXJ0JTIwYmFzaWN8ZW58MXx8fHwxNzY2MDk2NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "tshirt",
    colors: ["#6B7280", "#1F2937", "#374151"],
  },

  // BLUZY - 12 products with UNIQUE IMAGES
  {
    id: 301,
    name: "Bluza z kapturem unisex premium",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1572077309694-b146d2557ed5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGhvb2RpZSUyMHVuaXNleCUyMHN0cmVldHxlbnwxfHx8fDE3NjYwOTY2OTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1572077309694-b146d2557ed5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGhvb2RpZSUyMHVuaXNleCUyMHN0cmVldHxlbnwxfHx8fDE3NjYwOTY2OTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1602364478728-13c1e15542f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmV5JTIwaG9vZGllJTIwY2FzdWFsJTIwdW5pc2V4fGVufDF8fHx8MTc2NjA5NjY5NHww&ixlib=rb-4.1.0&q=80&w=1080",
      "#1F2937": "https://images.unsplash.com/photo-1602364478728-13c1e15542f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwaG9vZGllJTIwbWluaW1hbCUyMHVuaXNleHxlbnwxfHx8fDE3NjYwOTY2OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1594734415578-00fc9540929b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGhvb2RpZSUyMGNsZWFuJTIwdW5pc2V4fGVufDF8fHx8MTc2NjA5NjY5NXww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    category: "both",
    type: "hoodie",
    isNew: true,
    colors: ["#000000", "#6B7280", "#1F2937", "#FFFFFF"],
  },
  {
    id: 302,
    name: "Męska bluza hoodie model streetwear",
    price: 169.99,
    oldPrice: 219.99,
    image: "https://images.unsplash.com/photo-1760540336706-015b0d5af136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGFjayUyMGhvb2RpZSUyMHN0cmVldHdlYXJ8ZW58MXx8fHwxNzY2MDk2Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1760540336706-015b0d5af136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGFjayUyMGhvb2RpZSUyMHN0cmVldHdlYXJ8ZW58MXx8fHwxNzY2MDk2Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#1F2937": "https://images.unsplash.com/photo-1601548770347-a7dd70b1731f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBkYXJrJTIwaG9vZGllJTIwdXJiYW58ZW58MXx8fHwxNzY2MDk2Njk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#F59E0B": "https://images.unsplash.com/photo-1724952289819-a9fa71de077f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBvcmFuZ2UlMjBob29kaWUlMjB2aWJyYW50fGVufDF8fHx8MTc2NjA5NjY5Nnww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "hoodie",
    isPromo: true,
    colors: ["#000000", "#1F2937", "#F59E0B"],
  },
  {
    id: 303,
    name: "Damska bluza oversize comfortable",
    price: 139.99,
    image: "https://images.unsplash.com/photo-1752794675083-7cb3adb56db6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGdyZXklMjBob29kaWUlMjBvdmVyc2l6ZWR8ZW58MXx8fHwxNzY2MDk2Njk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#6B7280": "https://images.unsplash.com/photo-1752794675083-7cb3adb56db6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGdyZXklMjBob29kaWUlMjBvdmVyc2l6ZWR8ZW58MXx8fHwxNzY2MDk2Njk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1737139282698-b78009a06133?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdoaXRlJTIwaG9vZGllJTIwY29tZm9ydGFibGV8ZW58MXx8fHwxNzY2MDk2Njk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1627811269913-c0d964da1eb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwaG9vZGllJTIwY296eXxlbnwxfHx8fDE3NjYwOTY2OTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "hoodie",
    colors: ["#6B7280", "#FFFFFF", "#000000"],
  },
  {
    id: 304,
    name: "Męska bluza rozpinana zip hoodie athletic",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1647605243942-3b0b4b33d749?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGFjayUyMHppcCUyMGhvb2RpZXxlbnwxfHx8fDE3NjYwOTY2OTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1647605243942-3b0b4b33d749?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGFjayUyMHppcCUyMGhvb2RpZXxlbnwxfHx8fDE3NjYwOTY2OTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#1F2937": "https://images.unsplash.com/photo-1752778598489-ae34ac74ab34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBkYXJrJTIwemlwJTIwYXRobGV0aWN8ZW58MXx8fHwxNzY2MDk2Njk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#EF4444": "https://images.unsplash.com/photo-1711174496189-dd8f2d2389b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjByZWQlMjB6aXAlMjBob29kaWV8ZW58MXx8fHwxNzY2MDk2NzAyfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "hoodie",
    isNew: true,
    colors: ["#000000", "#1F2937", "#EF4444"],
  },
  {
    id: 305,
    name: "Bluza crewneck bez kaptura classic",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1722926628555-252c1c0258bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjBkYXJrJTIwY3Jld25lY2slMjBzd2VhdHNoaXJ0fGVufDF8fHx8MTc2NjA5NjcwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#1F2937": "https://images.unsplash.com/photo-1722926628555-252c1c0258bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjBkYXJrJTIwY3Jld25lY2slMjBzd2VhdHNoaXJ0fGVufDF8fHx8MTc2NjA5NjcwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1744472477016-e71d216d625e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjB3aGl0ZSUyMGNyZXduZWNrJTIwY2xhc3NpY3xlbnwxfHx8fDE3NjYwOTY3MDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1626200115283-4c0c73f0f4f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjBncmV5JTIwY3Jld25lY2slMjBtaW5pbWFsfGVufDF8fHx8MTc2NjA5NjcwNHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    category: "both",
    type: "hoodie",
    colors: ["#1F2937", "#FFFFFF", "#6B7280"],
  },
  {
    id: 306,
    name: "Damska bluza hoodie crop krótka",
    price: 119.99,
    oldPrice: 159.99,
    image: "https://images.unsplash.com/photo-1739001411548-1d2444241159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwY3JvcCUyMGhvb2RpZXxlbnwxfHx8fDE3NjYwOTY3MDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1739001411548-1d2444241159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwY3JvcCUyMGhvb2RpZXxlbnwxfHx8fDE3NjYwOTY3MDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1687275159801-d8e41303062e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdoaXRlJTIwY3JvcCUyMHN3ZWF0c2hpcnR8ZW58MXx8fHwxNzY2MDk2NzA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#EF4444": "https://images.unsplash.com/photo-1609146964809-5c35f3bcf60d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHJlZCUyMGNyb3AlMjBob29kaWV8ZW58MXx8fHwxNzY2MDk2NzA1fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L"],
    category: "women",
    type: "hoodie",
    isPromo: true,
    colors: ["#000000", "#FFFFFF", "#EF4444"],
  },
  {
    id: 307,
    name: "Męska bluza tech fleece premium",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1762575910569-46971cd69df3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGFjayUyMHRlY2glMjBmbGVlY2V8ZW58MXx8fHwxNzY2MDk2NzA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1762575910569-46971cd69df3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGFjayUyMHRlY2glMjBmbGVlY2V8ZW58MXx8fHwxNzY2MDk2NzA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#1F2937": "https://images.unsplash.com/photo-1647768617268-06697e8a91d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBkYXJrJTIwdGVjaCUyMGhvb2RpZXxlbnwxfHx8fDE3NjYwOTY3MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "hoodie",
    colors: ["#000000", "#1F2937"],
  },
  {
    id: 308,
    name: "Bluza kangurka z kieszeniami unisex",
    price: 144.99,
    image: "https://images.unsplash.com/photo-1634225036053-de4fe87e7bd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjBncmV5JTIwaG9vZGllJTIwcG9ja2V0fGVufDF8fHx8MTc2NjA5NjcwNnww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#6B7280": "https://images.unsplash.com/photo-1634225036053-de4fe87e7bd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjBncmV5JTIwaG9vZGllJTIwcG9ja2V0fGVufDF8fHx8MTc2NjA5NjcwNnww&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1649548110737-9b3a13024a66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjBibGFjayUyMGhvb2RpZSUyMGthbmd1cmthfGVufDF8fHx8MTc2NjA5NjcwN3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1617044263761-23580da3f886?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjB3aGl0ZSUyMGhvb2RpZSUyMGJhc2ljfGVufDF8fHx8MTc2NjA5NjcwN3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "#F59E0B": "https://images.unsplash.com/photo-1634225204516-bdc578feb5d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjBvcmFuZ2UlMjBob29kaWUlMjB2aWJyYW50fGVufDF8fHx8MTc2NjA5NjcxMXww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    category: "both",
    type: "hoodie",
    colors: ["#6B7280", "#000000", "#FFFFFF", "#F59E0B"],
  },
  {
    id: 309,
    name: "Damska bluza sportowa performance",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1739001411548-1d2444241159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwc3BvcnRzJTIwaG9vZGllfGVufDF8fHx8MTc2NjA5NjcxMXww&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1739001411548-1d2444241159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwc3BvcnRzJTIwaG9vZGllfGVufDF8fHx8MTc2NjA5NjcxMXww&ixlib=rb-4.1.0&q=80&w=1080",
      "#3B82F6": "https://images.unsplash.com/photo-1722620197153-eb2549909098?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsdWUlMjBhdGhsZXRpYyUyMGhvb2RpZXxlbnwxfHx8fDE3NjYwOTY3MTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#EF4444": "https://images.unsplash.com/photo-1711174496189-dd8f2d2389b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHJlZCUyMHBlcmZvcm1hbmNlJTIwaG9vZGllfGVufDF8fHx8MTc2NjA5NjcxMnww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "hoodie",
    isNew: true,
    colors: ["#000000", "#3B82F6", "#EF4444"],
  },
  {
    id: 310,
    name: "Męska bluza z logo embroidered",
    price: 174.99,
    oldPrice: 229.99,
    image: "https://images.unsplash.com/photo-1643216668075-d9d7442f7441?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBkYXJrJTIwZW1icm9pZGVyZWQlMjBob29kaWV8ZW58MXx8fHwxNzY2MDk2NzEyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#1F2937": "https://images.unsplash.com/photo-1643216668075-d9d7442f7441?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBkYXJrJTIwZW1icm9pZGVyZWQlMjBob29kaWV8ZW58MXx8fHwxNzY2MDk2NzEyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1639600280284-6ef3f0d67fe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB3aGl0ZSUyMGxvZ28lMjBob29kaWV8ZW58MXx8fHwxNzY2MDk2NzEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#000000": "https://images.unsplash.com/photo-1561827453-afc0a2a56a0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGFjayUyMGJyYW5kZWQlMjBzd2VhdHNoaXJ0fGVufDF8fHx8MTc2NjA5NjcxM3ww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "hoodie",
    isPromo: true,
    colors: ["#1F2937", "#FFFFFF", "#000000"],
  },
  {
    id: 311,
    name: "Bluza minimalist design bez logo",
    price: 134.99,
    image: "https://images.unsplash.com/photo-1544143040-bee49956d6cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjBiZWlnZSUyMG1pbmltYWxpc3QlMjBob29kaWV8ZW58MXx8fHwxNzY2MDk2NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#D4A574": "https://images.unsplash.com/photo-1544143040-bee49956d6cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjBiZWlnZSUyMG1pbmltYWxpc3QlMjBob29kaWV8ZW58MXx8fHwxNzY2MDk2NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1722926628555-252c1c0258bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjBncmV5JTIwbmV1dHJhbCUyMHN3ZWF0c2hpcnR8ZW58MXx8fHwxNzY2MDk2NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "#FFFFFF": "https://images.unsplash.com/photo-1731267776886-90f90af75eb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjB3aGl0ZSUyMHBsYWluJTIwaG9vZGllfGVufDF8fHx8MTc2NjA5NjcxNHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    category: "both",
    type: "hoodie",
    colors: ["#D4A574", "#6B7280", "#FFFFFF"],
  },
  {
    id: 312,
    name: "Damska bluza polarowa warm fleece",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1717674796911-c029aa7e73d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwd2FybSUyMGZsZWVjZXxlbnwxfHx8fDE3NjYwOTY3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    colorImages: {
      "#000000": "https://images.unsplash.com/photo-1717674796911-c029aa7e73d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJsYWNrJTIwd2FybSUyMGZsZWVjZXxlbnwxfHx8fDE3NjYwOTY3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#6B7280": "https://images.unsplash.com/photo-1674695644884-5250ab4ca5e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGdyZXklMjBwb2xhciUyMGhvb2RpZXxlbnwxfHx8fDE3NjYwOTY3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "#D4A574": "https://images.unsplash.com/photo-1544143040-bee49956d6cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjBiZWlnZSUyMG1pbmltYWxpc3QlMjBob29kaWV8ZW58MXx8fHwxNzY2MDk2NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "hoodie",
    colors: ["#000000", "#6B7280", "#D4A574"],
  },

  // OTHER CATEGORIES (pozostajemy przy istniejących)
  {
    id: 1,
    name: "Elegancka sukienka damska",
    price: 189.99,
    oldPrice: 249.99,
    image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRyZXNzfGVufDF8fHx8MTc2MTMwMDMwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    type: "dress",
    isPromo: true,
  },
  {
    id: 2,
    name: "Męska kurtka jeansowa",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1549237511-bbe6a0979d6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBqYWNrZXR8ZW58MXx8fHwxNzYxMjM1OTEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    type: "jacket",
    isNew: true,
  },
  {
    id: 6,
    name: "Damska bluzka elegancka",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1678637803384-947954f11c10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBlbGVnYW50fGVufDF8fHx8MTc2MTIzMDgzOHww&ixlib=rb-4.1.0&q=80&w=1080",
    sizes: ["XS", "S", "M", "L"],
    category: "women",
    type: "blouse",
    isNew: true,
  },
];

export default function CategoryPage({ title, description, category, onNavigate }: CategoryPageProps) {
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = allProducts.filter((product) => {
    if (category === "offer") return true;
    if (category === "women") return product.category === "women" || product.category === "both";
    if (category === "men") return product.category === "men" || product.category === "both";
    if (category === "pants") return product.type === "pants";
    if (category === "tshirts") return product.type === "tshirt";
    if (category === "hoodies") return product.type === "hoodie";
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl mb-2">{title}</h1>
        <p className="text-gray-600">{description}</p>
      </div>

      {/* Filters and sorting */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden"
        >
          <SlidersHorizontal className="h-4 w-4 mr-2" />
          Filtry
        </Button>

        <div className="hidden md:flex gap-4 flex-wrap">
          <Button variant={showFilters ? "default" : "outline"} onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Filtry
          </Button>
          <select className="px-4 py-2 border rounded-lg">
            <option>Wszystkie rozmiary</option>
            <option>XS</option>
            <option>S</option>
            <option>M</option>
            <option>L</option>
            <option>XL</option>
            <option>XXL</option>
          </select>
          <select className="px-4 py-2 border rounded-lg">
            <option>Wszystkie ceny</option>
            <option>0-100 zł</option>
            <option>100-200 zł</option>
            <option>200-300 zł</option>
            <option>300+ zł</option>
          </select>
        </div>

        <select className="px-4 py-2 border rounded-lg">
          <option>Sortuj: Polecane</option>
          <option>Cena: od najniższej</option>
          <option>Cena: od najwyższej</option>
          <option>Nazwa: A-Z</option>
          <option>Nowości</option>
        </select>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h3 className="mb-4">Filtry</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="mb-3">Kategoria</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span className="text-sm">Nowości</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span className="text-sm">Promocje</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span className="text-sm">Bestsellery</span>
                </label>
              </div>
            </div>
            <div>
              <h4 className="mb-3">Kolor</h4>
              <div className="flex gap-2 flex-wrap">
                <button className="w-8 h-8 rounded-full bg-black border-2 border-gray-300"></button>
                <button className="w-8 h-8 rounded-full bg-white border-2 border-gray-300"></button>
                <button className="w-8 h-8 rounded-full bg-gray-500 border-2 border-gray-300"></button>
                <button className="w-8 h-8 rounded-full bg-blue-500 border-2 border-gray-300"></button>
                <button className="w-8 h-8 rounded-full bg-red-500 border-2 border-gray-300"></button>
              </div>
            </div>
            <div>
              <h4 className="mb-3">Marka</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span className="text-sm">Premium Brand</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span className="text-sm">Fashion House</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span className="text-sm">Urban Style</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results info */}
      <div className="mb-6 text-gray-600">
        Znaleziono {filteredProducts.length} {filteredProducts.length === 1 ? "produkt" : "produktów"}
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} {...product} onBuyNow={() => window.location.href = '#checkout'} />
        ))}
      </div>

      {/* Load more */}
      {filteredProducts.length >= 12 && (
        <div className="mt-12 text-center">
          <Button variant="outline" className="px-12">
            Załaduj więcej produktów
          </Button>
        </div>
      )}
    </div>
  );
}
