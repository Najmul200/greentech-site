import ProductCardActions from './ProductCardActions';
import { productCategoryUrl } from '../data/productCardGroups';
import { useSiteContent } from '../data/SiteContentContext';

const CHARGER_CATEGORIES = [
  {
    name: 'Dry Battery Charger',
    category: 'Dry Battery Chargers',
    group: 'Dry Battery Charger',
    image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (2).jfif',
    alt: 'Battery charger product',
    description: 'Reliable smart charging for dry battery applications.',
  },
  {
    name: 'Fast Battery Charger',
    category: 'Chargers',
    group: 'Fast Battery Charger',
    image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6.jfif',
    alt: 'Blue fast battery charger',
    description: 'High-performance charging solutions for everyday and industrial use.',
  },
  {
    name: 'Lithium Battery Charger',
    category: 'Lithium Chargers',
    group: 'Lithium Battery Charger',
    image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (3).jfif',
    alt: 'Lithium charging product category',
    description: 'Purpose-built chargers designed for lithium battery systems.',
  },
];

export default function ChargerCategories() {
  const { pageCards } = useSiteContent();
  const cards = CHARGER_CATEGORIES.map((item) => ({ ...item, image: pageCards.find((card) => card.category === item.category && card.name === item.group)?.image_path || item.image }));
  return (
    <section
      id="chargers"
      aria-labelledby="chargers-title"
      className="charger-section-bg battery-section-bg overflow-hidden py-8"
    >
      <div className="section-shell wide-section-shell reveal">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
                <path d="M13.1 2.5 5.8 13h5l-.8 8.5L18.2 11h-5.1l.8-8.5Z" />
              </svg>
            </span>
            <div>
              <p className="section-eyebrow mb-1">Product series</p>
              <h2 id="chargers-title" className="section-heading text-[32px] sm:text-[38px]">Chargers</h2>
            </div>
          </div>
          <a
            href="/products?category=Chargers"
            className="mb-1 hidden min-h-11 items-center gap-2 rounded-full border-2 border-emerald-600 px-5 text-sm font-extrabold text-emerald-800 transition-colors hover:bg-emerald-50 sm:inline-flex"
          >
            View All Chargers <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <ul className="category-card-grid category-card-grid--three mt-5">
          {cards.map((item, index) => (
            <li key={item.name} style={{ transitionDelay: `${index * 90}ms` }} className="reveal">
              <article className="product-category-card group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)]">
                <a href={productCategoryUrl(item.category, item.group)} aria-label={`Browse ${item.name} models`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-700">
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-50">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="h-16 border-t border-slate-100 px-3 pt-2 text-left">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700">Charger Series</p>
                    <h3 className="mt-1 line-clamp-1 text-base font-extrabold leading-tight text-slate-950">{item.name}</h3>
                  </div>
                </a>
                <div className="mt-auto px-3 pb-3">
                  <ProductCardActions viewHref={productCategoryUrl(item.category, item.group)} productName={item.name} category={item.category} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
