import { useEffect, useState } from 'react';
import Seo from './components/Seo';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import ProductCategoryNav from './components/ProductCategoryNav';
import ChargerCategories from './components/ChargerCategories';
import BatteryCategories from './components/BatteryCategories';
import MotorControllerCategories from './components/MotorControllerCategories';
import LithiumAccessories from './components/LithiumAccessories';
import SolarInverterCategories from './components/SolarInverterCategories';
import ProductCenter from './components/ProductCenter';
import ProductDetails from './components/ProductDetails';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { CATEGORIES } from './data/siteData';
import AboutUs from "./components/AboutUs";
import Admin from './components/Admin';

const readLocation = () => `${window.location.pathname}${window.location.search}${window.location.hash}`;

export default function App() {
  const [currentLocation, setCurrentLocation] = useState(readLocation);
  const route = new URL(currentLocation, window.location.origin);
  const path = route.pathname.replace(/\/+$/, '') || '/';
  const queryCategory = route.searchParams.get('category');
  const requestedCategory = CATEGORIES.includes(queryCategory) ? queryCategory : 'All';
  const isProductsPage = path === '/products';
  const productDetailsMatch = path.match(/^\/products\/(\d+)$/);

  const navigate = (destination, { replace = false } = {}) => {
    const nextUrl = new URL(destination, window.location.origin);
    const nextLocation = `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`;
    window.history[replace ? 'replaceState' : 'pushState']({}, '', nextLocation);
    setCurrentLocation(nextLocation);
  };

  useEffect(() => {
    const onPopState = () => setCurrentLocation(readLocation());
    const onDocumentClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest('a[href]');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname && destination.search === window.location.search) return;

      event.preventDefault();
      navigate(`${destination.pathname}${destination.search}${destination.hash}`);
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onDocumentClick);
    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onDocumentClick);
    };
  }, []);

  useEffect(() => {
    if (route.hash) {
      window.setTimeout(() => document.getElementById(decodeURIComponent(route.hash.slice(1)))?.scrollIntoView(), 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentLocation]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [currentLocation]);

  if (path === '/admin') return <Admin />;

  return (
    <div className={path === '/' ? 'home-page flex min-h-screen flex-col' : 'flex min-h-screen flex-col'}>
      <Seo />
      <Header />
      <main className="flex-1">
        {path === '/' && (
          <>
            <HeroSlider />
            <ChargerCategories />
            <BatteryCategories />
            <MotorControllerCategories />
            <LithiumAccessories />
            <SolarInverterCategories />
          </>
        )}
        {isProductsPage && (
          <>
            {requestedCategory === 'All' ? (
              <>
                <ProductCategoryNav />
                <ChargerCategories />
                <BatteryCategories />
                <MotorControllerCategories />
                <LithiumAccessories />
                <SolarInverterCategories />
              </>
            ) : (
              <ProductCenter selectedCategory={requestedCategory} />
            )}
          </>
        )}
        {productDetailsMatch && <ProductDetails key={productDetailsMatch[1]} productId={productDetailsMatch[1]} />}
      {path === '/about' && <AboutUs />}
        {path === '/contact' && <Contact />}
      </main>
      <Footer />
    </div>
  );
}
