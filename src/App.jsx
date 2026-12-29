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
import { SiteContentContext } from './data/SiteContentContext';
import { DEFAULT_SITE_CONTENT, explainSiteError, fetchSiteContent } from './lib/siteContent';
import AboutUs from "./components/AboutUs";
import Admin from './components/Admin';
import { explainProductError, fetchProductById, fetchProducts } from './lib/products';

const readLocation = () => `${window.location.pathname}${window.location.search}${window.location.hash}`;

export default function App() {
  const [currentLocation, setCurrentLocation] = useState(readLocation);
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productsError, setProductsError] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedProductLoading, setSelectedProductLoading] = useState(false);
  const [selectedProductError, setSelectedProductError] = useState('');
  const [siteContent, setSiteContent] = useState(DEFAULT_SITE_CONTENT);
  const [siteContentLoading, setSiteContentLoading] = useState(true);
  const [siteContentError, setSiteContentError] = useState('');
  const route = new URL(currentLocation, window.location.origin);
  const path = route.pathname.replace(/\/+$/, '') || '/';
  const queryCategory = route.searchParams.get('category');
  const requestedGroup = route.searchParams.get('group') || '';
  const knownCategories = new Set(['All', ...siteContent.categories.map((category) => category.name), ...CATEGORIES]);
  const requestedCategory = knownCategories.has(queryCategory) ? queryCategory : 'All';
  const isProductsPage = path === '/products';
  const productDetailsMatch = path.match(/^\/products\/(\d+)$/);

  useEffect(() => {
    let active = true;
    fetchSiteContent().then((content) => {
      if (active) {
        setSiteContent(content);
        setSiteContentError('');
      }
    }).catch((error) => {
      if (active) setSiteContentError(explainSiteError(error));
    }).finally(() => {
      if (active) setSiteContentLoading(false);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (path !== '/' && !isProductsPage) return undefined;
    let active = true;
    const category = isProductsPage && requestedCategory !== 'All' ? requestedCategory : undefined;
    const cardGroup = category ? requestedGroup : undefined;
    setProductsLoading(true);
    setProductsError('');
    fetchProducts({ category, cardGroup }).then((rows) => {
      if (active) setProducts(rows);
    }).catch((error) => {
      if (active) setProductsError(explainProductError(error));
    }).finally(() => {
      if (active) setProductsLoading(false);
    });
    return () => { active = false; };
  }, [path, requestedCategory, requestedGroup]);

  useEffect(() => {
    if (!productDetailsMatch) {
      setSelectedProduct(null);
      setSelectedProductLoading(false);
      setSelectedProductError('');
      return undefined;
    }

    let active = true;
    const listedProduct = products.find((item) => String(item.id) === productDetailsMatch[1]);
    if (listedProduct) {
      setSelectedProduct(listedProduct);
      setSelectedProductLoading(false);
      setSelectedProductError('');
      return () => { active = false; };
    }

    setSelectedProduct(null);
    setSelectedProductLoading(true);
    setSelectedProductError('');
    fetchProductById(productDetailsMatch[1]).then((product) => {
      if (active) setSelectedProduct(product);
    }).catch((error) => {
      if (active) setSelectedProductError(explainProductError(error));
    }).finally(() => {
      if (active) setSelectedProductLoading(false);
    });
    return () => { active = false; };
  }, [path]);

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
  }, [currentLocation, products, selectedProduct]);

  if (path === '/admin') return <Admin />;

  return (
    <SiteContentContext.Provider value={siteContent}>
    <div className={path === '/' ? 'home-page flex min-h-screen flex-col' : 'flex min-h-screen flex-col'}>
      <Seo />
      <Header />
      <main className="flex-1">
        {siteContentLoading && <p className="sr-only" role="status">Loading website content…</p>}
        {siteContentError && <p className="mx-auto mt-3 max-w-7xl px-4 text-sm text-amber-800" role="status">Showing the saved site defaults because Supabase content could not load: {siteContentError}</p>}
        {path === '/' && (
          <>
            <HeroSlider products={products} />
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
              <ProductCenter selectedCategory={requestedCategory} selectedGroup={requestedGroup} products={products} loading={productsLoading} error={productsError} />
            )}
          </>
        )}
        {productDetailsMatch && <ProductDetails key={productDetailsMatch[1]} productId={productDetailsMatch[1]} product={selectedProduct} loading={selectedProductLoading} error={selectedProductError} />}
      {path === '/about' && <AboutUs />}
        {path === '/contact' && <Contact />}
      </main>
      <Footer />
    </div>
    </SiteContentContext.Provider>
  );
}
