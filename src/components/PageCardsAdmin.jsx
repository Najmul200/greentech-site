import { useEffect, useState } from 'react';
import ProductsAdmin from './ProductsAdmin';
import { explainSiteError, explainSiteUploadError, uploadSiteImage } from '../lib/siteContent';
import { supabase } from '../lib/supabase';

const sections = ['Chargers', 'Batteries', 'Motor Controllers', 'Lithium Accessories', 'Solar Inverters'];

export default function PageCardsAdmin() {
  const [cards, setCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showUnassigned, setShowUnassigned] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busyCard, setBusyCard] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadCards = async () => {
    setLoading(true);
    setError('');
    const { data, error: loadError } = await supabase.from('site_page_cards').select('*').order('sort_order').order('id');
    if (loadError) setError(explainSiteError(loadError));
    else setCards(data || []);
    setLoading(false);
  };

  useEffect(() => { loadCards(); }, []);

  const changeImage = async (card, file) => {
    if (!file) return;
    setBusyCard(card.id);
    setError('');
    setNotice('');
    try {
      const imagePath = await uploadSiteImage(file, `page-cards/${card.id}`);
      const { error: updateError } = await supabase.from('site_page_cards').update({ image_path: imagePath }).eq('id', card.id);
      if (updateError) throw updateError;
      setCards((current) => current.map((item) => item.id === card.id ? { ...item, image_path: imagePath } : item));
      if (selectedCard?.id === card.id) setSelectedCard((current) => ({ ...current, image_path: imagePath }));
      setNotice(`${card.name} card image updated.`);
    } catch (uploadError) {
      setError(explainSiteUploadError(uploadError));
    } finally {
      setBusyCard('');
    }
  };

  if (selectedCard) {
    return <section className="mt-7"><button type="button" onClick={() => setSelectedCard(null)} className="mb-4 min-h-10 rounded-lg border border-slate-300 px-4 text-sm font-bold text-slate-700 hover:bg-white">← Back to Page Cards</button><ProductsAdmin selectedCard={selectedCard} /></section>;
  }
  if (showUnassigned) {
    return <section className="mt-7"><button type="button" onClick={() => setShowUnassigned(false)} className="mb-4 min-h-10 rounded-lg border border-slate-300 px-4 text-sm font-bold text-slate-700 hover:bg-white">← Back to Page Cards</button><ProductsAdmin unassignedOnly /></section>;
  }

  return <section className="mt-7">
    <header className="border-b border-slate-200 pb-5"><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">Fixed catalogue</p><h2 className="mt-2 text-2xl font-extrabold text-slate-950">Page Cards</h2><p className="mt-1 text-sm text-slate-600">Choose a card to manage its products. Card names, sections, and order are fixed; only images can change.</p></header>
    {error && <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">{error}</p>}
    {notice && !error && <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">{notice}</p>}
    {loading ? <p className="mt-5 text-sm text-slate-500" role="status">Loading page cards…</p> : <div className="mt-6 space-y-7">{sections.map((section) => <section key={section} aria-labelledby={`page-cards-${section}`}><h3 id={`page-cards-${section}`} className="mb-3 text-lg font-extrabold text-slate-900">{section}</h3><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{cards.filter((card) => card.section === section).map((card) => <article key={card.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white"><button type="button" onClick={() => setSelectedCard(card)} className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-700"><img src={card.image_path} alt={card.alt} className="h-36 w-full bg-slate-50 object-cover"/><span className="block px-4 pb-3 pt-3"><span className="block font-extrabold text-slate-950">{card.name}</span><span className="mt-1 block text-xs text-slate-500">Open products in this card →</span></span></button><div className="border-t border-slate-100 p-3"><label className={`inline-flex min-h-10 w-full cursor-pointer items-center justify-center rounded-lg border border-emerald-200 px-3 text-sm font-bold text-emerald-800 hover:bg-emerald-50 ${busyCard === card.id ? 'pointer-events-none opacity-50' : ''}`}>{busyCard === card.id ? 'Uploading image…' : 'Change image'}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" disabled={busyCard === card.id} onChange={(event) => { const file = event.target.files?.[0]; if (file) changeImage(card, file); event.target.value = ''; }}/></label></div></article>)}</div></section>)}<section aria-labelledby="unassigned-products-title"><h3 id="unassigned-products-title" className="mb-3 text-lg font-extrabold text-slate-900">Unassigned products</h3><button type="button" onClick={() => setShowUnassigned(true)} className="w-full rounded-xl border border-dashed border-slate-300 bg-white p-5 text-left hover:border-emerald-400"><span className="block font-extrabold text-slate-950">Manage products that are not inside a fixed page card</span><span className="mt-1 block text-sm text-slate-500">Open the list to review them. No card assignment is made automatically.</span></button></section></div>}
  </section>;
}
