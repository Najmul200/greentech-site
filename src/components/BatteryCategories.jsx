import ProductCardActions from './ProductCardActions';

const BATTERY_CATEGORIES = [
  {
    name: 'Scooty Battery',
    category: 'Batteries',
    image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (1).jfif',
    alt: 'Scooty battery',
    description: 'Reliable power solutions for everyday electric scooters.',
  },
  {
    name: 'Easy Bike Battery',
    category: 'Batteries',
    image: '/images/Gemini_Generated_Image_ys9844ys9844ys98.jfif',
    alt: 'Easy bike battery',
    description: 'High-capacity batteries designed for dependable long rides.',
  },
  {
    name: 'Misuk Battery',
    category: 'Batteries',
    image: '/images/Gemini_Generated_Image_sizvaasizvaasizv.jfif',
    alt: 'Misuk battery',
    description: 'Stable performance and lasting backup for daily use.',
  },
  {
    name: 'IPS Battery',
    category: 'Batteries',
    image: '/images/Gemini_Generated_Image_o7metvo7metvo7me.jfif',
    alt: 'IPS battery',
    description: 'Strong, efficient backup power for home and office systems.',
  },
];

export default function BatteryCategories() {
  return (
    <section
      id="batteries"
      aria-labelledby="batteries-title"
      className="battery-section-bg overflow-hidden py-8"
    >
      <div className="section-shell wide-section-shell reveal">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 4V2.8h6V4" />
                <rect x="5.5" y="4.5" width="13" height="17" rx="2.2" />
                <rect x="8" y="7.2" width="8" height="11.5" rx="1" fill="currentColor" opacity=".14" stroke="none" />
                <path d="m13 8.8-3 4.1h2.2l-.4 3.1 3.2-4.4h-2.2l.2-2.8Z" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <div>
              <p className="section-eyebrow mb-1">Reliable energy solutions</p>
              <h2 id="batteries-title" className="section-heading text-[32px] sm:text-[38px]">Batteries</h2>
            </div>
          </div>
          <a
            href="/contact"
            className="mb-1 hidden min-h-11 items-center gap-2 rounded-full border-2 border-emerald-600 px-5 text-sm font-extrabold text-emerald-800 transition-colors hover:bg-emerald-50 sm:inline-flex"
          >
            Request battery support <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <ul className="category-card-grid category-card-grid--four mt-5">
          {BATTERY_CATEGORIES.map((item, index) => (
            <li
              key={item.name}
              style={{ transitionDelay: `${index * 90}ms` }}
              className="reveal"
            >
              <article className="product-category-card group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)]">
                <a href={`/products?category=${encodeURIComponent(item.category)}`} aria-label={`Browse ${item.name} models`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-700">
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-50">
                    <img src={item.image} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
                  </div>
                  <div className="h-16 border-t border-slate-100 px-3 pt-2 text-left">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700">Battery Series</p>
                    <h3 className="mt-1 line-clamp-1 text-base font-extrabold leading-tight text-slate-950">{item.name}</h3>
                  </div>
                </a>
                <div className="mt-auto px-3 pb-3">
                  <ProductCardActions viewHref={`/products?category=${encodeURIComponent(item.category)}`} productName={item.name} category={item.category} />
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-8 text-center sm:hidden">
          <a
            href="/contact"
            className="inline-flex w-full justify-center rounded-lg bg-emerald-700 px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-emerald-900/10 transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-800"
          >
            Request battery support <span className="ml-2" aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
