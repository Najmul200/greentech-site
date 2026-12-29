import { useState } from 'react';
import { useSiteContent } from '../data/SiteContentContext';

export default function Contact() {
  const { settings: SITE } = useSiteContent();
  const [sent, setSent] = useState(false);
  const whatsappUrl = `https://wa.me/${SITE.phone.replace(/\D/g, '')}`;
  const facebookPageId = (() => { try { return new URL(SITE.facebook).searchParams.get('id'); } catch { return ''; } })();
  const messengerUrl = facebookPageId ? `https://m.me/${facebookPageId}` : SITE.facebook || '#';
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [wechatOpen, setWechatOpen] = useState(false);
  const [wechatCopied, setWechatCopied] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    data.append('access_key', '14260ebb-a926-49e7-a862-591c5edf1b68');
    setSending(true);
    setSent(false);
    setError('');

    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const result = await res.json();
      if (!result.success) throw new Error(result.message);
      setSent(true);
      form.reset();
    } catch {
      setError(`Message not sent. Please call us at ${SITE.phoneDisplay}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="contact-page-section py-8 sm:py-10 lg:py-8">
      <div className="section-shell grid items-center gap-8 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
        <div className="reveal">
          <p className="contact-eyebrow">Start a conversation</p>
          <h2 id="contact-title" className="contact-heading">Need a charger or battery? Talk to us.</h2>
          <p className="contact-intro">
            Tell us what you are planning. We will get back to you to discuss the next steps.
          </p>

          <address className="contact-details not-italic">
            <div className="contact-detail-card">
              <span className="contact-detail-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></svg>
              </span>
              <p><span>Office</span><span>{SITE.address}</span></p>
            </div>
            <div className="contact-detail-card">
              <span className="contact-detail-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 3.75h3l1.5 4.5-2 1.5a15 15 0 0 0 7.25 7.25l1.5-2 4.5 1.5v3a1.5 1.5 0 0 1-1.65 1.5A17.1 17.1 0 0 1 3 5.4 1.5 1.5 0 0 1 4.5 3.75Z" /></svg>
              </span>
              <p><span>Phone</span><a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a><a href={`tel:${SITE.phone2}`}>{SITE.phone2}</a></p>
            </div>
            <div className="contact-detail-card">
              <span className="contact-detail-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.5" y="5" width="17" height="14" rx="2" /><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 7 7.5 6 7.5-6" /></svg>
              </span>
              <p><span>Email</span><a className="break-all" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            </div>
          </address>
        </div>

        <form onSubmit={submit} className="contact-form-panel reveal min-w-0 space-y-4 p-4 sm:p-6">
          <div>
            <label htmlFor="contact-name" className="sr-only">Your Name</label>
            <input
              id="contact-name"
              required
              autoComplete="name"
              name="name"
              placeholder="Your Name"
              className="contact-form-field"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="sr-only">Your Email</label>
            <input
              id="contact-email"
              required
              autoComplete="email"
              name="email"
              type="email"
              placeholder="Your Email"
              className="contact-form-field"
            />
          </div>
          <div>
            <label htmlFor="contact-subject" className="sr-only">Subject</label>
            <input
              id="contact-subject"
              required
              name="subject"
              placeholder="Subject"
              className="contact-form-field"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="sr-only">Which product do you need, and how many?</label>
            <textarea
              id="contact-message"
              required
              name="message"
              rows="6"
              placeholder="Which product do you need, and how many?"
              className="contact-form-field contact-form-message"
            />
          </div>
          <button type="submit" disabled={sending} className="contact-submit disabled:opacity-60">
            {sending ? 'Sending...' : 'Send Inquiry'}
          </button>
          {error && (
            <p className="text-sm font-bold text-red-600" role="alert">
              {error}
            </p>
          )}
          {sent && (
            <p className="contact-form-status" role="status">
              Thank you! We will contact you soon.
            </p>
          )}
        </form>
      </div>

      <div className="section-shell contact-location-section">
        <div className="contact-location-heading">
          <div>
            <p className="contact-eyebrow">Find us</p>
            <h2>Visit our office</h2>
            <p>{SITE.address}</p>
          </div>
          <a
            href="https://www.google.com/maps/place/Charabag+Bazar/@23.8859489,90.3083447,17z/data=!3m1!4b1!4m6!3m5!1s0x3755c388554641a7:0x131e3252fb7d199f!8m2!3d23.885944!4d90.3109196!16s%2Fg%2F11t8mcst0p"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-map-link"
          >
            Open in Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="contact-location-content">
          <div className="contact-map-frame">
            <iframe
              title="GreenTech office location at Charabag Bazar"
              src="https://www.google.com/maps?q=23.885944,90.3109196&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <aside className="contact-hours-card" aria-label="Office hours">
            <span className="contact-hours-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="8.5" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3.2 2" /></svg>
            </span>
            <p className="contact-hours-label">Office hours</p>
            <p className="contact-hours-status"><span aria-hidden="true" />Always open</p>
            <p className="contact-hours-note">We’re available every day. Call or message us anytime.</p>
          </aside>
        </div>
      </div>

      <div className="section-shell contact-china-map">
        <div className="contact-location-heading">
          <div>
            <p className="contact-eyebrow">Find us in China</p>
            <h2>China Office Location</h2>
            <p>Tianchang, Ahhui, Tianchang, China</p>
          </div>
          <a href="https://maps.app.goo.gl/8gf1kcpFa6mwkyMK9" target="_blank" rel="noopener noreferrer" className="contact-map-link">
            Open in Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="contact-china-map-frame">
          <iframe
            title="China office location in Tianchang"
            src="https://www.google.com/maps?q=Tianchang%2C%20Anhui%2C%20China&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>

      <div className="contact-floating-actions" aria-label="Quick contact options">
        <a className="messenger" href={messengerUrl} target="_blank" rel="noopener noreferrer" aria-label="Message GreenTech on Messenger" title="Message us on Messenger">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M12 2.5c-5.25 0-9.5 4-9.5 8.95 0 2.8 1.4 5.35 3.6 6.98v3.2l3.3-1.8c.83.2 1.7.3 2.6.3 5.25 0 9.5-4 9.5-8.95S17.25 2.5 12 2.5Z" />
            <path fill="#0866ff" d="m6.6 14.4 4.1-4.4 2.15 2.1 4.55-3.1-4.1 4.4-2.15-2.1z" />
          </svg>
          <span>Messenger</span>
        </a>
        <a className="whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Message GreenTech on WhatsApp" title="Message us on WhatsApp">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.8a8.2 8.2 0 1 1 16-3.5Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.3 8.2c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.4.7 1.1 1.4 1.9 1.8.2.1.4.1.6-.1l.6-.7c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1 .6-1.7.5-1.3-.2-2.7-.9-3.9-2-1.1-1-2-2.4-2.1-3.6 0-.6.2-1.1.7-1.4Z" />
          </svg>
          <span>WhatsApp</span>
        </a>
        <button className="wechat" type="button" onClick={() => { setWechatCopied(false); setWechatOpen(true); }} aria-label={`Show WeChat contact ${SITE.wechatPhone}`} title="Contact us on WeChat">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M10 3.2c-4.5 0-8.1 3-8.1 6.8 0 2.2 1.2 4.1 3.2 5.3l-.7 2.4 2.9-1.4c.8.2 1.7.4 2.7.4 4.5 0 8.1-3 8.1-6.8S14.5 3.2 10 3.2Z" />
            <path fill="currentColor" d="M14.1 10.4c0 3.1-2.9 5.7-6.6 5.9.8 2.5 3.5 4.3 6.7 4.3.8 0 1.6-.1 2.3-.3l2.5 1.2-.6-2.1c1.7-1.1 2.8-2.8 2.8-4.7 0-2.1-1.4-4-3.5-5-.9.4-2 .7-3.1.7-.2 0-.4 0-.5 0Z" />
            <circle cx="7.3" cy="8.4" r=".85" fill="#07a94b" /><circle cx="12.4" cy="8.4" r=".85" fill="#07a94b" />
            <circle cx="13" cy="15.4" r=".7" fill="#07a94b" /><circle cx="17.2" cy="15.4" r=".7" fill="#07a94b" />
          </svg>
          <span>WeChat</span>
        </button>
      </div>
      {wechatOpen && (
        <div className="contact-wechat-backdrop" onClick={() => setWechatOpen(false)}>
          <section className="contact-wechat-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-wechat-title" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="contact-wechat-close" aria-label="Close WeChat contact" onClick={() => setWechatOpen(false)}>&times;</button>
            <h2 id="contact-wechat-title">Contact us on WeChat</h2>
            <p>Copy the number, then search it in WeChat under Add Contacts.</p>
            <strong>{SITE.wechatPhone}</strong>
            <button type="button" className="contact-wechat-copy" onClick={async () => {
              try {
                await navigator.clipboard.writeText(SITE.wechatPhone);
                setWechatCopied(true);
              } catch {
                setWechatCopied(false);
              }
            }}>{wechatCopied ? 'Number copied' : 'Copy WeChat number'}</button>
          </section>
        </div>
      )}
    </section>
  );
}
