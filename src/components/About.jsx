import { useSiteContent } from '../data/SiteContentContext';

export default function About() {
  const { about } = useSiteContent();
  return (
    <section id="about" aria-labelledby="about-title" className="overflow-hidden bg-slate-50 py-12 sm:py-16">
      <div className="section-shell wide-section-shell grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div className="reveal relative">
          <div className="absolute -bottom-5 -left-5 h-32 w-32 bg-emerald-100" aria-hidden="true" />
          <img src={about.photos.find((photo) => photo.section === 'hero')?.src || '/images/Gemini_Generated_Image_sizvaasizvaasizv.jfif'} alt={about.photos.find((photo) => photo.section === 'hero')?.alt || 'Production room with battery chargers and factory testing equipment'} loading="lazy" className="relative h-[320px] w-full rounded-2xl object-cover object-center shadow-[0_28px_70px_rgba(15,23,42,0.18)] sm:h-[440px] lg:h-[560px]" />
        </div>
        <div className="reveal">
          <p className="section-eyebrow">Company profile</p>
          <h2 id="about-title" className="section-heading">About Us</h2>
          <h3 className="mt-3 text-xl font-extrabold text-emerald-700">{about.heading}</h3>
          <div className="section-rule" />
          {about.paragraphs.map((x) => <p key={x} className="mt-5 text-[15px] leading-7 text-slate-600">{x}</p>)}
          <ul className="mt-7 grid grid-cols-1 gap-3 text-center min-[420px]:grid-cols-3">
            {about.stats.map(([a, b]) => (
              <li key={a} className="rounded-2xl border border-slate-100 bg-slate-50 p-3 shadow-[0_8px_25px_rgba(15,23,42,0.04)]"><p className="text-2xl font-extrabold text-emerald-700">{a}</p><p className="mt-1 text-xs font-semibold text-slate-500">{b}</p></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
