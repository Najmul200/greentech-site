import { useSiteContent } from '../data/SiteContentContext';

export default function ProductCardActions({ viewHref, productName, category }) {
  const { settings: SITE } = useSiteContent();
  const phone = SITE.phone.replace(/\D/g, '');
  const message = `Hello, I am interested in ${productName} (${category}). Please share the price and more details.`;
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="flex items-center justify-between">
      <a
        href={viewHref}
        className="inline-flex min-h-9 w-[46%] items-center justify-center rounded-full border-2 border-emerald-700 px-2 text-xs font-extrabold text-emerald-800 transition-colors hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        View details
      </a>
      <a
        href={whatsappUrl}
        aria-label={`Ask the price of ${productName} on WhatsApp`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-9 w-[46%] items-center justify-center rounded-full bg-emerald-700 px-2 text-xs font-extrabold text-white transition-colors hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        Ask price
      </a>
    </div>
  );
}
