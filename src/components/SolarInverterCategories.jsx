import ProductCardActions from './ProductCardActions';

const SOLAR_INVERTER_CATEGORIES = [
  {
    name: 'Model',
    category: 'Solar Inverters',
    image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6.jfif',
    alt: 'Solar inverter model',
    description: 'Explore the available model and specifications for your solar setup.',
  },
  {
    name: '1 KW',
    category: 'Solar Inverters',
    image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (3).jfif',
    alt: '1 kilowatt solar inverter',
    description: 'A 1 kW inverter option for your solar power conversion needs.',
  },
];

export default function SolarInverterCategories() {
  return (
    <section
      id="solar-inverters"
      aria-labelledby="solar-inverters-title"
      className="battery-section-bg overflow-hidden py-8"
    >
      <div className="section-shell wide-section-shell reveal">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="m4 7 14-.5 2.5 9.5H2.5L4 7Z" fill="currentColor" fillOpacity=".16" />
                <path d="m8.2 6.8-1 9.2M13.1 6.6l.1 9.4M3.3 11.5h15.8M8 16l-1 3M15 16l1 3M5.5 20h12" />
                <path d="M18.5 4.8c.6-1.7 2-2.3 3-2.3-.1 1.7-.9 2.9-2.8 3.3M18.6 5.5c-1.3-.1-2-.8-2.3-1.8 1.3-.2 2.2.2 2.8 1.3" fill="currentColor" />
              </svg>
            </span>
            <div>
              <p className="section-eyebrow mb-1">Solar power solutions</p>
              <h2 id="solar-inverters-title" className="section-heading text-[32px] sm:text-[38px]">Solar Inverter</h2>
            </div>
          </div>
          <a
            href="/contact"
            className="mb-1 hidden min-h-11 items-center gap-2 rounded-full border-2 border-emerald-600 px-5 text-sm font-extrabold text-emerald-800 transition-colors hover:bg-emerald-50 sm:inline-flex"
          >
            Ask about inverters <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <ul className="category-card-grid category-card-grid--two mt-5">
          {SOLAR_INVERTER_CATEGORIES.map((item, index) => (
            <li
              key={item.name}
              style={{ transitionDelay: `${index * 90}ms` }}
              className="reveal"
            >
              <article className="product-category-card group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)]">
                <a href={`/products?category=${encodeURIComponent(item.category)}`} aria-label={`Browse ${item.name} models`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-50">
                    <img src={item.image} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                  </div>
                  <div className="h-16 border-t border-slate-100 px-3 pt-2 text-left">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700">Solar Inverter Series</p>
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
            Ask about inverters <span className="ml-2" aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
