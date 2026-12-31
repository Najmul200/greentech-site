import { useEffect, useMemo, useRef, useState } from 'react';
import { useSiteContent } from '../data/SiteContentContext';

export default function HeroSlider({ products = [] }) {
  const { slides: siteSlides } = useSiteContent();
  const slides = useMemo(() => [
    ...siteSlides,
    ...products.filter((product) => product.showInSlider && product.isVisible).map((product) => ({
      key: `product-${product.id}`,
      src: product.img,
      alt: `${product.name} by A GreenTech Solution`,
      eyebrow: product.cat.toUpperCase(),
      title: product.name,
      description: product.desc,
      action: 'View product',
      href: `/products/${product.id}?from=%2F`,
    })),
  ], [products, siteSlides]);
  const [i, setI] = useState(0);
  const pointerStart = useRef(null);
  const stageRef = useRef(null);
  const [waterInView, setWaterInView] = useState(false);

  useEffect(() => {
    setI((current) => Math.min(current, Math.max(0, slides.length - 1)));
  }, [slides.length]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setI((current) => (current + 1) % slides.length), 3800);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    if (!('IntersectionObserver' in window)) {
      setWaterInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setWaterInView(entry.isIntersecting), { threshold: 0.08 });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const go = (direction) => setI((current) => (current + direction + slides.length) % slides.length);
  const handlePointerDown = (event) => {
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
    if (event.target instanceof Element && event.target.closest('a, button')) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };
  const handlePointerUp = (event) => {
    if (!pointerStart.current) return;
    const deltaX = event.clientX - pointerStart.current.x;
    const deltaY = event.clientY - pointerStart.current.y;
    pointerStart.current = null;
    if (Math.abs(deltaX) >= 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) go(deltaX < 0 ? 1 : -1);
  };
  const clearPointerStart = () => { pointerStart.current = null; };

  if (!slides.length) return null;

  return (
    <section id="home" aria-label="Featured products" className="hero-slider-shell relative w-full overflow-hidden px-1.5 py-3 sm:px-2 sm:py-4">
      <div
        ref={stageRef}
        className="hero-slider-stage relative h-[clamp(300px,38vw,540px)] w-full touch-pan-y overflow-hidden rounded-2xl [perspective:1200px] max-sm:h-[clamp(280px,88vw,360px)]"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={clearPointerStart}
      >
        <div className={`hero-water-layer${waterInView ? ' is-active' : ''}`} aria-hidden="true" />
        {slides.map((slide, index) => {
          let offset = (index - i + slides.length) % slides.length;
          if (offset > slides.length / 2) offset -= slides.length;
          const active = offset === 0;
          const visible = Math.abs(offset) <= 1;
          const scale = active ? 1 : 0.78;
          const angle = active ? 0 : offset * -17;

          return (
            <button
              key={slide.key || slide.src}
              type="button"
              onClick={() => setI(index)}
              aria-label={active ? `Current slide: ${slide.title}` : `Show slide: ${slide.title}`}
              aria-current={active ? 'true' : undefined}
              aria-hidden={!visible}
              tabIndex={visible ? 0 : -1}
              className="hero-slider-photo hero-coverflow-card absolute left-1/2 top-1/2 z-0 rounded-xl p-0 shadow-[0_22px_55px_rgba(0,0,0,0.25)] transition-[transform,opacity,box-shadow] duration-300 ease-out"
              style={{
                '--slide-shift': `${offset * 100}%`,
                '--slide-shift-mobile': `${offset * 78}%`,
                '--slide-scale': scale,
                '--slide-angle': `${angle}deg`,
                zIndex: active ? 5 : visible ? 2 : 0,
                opacity: active ? 1 : visible ? 0.42 : 0,
                pointerEvents: visible ? 'auto' : 'none',
              }}
            >
              <img src={slide.src} alt="" aria-hidden="true" loading={index === 0 ? 'eager' : 'lazy'} className="hero-slide-backdrop" draggable="false" />
              <img src={slide.src} alt={slide.alt} loading={index === 0 ? 'eager' : 'lazy'} className="hero-slide-image" draggable="false" />
            </button>
          );
        })}

        <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="absolute left-[3%] top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-slate-950/65 text-white shadow-md backdrop-blur-sm transition duration-300 hover:scale-105 hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-sm:h-10 max-sm:w-10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next slide" className="absolute right-[3%] top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-slate-950/65 text-white shadow-md backdrop-blur-sm transition duration-300 hover:scale-105 hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-sm:h-10 max-sm:w-10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </button>

        <div className="pointer-events-none absolute bottom-[5%] left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 sm:gap-2">
          {slides.map((slide, index) => (
            <button key={slide.key || slide.src} type="button" onClick={() => setI(index)} aria-label={`Go to slide ${index + 1}`} aria-current={index === i ? 'true' : undefined} className="pointer-events-auto inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white">
              <span className={`h-2 w-2 rounded-full transition-all duration-500 ${index === i ? 'w-6 bg-white' : 'bg-white/70 hover:bg-white'}`} aria-hidden="true" />
            </button>
          ))}
        </div>
        <p className="absolute bottom-[5%] right-[2%] z-20 text-xs font-semibold tabular-nums text-white drop-shadow sm:text-sm" aria-live="polite">
          {String(i + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </p>
      </div>
      <ul className="hero-trust-strip" aria-label="GreenTech product and support highlights">
        <li><span className="hero-trust-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="5" width="14" height="14" rx="2" /><path strokeLinecap="round" d="M9 2.5v2.5m6-2.5v2.5M9 19v2.5m6-2.5v2.5M2.5 9H5m-2.5 6H5M19 9h2.5M19 15h2.5M9 9h6v6H9z" /></svg></span><span>Smart control</span></li>
        <li><span className="hero-trust-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3 19 6v5c0 4.7-2.9 8-7 10-4.1-2-7-5.3-7-10V6l7-3Z" /><path strokeLinecap="round" strokeLinejoin="round" d="m8.8 12 2.1 2.1 4.4-4.5" /></svg></span><span>100% aging tested</span></li>
        <li><span className="hero-trust-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4 20l1.2-4.5A7.5 7.5 0 1 1 20 11.5Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M9 9.2c.3 1.8 1.8 3.3 3.6 3.7" /></svg></span><span>24/7 WhatsApp support</span></li>
      </ul>
    </section>
  );
}
