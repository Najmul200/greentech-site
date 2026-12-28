import ProductCardActions from './ProductCardActions';

const LITHIUM_ACCESSORIES = [
  {
    name: 'Cell',
    category: 'Lithium Accessories',
    image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (1).jfif',
    alt: 'Lithium battery cell accessory',
    description: 'Lithium cells for battery pack assembly and replacement needs.',
  },
  {
    name: 'BMS',
    category: 'Lithium Accessories',
    image: '/images/Gemini_Generated_Image_ys9844ys9844ys98.jfif',
    alt: 'Battery management system accessory',
    description: 'Battery management systems for lithium battery applications.',
  },
  {
    name: 'Anderson',
    category: 'Lithium Accessories',
    image: '/images/Gemini_Generated_Image_sizvaasizvaasizv.jfif',
    alt: 'Anderson connector accessory',
    description: 'Anderson-style connectors for dependable battery connections.',
  },
  {
    name: 'JK Display',
    category: 'Lithium Accessories',
    image: '/images/Gemini_Generated_Image_o7metvo7metvo7me.jfif',
    alt: 'JK battery display accessory',
    description: 'Display accessories for viewing battery system information.',
  },
];

export default function LithiumAccessories() {
  return (
    <section
      id="lithium-accessories"
      aria-labelledby="lithium-accessories-title"
      className="battery-section-bg overflow-hidden py-8"
    >
      <div className="section-shell wide-section-shell reveal">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 3v4M16 3v4" />
                <path d="M5.5 7h13v3a6.5 6.5 0 0 1-6.5 6.5A6.5 6.5 0 0 1 5.5 10V7Z" fill="currentColor" fillOpacity=".16" />
                <path d="M12 16.5v2a3.5 3.5 0 0 1-3.5 3.5H7" />
              </svg>
            </span>
            <div>
              <p className="section-eyebrow mb-1">Lithium battery components</p>
              <h2 id="lithium-accessories-title" className="section-heading text-[32px] sm:text-[38px]">Lithium Accessories</h2>
            </div>
          </div>
          <a
            href="/contact"
            className="mb-1 hidden min-h-11 items-center gap-2 rounded-full border-2 border-emerald-600 px-5 text-sm font-extrabold text-emerald-800 transition-colors hover:bg-emerald-50 sm:inline-flex"
          >
            Ask about accessories <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <ul className="category-card-grid category-card-grid--four mt-5">
          {LITHIUM_ACCESSORIES.map((item, index) => (
            <li
              key={item.name}
              style={{ transitionDelay: `${index * 90}ms` }}
              className="reveal"
            >
              <article className="product-category-card group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)]">
                <a href={`/products?category=${encodeURIComponent(item.category)}`} aria-label={`Browse ${item.name} models`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-700">
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-50">
                    <img src={item.image} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                  </div>
                  <div className="h-16 border-t border-slate-100 px-3 pt-2 text-left">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700">Lithium Accessories</p>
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
            Ask about accessories <span className="ml-2" aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
