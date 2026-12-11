import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { ToastProvider } from '@/context/ToastContext';
import { Navbar } from '@/components/Navbar/Navbar';
import { Footer } from '@/components/Footer/Footer';
import { BackToTop } from '@/components/common/BackToTop';
import { HomePage } from '@/pages/Home/HomePage';
import { PlantsPage } from '@/pages/Plants/PlantsPage';
import { PlantDetailsPage } from '@/pages/PlantDetails/PlantDetailsPage';
import { CartPage } from '@/pages/Cart/CartPage';
import { AboutPage } from '@/pages/About/AboutPage';
import { ServicesPage } from '@/pages/Services/ServicesPage';
import { ProjectsPage } from '@/pages/Projects/ProjectsPage';
import { ProjectDetailsPage } from '@/pages/ProjectDetails/ProjectDetailsPage';
import { ClientsPage } from '@/pages/Clients/ClientsPage';
import { GreenGiftingPage } from '@/pages/GreenGifting/GreenGiftingPage';
import { GardenIdeasPage } from '@/pages/GardenIdeas/GardenIdeasPage';
import { ContactPage } from '@/pages/Contact/ContactPage';
import { NotFoundPage } from '@/pages/NotFound/NotFoundPage';

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <WishlistProvider>
          <CartProvider>
            <ScrollToTopOnRoute />
            <div className="flex min-h-screen flex-col bg-[#F8F5EE] text-[#1C2621]">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/plants" element={<PlantsPage />} />
                  <Route path="/plants/:slug" element={<PlantDetailsPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
                  <Route path="/clients" element={<ClientsPage />} />
                  <Route path="/green-gifting" element={<GreenGiftingPage />} />
                  <Route path="/garden-ideas" element={<GardenIdeasPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </main>
              <Footer />
              <BackToTop />
            </div>
          </CartProvider>
        </WishlistProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
