import ProductCardActions from './ProductCardActions';
import { PAGE_CARDS } from '../data/productCardGroups';

const CATEGORY_HEADINGS = {
  Batteries: 'BATTERY MODELS',
  'Motor Controllers': 'MOTOR CONTROLLER MODELS',
  'Lithium Accessories': 'LITHIUM ACCESSORY MODELS',
  'Solar Inverters': 'SOLAR INVERTER MODELS',
};

export default function ProductCenter({ selectedCategory, selectedGroup = '', products, loading, error }) {
  const selectedCardId = PAGE_CARDS.find((card) => card.category === selectedCategory && card.name === selectedGroup)?.id;
  const visibleProducts = products.filter((product) => product.cat === selectedCategory && (!selectedGroup || (selectedCardId ? product.pageCardId === selectedCardId : product.cardGroup === selectedGroup)));
  const returnTo = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  const cardColumns = visibleProducts.length === 2 ? 'two' : visibleProducts.length === 3 ? 'three' : 'four';

  return (
    <section id="products" aria-labelledby="products-title" className="overflow-hidden bg-slate-50 py-8 sm:py-10">
      <div className="section-shell reveal">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="section-eyebrow">Explore our range</p>
            <h2 id="products-title" className="section-heading">
              {selectedGroup ? `${selectedGroup.toUpperCase()} MODELS` : CATEGORY_HEADINGS[selectedCategory] || (selectedCategory === 'All' ? 'PRODUCT CENTER' : `${selectedCategory.toUpperCase()} MODELS`)}
            </h2>
            <div className="section-rule" />
          </div>
          <a href="/products" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-emerald-800 transition-colors hover:text-emerald-950">
            Back to product categories <span aria-hidden="true">&larr;</span>
          </a>
        </div>
        {loading && <p className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-sm font-semibold text-slate-600" role="status">Loading products…</p>}
        {error && <p className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-sm font-semibold text-red-800" role="alert">{error}</p>}
        {!loading && !error && visibleProducts.length === 0 && <p className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">No products are available in this category yet.</p>}
        {!loading && !error && visibleProducts.length > 0 && <ul className={`category-card-grid category-card-grid--${cardColumns} mt-5`}>
          {visibleProducts.map((p, index) => (
            <li key={p.id} className="reveal" style={{ transitionDelay: `${Math.min(index, 7) * 65}ms` }}>
              <article className="product-category-card group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)]">
                <a
                  href={`/products/${p.id}?from=${encodeURIComponent(returnTo)}`}
                  aria-label={`View details for ${p.name}`}
                  className="block text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-50">
                    <img
                      src={p.img}
                      alt={`${p.name} by A GreenTech Solution`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-slate-950/80 to-transparent px-3 pb-4 pt-10 text-center text-xs font-bold uppercase tracking-wider text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0">
                      View details
                    </span>
                  </div>
                  <div className="h-16 border-t border-slate-100 px-3 pt-2 text-left">
                    <h3 className="line-clamp-1 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-emerald-700">{p.name}</h3>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500 sm:text-xs">{p.cat}</p>
                  </div>
                </a>
                <div className="mt-auto px-3 pb-3">
                  <ProductCardActions
                    viewHref={`/products/${p.id}?from=${encodeURIComponent(returnTo)}`}
                    productName={p.name}
                    category={p.cat}
                  />
                </div>
              </article>
            </li>
          ))}
        </ul>}
      </div>

    </section>
  );
}
