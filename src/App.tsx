import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./components/pages/HomePage";
import AboutPage from "./components/pages/AboutPage";
import ContactPage from "./components/pages/ContactPage";
import PromotionsPage from "./components/pages/PromotionsPage";
import RegulationsPage from "./components/pages/RegulationsPage";
import CategoryPage from "./components/pages/CategoryPageUpdated"; // CHANGED: use unique images version
import CheckoutPage from "./components/pages/CheckoutPage";
import CartPage from "./components/pages/CartPage";
import BrandsPage from "./components/pages/BrandsPage";
import BrandLandingPage from "./components/pages/BrandLandingPageNew"; // CHANGED: use new brand landing
import BrandProductsPage from "./components/pages/BrandProductsPage";
import ProductDetailPage from "./components/pages/ProductDetailPage";
import ProfilePage from "./components/pages/ProfilePage";
import { CartProvider } from "./lib/cart-context";
import DemoCartInitializer from "./components/DemoCartInitializer";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const handleNavigate = (page: string) => {
    // Smooth transition for profile page
    if (page === "profile" || page === "profil" || page === "konto") {
      const main = document.querySelector("main");
      if (main) {
        main.style.opacity = "0";
        setTimeout(() => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: "smooth" });
          setTimeout(() => {
            if (main) main.style.opacity = "1";
          }, 50);
        }, 150);
        return;
      }
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    // Check for product detail pages
    if (currentPage.startsWith("product-")) {
      const productId = parseInt(currentPage.replace("product-", ""), 10);
      return <ProductDetailPage productId={productId} onNavigate={handleNavigate} />;
    }
    
    // Check for brand pages - simple products page
    if (currentPage.startsWith("brand-")) {
      const brandId = currentPage.replace("brand-", "");
      return <BrandProductsPage brandId={brandId} onNavigate={handleNavigate} />;
    }

    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;
      case "about":
        return <AboutPage />;
      case "contact":
        return <ContactPage />;
      case "promotions":
        return <PromotionsPage />;
      case "regulations":
        return <RegulationsPage />;
      case "cart":
        return <CartPage onNavigate={handleNavigate} />;
      case "checkout":
        return <CheckoutPage />;
      case "brands":
        return <BrandsPage onNavigate={handleNavigate} />;
      case "offer":
        return (
          <CategoryPage
            title="Nasza oferta"
            description="Przeglądaj całą naszą kolekcję odzieży dla kobiet i mężczyzn"
            category="offer"
          />
        );
      case "pants":
        return (
          <CategoryPage
            title="Spodnie"
            description="Odkryj naszą kolekcję spodni dla kobiet i mężczyzn"
            category="pants"
          />
        );
      case "tshirts":
        return (
          <CategoryPage
            title="Koszulki"
            description="Wybierz spośród szerokiej gamy koszulek i t-shirtów"
            category="tshirts"
          />
        );
      case "hoodies":
        return (
          <CategoryPage
            title="Bluzy"
            description="Komfortowe i stylowe bluzy na każdą okazję"
            category="hoodies"
          />
        );
      case "women":
        return (
          <CategoryPage
            title="Ubrania dla kobiet"
            description="Elegancka i nowoczesna moda damska"
            category="women"
          />
        );
      case "men":
        return (
          <CategoryPage
            title="Ubrania dla mężczyzn"
            description="Stylowa odzież męska na każdą okazję"
            category="men"
          />
        );
      case "profile":
      case "profil":
      case "konto":
        return <ProfilePage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <CartProvider>
      <DemoCartInitializer />
      <div className="min-h-screen flex flex-col">
        <Header onNavigate={handleNavigate} currentPage={currentPage} />
        <main className="flex-1 transition-opacity duration-300">
          {renderPage()}
        </main>
        <Footer onNavigate={handleNavigate} />
      </div>
      <Toaster />
    </CartProvider>
  );
}