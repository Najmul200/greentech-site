import { useState } from 'react';
import { NAV } from '../data/siteData';
import { useSiteContent } from '../data/SiteContentContext';

export default function Footer() {
  const { settings: SITE } = useSiteContent();
  const [wechatOpen, setWechatOpen] = useState(false);
  const [wechatCopied, setWechatCopied] = useState(false);
  const whatsappUrl = `https://wa.me/${SITE.phone.replace(/\D/g, '')}`;
  const facebookProfile = (() => { try { return new URL(SITE.facebook); } catch { return null; } })();
  const instagramProfile = (() => { try { return new URL(SITE.instagram); } catch { return null; } })();
  const openWechatContact = (event) => {
    event.preventDefault();
    setWechatCopied(false);
    setWechatOpen(true);
  };
  const hasAddress = SITE.address && !/your factory address|replace|todo/i.test(SITE.address);
  const productLinks = [
    ['Chargers', '/products#chargers'],
    ['Batteries', '/products#batteries'],
    ['Motor Controllers', '/products#motor-controllers'],
    ['Lithium Accessories', '/products#lithium-accessories'],
    ['Solar Inverter', '/products#solar-inverters'],
  ];
  const contactIcons = [
    {
      label: 'GreenTech on Facebook',
      href: facebookProfile?.searchParams.get('id') ? `https://m.me/${facebookProfile.searchParams.get('id')}` : SITE.facebook || '#',
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
        </svg>
      ),
      external: true,
    },
    {
      label: 'GreenTech on Instagram',
      href: instagramProfile?.pathname.split('/').filter(Boolean)[0] ? `https://ig.me/m/${instagramProfile.pathname.split('/').filter(Boolean)[0]}` : SITE.instagram || '#',
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
        </svg>
      ),
      external: true,
    },
    {
      label: 'Message GreenTech on WhatsApp',
      href: whatsappUrl,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.8a8.2 8.2 0 1 1 16-3.5Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.3 8.2c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.4.7 1.1 1.4 1.9 1.8.2.1.4.1.6-.1l.6-.7c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1 .6-1.7.5-1.3-.2-2.7-.9-3.9-2-1.1-1-2-2.4-2.1-3.6 0-.6.2-1.1.7-1.4Z" />
        </svg>
      ),
      external: true,
    },
    {
      label: 'GreenTech on YouTube',
      href: SITE.youtube,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.8 15.3V8.7l5.7 3.3-5.7 3.3Z" />
        </svg>
      ),
      external: true,
    },
    {
      label: `Add GreenTech on WeChat: ${SITE.wechatPhone}`,
      href: '#wechat-contact',
      onClick: openWechatContact,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path fill="currentColor" d="M10 3.2c-4.5 0-8.1 3-8.1 6.8 0 2.2 1.2 4.1 3.2 5.3l-.7 2.4 2.9-1.4c.8.2 1.7.4 2.7.4 4.5 0 8.1-3 8.1-6.8S14.5 3.2 10 3.2Z" />
          <path fill="currentColor" d="M14.1 10.4c0 3.1-2.9 5.7-6.6 5.9.8 2.5 3.5 4.3 6.7 4.3.8 0 1.6-.1 2.3-.3l2.5 1.2-.6-2.1c1.7-1.1 2.8-2.8 2.8-4.7 0-2.1-1.4-4-3.5-5-.9.4-2 .7-3.1.7-.2 0-.4 0-.5 0Z" />
          <circle cx="7.3" cy="8.4" r=".85" fill="#0B1F33" />
          <circle cx="12.4" cy="8.4" r=".85" fill="#0B1F33" />
          <circle cx="13" cy="15.4" r=".7" fill="#0B1F33" />
          <circle cx="17.2" cy="15.4" r=".7" fill="#0B1F33" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-[#0B1F33] text-slate-100">
      <div className="reveal section-shell grid items-start gap-6 py-8 sm:grid-cols-2 sm:py-10 lg:grid-cols-4 lg:gap-8 lg:py-11">
        <div>
          <img src={SITE.logo} alt={`${SITE.name} logo`} className="h-[68px] w-auto rounded-lg bg-white px-4 py-2" />
          <p className="footer-company-intro">
            <span>Battery chargers, controllers and power</span>
            <span>solutions for electric vehicles.</span>
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="mb-3 text-sm font-extrabold uppercase tracking-[0.18em] text-emerald-400">Quick Links</h2>
          <ul className="space-y-2.5 text-sm text-slate-300">{NAV.map((n) => <li key={n.label}><a href={n.href} className="transition-colors duration-200 hover:text-emerald-200">{n.label}</a></li>)}</ul>
        </nav>
        <nav aria-label="Product categories">
          <h2 className="mb-3 text-sm font-extrabold uppercase tracking-[0.18em] text-emerald-400">Products</h2>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {productLinks.map(([label, href]) => (
              <li key={label}><a href={href} className="transition-colors duration-200 hover:text-emerald-200">{label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-sm font-extrabold uppercase tracking-[0.18em] text-emerald-400">Contact</h2>
          <div className="footer-contact-list mb-6 text-sm text-slate-300">
            <div className="footer-contact-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 3.75h3l1.5 4.5-2 1.5a15 15 0 0 0 7.25 7.25l1.5-2 4.5 1.5v3a1.5 1.5 0 0 1-1.65 1.5A17.1 17.1 0 0 1 3 5.4 1.5 1.5 0 0 1 4.5 3.75Z" /></svg>
              <a href={`tel:${SITE.phone}`} className="break-words transition-colors hover:text-emerald-200">{SITE.phoneDisplay}</a>
            </div>
            <div className="footer-contact-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 3.75h3l1.5 4.5-2 1.5a15 15 0 0 0 7.25 7.25l1.5-2 4.5 1.5v3a1.5 1.5 0 0 1-1.65 1.5A17.1 17.1 0 0 1 3 5.4 1.5 1.5 0 0 1 4.5 3.75Z" /></svg>
              <a href={`tel:${SITE.phone2}`} className="break-words transition-colors hover:text-emerald-200">{SITE.phone2}</a>
            </div>
            <div className="footer-contact-row">
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                <path fill="currentColor" d="M10 3.2c-4.5 0-8.1 3-8.1 6.8 0 2.2 1.2 4.1 3.2 5.3l-.7 2.4 2.9-1.4c.8.2 1.7.4 2.7.4 4.5 0 8.1-3 8.1-6.8S14.5 3.2 10 3.2Z" />
                <path fill="currentColor" d="M14.1 10.4c0 3.1-2.9 5.7-6.6 5.9.8 2.5 3.5 4.3 6.7 4.3.8 0 1.6-.1 2.3-.3l2.5 1.2-.6-2.1c1.7-1.1 2.8-2.8 2.8-4.7 0-2.1-1.4-4-3.5-5-.9.4-2 .7-3.1.7-.2 0-.4 0-.5 0Z" />
                <circle cx="7.3" cy="8.4" r=".85" fill="#0B1F33" />
                <circle cx="12.4" cy="8.4" r=".85" fill="#0B1F33" />
                <circle cx="13" cy="15.4" r=".7" fill="#0B1F33" />
                <circle cx="17.2" cy="15.4" r=".7" fill="#0B1F33" />
              </svg>
              <a href="#wechat-contact" onClick={openWechatContact} className="break-words transition-colors hover:text-emerald-200" title="Show WeChat contact details">WeChat: {SITE.wechatPhone}</a>
            </div>
            <div className="footer-contact-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2" /><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 7 7.5 6 7.5-6" /></svg>
              <a href={`mailto:${SITE.email}`} className="min-w-0 break-all transition-colors hover:text-emerald-200">{SITE.email}</a>
            </div>
            {hasAddress && (
              <div className="footer-contact-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></svg>
                <span>{SITE.address}</span>
              </div>
            )}
          </div>
          <ul className="flex flex-wrap gap-3">
            {contactIcons.map(({ label, href, icon, external, onClick }) => (
              <li key={label}>
                {onClick ? (
                  <button
                    type="button"
                    aria-label={label}
                    title={label}
                    onClick={onClick}
                    className="grid h-10 w-10 place-items-center rounded-full border border-slate-400/40 bg-white/5 text-emerald-400 transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                  >
                    {icon}
                  </button>
                ) : (
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="grid h-10 w-10 place-items-center rounded-full border border-slate-400/40 bg-white/5 text-emerald-400 transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                  >
                    {icon}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {wechatOpen && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/70 p-4 backdrop-blur-sm" onClick={() => setWechatOpen(false)}>
          <section
            className="relative w-full max-w-sm rounded-2xl border border-emerald-100 bg-white p-6 text-center text-slate-800 shadow-2xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wechat-contact-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full text-2xl text-slate-500 hover:bg-slate-100" onClick={() => setWechatOpen(false)} aria-label="Close WeChat contact dialog">&times;</button>
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-8 w-8">
                <path fill="currentColor" d="M10 3.2c-4.5 0-8.1 3-8.1 6.8 0 2.2 1.2 4.1 3.2 5.3l-.7 2.4 2.9-1.4c.8.2 1.7.4 2.7.4 4.5 0 8.1-3 8.1-6.8S14.5 3.2 10 3.2Z" />
                <path fill="currentColor" d="M14.1 10.4c0 3.1-2.9 5.7-6.6 5.9.8 2.5 3.5 4.3 6.7 4.3.8 0 1.6-.1 2.3-.3l2.5 1.2-.6-2.1c1.7-1.1 2.8-2.8 2.8-4.7 0-2.1-1.4-4-3.5-5-.9.4-2 .7-3.1.7-.2 0-.4 0-.5 0Z" />
                <circle cx="7.3" cy="8.4" r=".85" fill="white" /><circle cx="12.4" cy="8.4" r=".85" fill="white" />
                <circle cx="13" cy="15.4" r=".7" fill="white" /><circle cx="17.2" cy="15.4" r=".7" fill="white" />
              </svg>
            </div>
            <h2 id="wechat-contact-title" className="mt-4 text-xl font-extrabold text-slate-950">Message us on WeChat</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Add this phone number in WeChat to start a conversation.</p>
            <p className="mt-4 select-all rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-lg font-extrabold tracking-wide text-slate-900">{SITE.wechatPhone}</p>
            <button
              type="button"
              className="mt-4 min-h-11 w-full rounded-full bg-emerald-700 px-4 text-sm font-bold text-white hover:bg-emerald-800"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(SITE.wechatPhone);
                  setWechatCopied(true);
                } catch {
                  setWechatCopied(false);
                }
              }}
            >
              {wechatCopied ? 'Number copied' : 'Copy WeChat number'}
            </button>
            <p className="mt-3 text-xs leading-5 text-slate-500">In WeChat, open Add Contacts and search this number to message us.</p>
          </section>
        </div>
      )}
      <div className="border-t border-slate-700/80 px-4 py-2.5 text-center text-sm">
        <p>Copyright © {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p className="mt-0.5 text-xs text-slate-300">Build by Najmul Islam</p>
      </div>
    </footer>
  );
}
