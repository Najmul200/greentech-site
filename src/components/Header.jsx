import { useEffect, useState } from 'react';
import { NAV } from '../data/siteData';
import { useSiteContent } from '../data/SiteContentContext';

export default function Header() {
  const { settings: SITE } = useSiteContent();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = window.location.pathname.replace(/\/+$/, '') || '/';
  const isCurrentPage = (href) => active === href || (href !== '/' && active.startsWith(`${href}/`));

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b border-slate-100 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-[0_5px_18px_rgba(15,23,42,0.08)]' : 'shadow-[0_2px_10px_rgba(15,23,42,0.035)]'}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-[min-height] duration-200 sm:px-6 lg:px-8 ${scrolled ? 'min-h-16' : 'min-h-[70px]'}`}>
        <a href="/" aria-label={`${SITE.name} home`} className="brand-logo-link min-w-0 shrink-0 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
          <span className="brand-logo-frame">
            <img
              src={SITE.logo}
              alt={`${SITE.name} logo`}
              className="brand-logo block h-11 w-auto max-w-[52vw] object-contain sm:h-12 sm:max-w-none"
            />
            <span className="brand-logo-sheen" aria-hidden="true" />
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-2 text-[12px] font-bold tracking-[0.04em] text-slate-600 xl:gap-4">
            {NAV.map((n) => {
              const isActive = isCurrentPage(n.href);

              return (
                <li key={n.label}>
                  <div className="desktop-nav-item group relative">
                    <a
                      href={n.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`group relative block min-h-11 px-2 py-3 transition-colors duration-200 xl:px-3 ${
                        isActive
                          ? 'text-[#0b302a]'
                          : 'text-slate-600 hover:text-emerald-800'
                      }`}
                    >
                      <span>{n.label}</span>
                      <span
                        className={`absolute inset-x-2 bottom-1 h-0.5 origin-left rounded-full bg-emerald-700 transition-transform duration-200 xl:inset-x-3 ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                    {n.href === '/products' && (
                      <ul aria-label="Product categories" className="desktop-products-dropdown invisible absolute left-0 top-full z-50 w-56 translate-y-2 rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-[0_18px_40px_rgba(15,23,42,0.16)] transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:visible group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                        {[
                          ['Chargers', '/products#chargers'],
                          ['Batteries', '/products#batteries'],
                          ['Controllers', '/products#motor-controllers'],
                          ['Lithium Accessories', '/products#lithium-accessories'],
                          ['Solar Inverter', '/products#solar-inverters'],
                        ].map(([label, href]) => (
                          <li key={label}>
                            <a href={href} className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-emerald-50 hover:text-emerald-800 focus-visible:bg-emerald-50 focus-visible:text-emerald-800">
                              {label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={`tel:${SITE.phone}`}
          className="hidden h-11 items-center gap-2 rounded-full bg-[#0b302a] px-5 text-xs font-extrabold text-white transition-colors hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 xl:inline-flex"
        >
          <span className="text-base" aria-hidden="true">☎</span>
          <span>{SITE.phoneDisplay}</span>
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 flex-col items-center justify-center rounded-full border border-slate-200 text-slate-800 transition-colors hover:border-emerald-700 hover:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="mobile-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className={`mobile-menu-toggle__line mobile-menu-toggle__line--top ${open ? 'is-open' : ''}`} />
          <span className={`mobile-menu-toggle__line mobile-menu-toggle__line--middle ${open ? 'is-open' : ''}`} />
          <span className={`mobile-menu-toggle__line mobile-menu-toggle__line--bottom ${open ? 'is-open' : ''}`} />
        </button>
      </div>

      {open && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-menu-slide lg:hidden">
          <ul className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            {NAV.map((n) => {
              const isActive = isCurrentPage(n.href);
              return (
                <li key={n.label}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-11 items-center rounded-lg px-4 text-sm font-bold transition-colors duration-200 ${
                      isActive
                        ? 'bg-emerald-50 text-[#0b302a]'
                        : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-900'
                    }`}
                  >
                    {n.label}
                  </a>
                </li>
              );
            })}
            <li className="mt-2 border-t border-slate-100 px-4 pt-3">
              <a href={`tel:${SITE.phone}`} className="inline-flex min-h-11 items-center gap-2 font-bold text-[#0b302a]">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-50 text-emerald-800" aria-hidden="true">☎</span>
                <span><span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">Call GreenTech</span>{SITE.phone}</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
