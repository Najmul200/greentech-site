import { useState } from 'react';
import { useSiteContent } from '../data/SiteContentContext';

const PRODUCT_IMAGE_VIEWS = [
  { key: 'full', label: 'Full product image', position: '50% 50%', zoom: 1, fit: 'contain' },
  { key: 'charger', label: 'Charger close-up', position: '50% 32%', zoom: 1.5, fit: 'cover' },
  { key: 'label', label: 'Product label close-up', position: '50% 70%', zoom: 1.65, fit: 'cover' },
  { key: 'cable', label: 'Cable and side close-up', position: '82% 55%', zoom: 1.6, fit: 'cover' },
];

export default function ProductDetails({ productId, product, loading, error }) {
  const { settings: SITE } = useSiteContent();
  const [selectedImage, setSelectedImage] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const requestedReturn = new URLSearchParams(window.location.search).get('from');
  const returnTo = requestedReturn?.startsWith('/') && !requestedReturn.startsWith('//') ? requestedReturn : '/products';

  if (loading || (!product && !error)) {
    return <section className="mx-auto max-w-5xl px-4 py-20 text-center"><p className="text-sm font-semibold text-slate-600" role="status">Loading product…</p></section>;
  }

  if (error || !product) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">{error ? 'Unable to load this product' : 'Product not found'}</h1>
        {error && <p className="mt-3 text-sm text-red-700" role="alert">{error}</p>}
        <a href={returnTo} className="mt-5 inline-block font-semibold text-blue-700 hover:underline">Back to products</a>
      </section>
    );
  }

  const activeView = PRODUCT_IMAGE_VIEWS[selectedImage] || PRODUCT_IMAGE_VIEWS[0];
  const whatsappPhone = SITE.phone.replace(/\D/g, '');
  const whatsappMessage = `Hello, I am interested in ${product.name} (${product.cat}). Please share the price and more details.`;
  const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`;
  const specificationGroups = product.details.reduce((groups, row) => {
    const title = row.group || 'Specifications';
    if (!groups[title]) groups[title] = [];
    groups[title].push(row);
    return groups;
  }, {});

  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="section-shell max-w-6xl">
        <a href={returnTo} className="reveal inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-x-0.5 hover:border-emerald-300 hover:text-emerald-700">&larr; Back to products</a>
        <div className="surface-card reveal mx-auto mt-6 max-w-5xl p-3 sm:p-5 lg:p-6">
          <div className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,1fr)_88px] md:gap-4">
            <div className="flex aspect-[4/3] min-w-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-[radial-gradient(circle_at_center,#f8fafc_0%,#fff_72%)] p-3 sm:p-8">
              {product.img && !imageFailed
                ? <img src={product.img} alt={`${product.name} - ${activeView.label}`} onError={() => setImageFailed(true)} className="h-full w-full transition-transform duration-300 ease-out" style={{ objectFit: activeView.fit, objectPosition: activeView.position, transform: `scale(${activeView.zoom})` }} />
                : <div className="max-w-sm px-4 text-center text-sm leading-6 text-slate-500" role="img" aria-label={`${product.name} image unavailable`}>{product.imageError || 'Product image is not available right now.'}</div>}
            </div>
            {product.img && !imageFailed && <div className="flex max-w-full gap-2 overflow-x-auto pb-1 md:max-h-[32rem] md:flex-col md:gap-3 md:overflow-x-hidden md:overflow-y-auto md:pb-0">
              {PRODUCT_IMAGE_VIEWS.map((view, index) => (
                <button key={view.key} type="button" onClick={() => setSelectedImage(index)} aria-label={`Show ${product.name}: ${view.label}`} aria-pressed={selectedImage === index} className={`flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border-2 bg-white p-1.5 transition md:h-20 md:w-20 md:p-2 ${selectedImage === index ? 'border-emerald-600 shadow-[0_8px_20px_rgba(5,150,105,0.16)]' : 'border-slate-200 hover:border-emerald-300'}`}>
                  <img src={product.img} alt="" className="h-full w-full" style={{ objectFit: view.fit, objectPosition: view.position, transform: `scale(${view.zoom})` }} />
                </button>
              ))}
            </div>}
          </div>
          <div className="mt-5 min-w-0 border-t border-slate-200 pt-5 sm:mt-6 sm:pt-6">
            <p className="inline-flex rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-700">{product.cat}</p>
            <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">{product.name}</h1>
            <h2 className="mt-6 text-sm font-bold uppercase tracking-wider text-slate-500">Product details</h2>
            {product.desc && <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"><h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Description</h3><p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">{product.desc}</p></div>}
            {Object.entries(specificationGroups).length > 0 ? (
              <div className="mt-4 grid gap-3">
                {Object.entries(specificationGroups).map(([group, rows]) => (
                  <article key={group} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 transition-colors duration-200 hover:border-emerald-200 hover:bg-white">
                    <p className="mb-3 text-sm font-extrabold text-slate-900">{group}</p>
                    <dl className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2 sm:text-sm">
                      {rows.map((row, index) => <div key={`${row.label}-${index}`} className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5"><dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">{row.label}</dt><dd className="mt-1 font-bold text-slate-700">{row.value}</dd></div>)}
                    </dl>
                  </article>
                ))}
              </div>
            ) : (
              <article className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
                <h3 className="mb-3 text-sm font-extrabold text-slate-900">{product.name}</h3>
                <dl className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2 sm:text-sm"><div className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5"><dt className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Category</dt><dd className="mt-1 font-bold text-slate-700">{product.cat}</dd></div></dl>
              </article>
            )}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-8 py-3.5 font-extrabold text-white shadow-md transition-colors duration-200 hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:w-auto">
              <span>BUY NOW</span><span aria-hidden="true" className="buy-now-arrow text-lg leading-none">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
