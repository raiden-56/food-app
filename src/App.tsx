import { useEffect, useState } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import AOS from 'aos';
import 'aos/dist/aos.css';
import theme from './theme';
import { store } from './store';
import { Provider } from 'react-redux';
import TopBar from './components/Layout/TopBar';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import HeroSection from './components/Sections/HeroSection';
import MarqueeSection from './components/Sections/MarqueeSection';
import CategorySection from './components/Sections/CategorySection';
import AboutSection from './components/Sections/AboutSection';
import MenuSection from './components/Menu/MenuSection';
import SpecialOffer from './components/Sections/SpecialOffer';
import GallerySection from './components/Sections/GallerySection';
import HistorySection from './components/Sections/HistorySection';
import ChefsSection from './components/Sections/ChefsSection';
import HoursSection from './components/Sections/HoursSection';
import TestimonialsSection from './components/Sections/TestimonialsSection';
import ReservationSection from './components/Sections/ReservationSection';
import BlogSection from './components/Sections/BlogSection';
import NewsletterSection from './components/Sections/NewsletterSection';
import ContactSection from './components/Sections/ContactSection';
import SearchOverlay from './components/Search/SearchOverlay';
import MenuDetailModal from './components/Menu/MenuDetailModal';
import GalleryPopup from './components/Gallery/GalleryPopup';
import BackToTop from './components/UI/BackToTop';

function App() {
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    AOS.init({ duration: 680, once: true, offset: 55 });
  }, []);

  const handleFilterFromSearch = (cat: string) => {
    setActiveFilter(cat);
  };

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <TopBar />
        <Navbar />
        <HeroSection />
        <MarqueeSection />
        <CategorySection activeFilter={activeFilter} onFilter={handleFilterFromSearch} />
        <AboutSection />
        <MenuSection activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
        <SpecialOffer />
        <GallerySection />
        <HistorySection />
        <ChefsSection />
        <HoursSection />
        <TestimonialsSection />
        <ReservationSection />
        <BlogSection />
        <NewsletterSection />
        <ContactSection />
        <Footer />
        <BackToTop />
        <SearchOverlay onFilterCategory={handleFilterFromSearch} />
        <MenuDetailModal />
        <GalleryPopup />
      </ThemeProvider>
    </Provider>
  );
}

export default App;
