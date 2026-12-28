const PRODUCT_SECTIONS = [
  ['Chargers', 'chargers'],
  ['Batteries', 'batteries'],
  ['Controllers', 'motor-controllers'],
  ['Accessories', 'lithium-accessories'],
  ['Inverter', 'solar-inverters'],
];

export default function ProductCategoryNav() {
  return (
    <nav aria-label="Product categories" className="sticky top-16 z-40 border-y border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="section-shell wide-section-shell flex gap-2 overflow-x-auto py-2.5">
        {PRODUCT_SECTIONS.map(([label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-full border border-emerald-700 px-5 text-sm font-bold text-emerald-800 transition-colors hover:bg-emerald-700 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
