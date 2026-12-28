import { useState } from 'react';
import { PRODUCTS, SITE } from '../data/siteData';

const PRODUCT_IMAGE_VIEWS = [
  { key: 'full', label: 'Full product image', position: '50% 50%', zoom: 1, fit: 'contain' },
  { key: 'charger', label: 'Charger close-up', position: '50% 32%', zoom: 1.5, fit: 'cover' },
  { key: 'label', label: 'Product label close-up', position: '50% 70%', zoom: 1.65, fit: 'cover' },
  { key: 'cable', label: 'Cable and side close-up', position: '82% 55%', zoom: 1.6, fit: 'cover' },
];

const CHARGER_MODELS = [
  { model: '48V3A', power: '200W', size: '168mm*78mm*57mm', voltage: 'DC 48 - 58.8V', current: 'DC 3.0±0.2A' },
  { model: '48V4A', power: '280W', size: '170mm*90mm*67mm', voltage: 'DC 48V-58.8V', current: 'DC 4.0±0.2A' },
  { model: '60V3A', power: '250W', size: '168mm*78mm*57mm', voltage: 'DC 60V-73.8V', current: 'DC 3.0±0.2A' },
  { model: '60V4A', power: '330W', size: '177mm*90mm*67mm', voltage: 'DC 60V-73.8V', current: 'DC 4.0±0.2A' },
  { model: '72V3A', power: '300W', size: '168mm*78mm*57mm', voltage: 'DC 72V-58.8V', current: 'DC 3.0±0.2A' },
  { model: '72V4A', power: '400W', size: '177mm*90mm*67mm', voltage: 'DC 72V-88.8V', current: 'DC 4.0±0.2A' },
];

const CHARGER_CATEGORIES = new Set([
  'Dry Battery Chargers',
  'Chargers',
  'Lithium Chargers',
  '12V Chargers',
  'Digital Display Chargers',
]);

export default function ProductDetails({ productId }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const product = PRODUCTS.find((item) => item.id === Number(productId));
  const requestedReturn = new URLSearchParams(window.location.search).get('from');
  const returnTo = requestedReturn?.startsWith('/') && !requestedReturn.startsWith('//')
    ? requestedReturn
    : '/products';

  if (!product) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Product not found</h1>
        <a href={returnTo} className="mt-5 inline-block font-semibold text-blue-700 hover:underline">
          Back to products
        </a>
      </section>
    );
  }

  const activeView = PRODUCT_IMAGE_VIEWS[selectedImage] || PRODUCT_IMAGE_VIEWS[0];
  const hasChargerSpecifications = CHARGER_CATEGORIES.has(product.cat);
  const whatsappPhone = SITE.phone.replace(/\D/g, '');
  const whatsappMessage = `Hello, I am interested in ${product.name} (${product.cat}). Please share the price and more details.`;
  const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="section-shell max-w-6xl">
        <a href={returnTo} className="reveal inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-x-0.5 hover:border-emerald-300 hover:text-emerald-700">
          &larr; Back to products
        </a>

        <div className="surface-card reveal mx-auto mt-6 max-w-5xl p-3 sm:p-5 lg:p-6">
          <div className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,1fr)_88px] md:gap-4">
            <div className="flex aspect-[4/3] min-w-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-[radial-gradient(circle_at_center,#f8fafc_0%,#fff_72%)] p-3 sm:p-8">
              <img
                src={product.img}
                alt={`${product.name} - ${activeView.label}`}
                className="h-full w-full transition-transform duration-300 ease-out"
                style={{ objectFit: activeView.fit, objectPosition: activeView.position, transform: `scale(${activeView.zoom})` }}
              />
            </div>

            <div className="flex max-w-full gap-2 overflow-x-auto pb-1 md:max-h-[32rem] md:flex-col md:gap-3 md:overflow-x-hidden md:overflow-y-auto md:pb-0">
              {PRODUCT_IMAGE_VIEWS.map((view, index) => (
                <button
                  key={view.key}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  aria-label={`Show ${product.name}: ${view.label}`}
                  aria-pressed={selectedImage === index}
                  className={`flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border-2 bg-white p-1.5 transition md:h-20 md:w-20 md:p-2 ${
                    selectedImage === index ? 'border-emerald-600 shadow-[0_8px_20px_rgba(5,150,105,0.16)]' : 'border-slate-200 hover:border-emerald-300'
                  }`}
                >
                  <img
                    src={product.img}
                    alt=""
                    className="h-full w-full"
                    style={{ objectFit: view.fit, objectPosition: view.position, transform: `scale(${view.zoom})` }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 min-w-0 border-t border-slate-200 pt-5 sm:mt-6 sm:pt-6">
            <p className="inline-flex rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-700">
              {product.cat}
            </p>
            <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">{product.name}</h1>
            <h2 className="mt-6 text-sm font-bold uppercase tracking-wider text-slate-500">Product details</h2>
            {product.details ? (
              <div className="mt-4 grid gap-3">
                <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 transition-colors duration-200 hover:border-emerald-200 hover:bg-white">
                  <p className="mb-3 text-sm font-extrabold text-slate-900">Battery Specifications</p>
                  <dl className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2 sm:text-sm">
                    {product.details.map(([label, value]) => (
                      <div key={label} className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5">
                        <dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">{label}</dt>
                        <dd className="mt-1 font-bold text-slate-700">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </div>
            ) : hasChargerSpecifications ? (
              <div className="mt-4 grid gap-3">
                {CHARGER_MODELS.map((item) => (
                  <article key={item.model} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 transition-colors duration-200 hover:border-emerald-200 hover:bg-white">
                    <p className="mb-3 text-sm font-extrabold text-slate-900">Hongjian Charger</p>
                    <dl className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2 sm:text-sm">
                      <div className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5"><dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Product model</dt><dd className="mt-1 font-bold text-slate-700">{item.model}</dd></div>
                      <div className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5"><dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Input power</dt><dd className="mt-1 font-bold text-slate-700">{item.power}</dd></div>
                      <div className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5"><dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Input voltage</dt><dd className="mt-1 font-bold text-slate-700">220V ~ 50HZ</dd></div>
                      <div className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5"><dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Product size</dt><dd className="mt-1 font-bold text-slate-700">{item.size}</dd></div>
                      <div className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5"><dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Output voltage</dt><dd className="mt-1 font-bold text-slate-700">{item.voltage}</dd></div>
                      <div className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5"><dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Output current</dt><dd className="mt-1 font-bold text-slate-700">{item.current}</dd></div>
                    </dl>
                  </article>
                ))}
              </div>
            ) : (
              <article className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
                <h3 className="mb-3 text-sm font-extrabold text-slate-900">{product.name}</h3>
                <dl className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2 sm:text-sm">
                  <div className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5">
                    <dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Product name</dt>
                    <dd className="mt-1 font-bold text-slate-700">{product.name}</dd>
                  </div>
                  <div className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5">
                    <dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Category</dt>
                    <dd className="mt-1 font-bold text-slate-700">{product.cat}</dd>
                  </div>
                  <div className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 sm:col-span-2">
                    <dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Product description</dt>
                    <dd className="mt-1 font-bold leading-5 text-slate-700">{product.desc}</dd>
                  </div>
                </dl>
              </article>
            )}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-8 py-3.5 font-extrabold text-white shadow-md transition-colors duration-200 hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:w-auto"
            >
              <span>BUY NOW</span>
              <span aria-hidden="true" className="buy-now-arrow text-lg leading-none">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
