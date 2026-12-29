import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import {
  DEFAULT_SITE_CONTENT, explainSiteError, explainSiteUploadError, fetchCategories, saveAbout, saveSettings, uploadSiteImage,
} from '../lib/siteContent';

const inputClass = 'mt-1 min-h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100';
const buttonClass = 'min-h-10 rounded-lg bg-emerald-700 px-4 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50';

function useLoadedContent(table, order = 'sort_order') {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const reload = async () => {
    setLoading(true);
    setError('');
    try {
      let query = supabase.from(table).select('*');
      if (order) query = query.order(order).order(table === 'site_categories' ? 'name' : 'id');
      const { data, error: queryError } = await query;
      if (queryError) throw queryError;
      setRows(data || []);
    } catch (loadError) {
      setError(explainSiteError(loadError));
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { reload(); }, [table]);
  return { rows, setRows, loading, error, setError, reload };
}

function Notice({ error, notice }) {
  return <>{error && <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">{error}</p>}{notice && !error && <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">{notice}</p>}</>;
}

function OverviewAdmin() {
  const [state, setState] = useState({ loading: true, error: '', products: 0, visible: 0, categories: 0, slides: 0 });
  useEffect(() => {
    let active = true;
    Promise.all([
      supabase.from('products').select('id,is_visible'),
      supabase.from('site_categories').select('name'),
      supabase.from('site_slides').select('id').eq('is_visible', true),
    ]).then(([products, categories, slides]) => {
      const failure = [products, categories, slides].find((item) => item.error);
      if (failure) throw failure.error;
      if (active) setState({ loading: false, error: '', products: products.data.length, visible: products.data.filter((item) => item.is_visible).length, categories: categories.data.length, slides: slides.data.length });
    }).catch((error) => active && setState((current) => ({ ...current, loading: false, error: explainSiteError(error) })));
    return () => { active = false; };
  }, []);
  const stats = [['Products', state.products], ['Visible products', state.visible], ['Categories', state.categories], ['Slider images', state.slides]];
  return <section className="mt-7"><p className="text-sm text-slate-600">A quick view of the content currently stored in Supabase.</p>{state.loading && <p className="mt-4 text-sm text-slate-500" role="status">Loading dashboard counts…</p>}{state.error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800" role="alert">{state.error}</p>}<div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{stats.map(([label, value]) => <article key={label} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p><p className="mt-2 text-3xl font-extrabold text-slate-950">{state.loading ? '—' : value}</p></article>)}</div></section>;
}

function CategoriesAdmin() {
  const { rows, setRows, loading, error, setError, reload } = useLoadedContent('site_categories');
  const [newName, setNewName] = useState('');
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const add = async (event) => {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    setBusy(true); setError(''); setNotice('');
    const { error: insertError } = await supabase.from('site_categories').insert({ name, sort_order: rows.length * 10, is_visible: true, is_locked: false });
    if (insertError) setError(explainSiteError(insertError));
    else { setNewName(''); setNotice('Category added.'); await reload(); }
    setBusy(false);
  };
  const saveName = async () => {
    const oldName = editing.oldName;
    const newName = editing.name.trim();
    if (!newName) return;
    setBusy(true); setError(''); setNotice('');
    const { error: renameError } = await supabase.rpc('rename_site_category', { old_name: oldName, new_name: newName });
    if (renameError) setError(explainSiteError(renameError));
    else { setNotice('Category updated. Products in this category were moved with it.'); setEditing(null); await reload(); }
    setBusy(false);
  };
  const remove = async (row) => {
    if (!window.confirm(`Delete category “${row.name}”?`)) return;
    setBusy(true); setError(''); setNotice('');
    const { data: products, error: checkError } = await supabase.from('products').select('id').eq('category', row.name).limit(1);
    if (checkError) setError(explainSiteError(checkError));
    else if (products.length) setError('This category still has products. Move or delete those products first.');
    else {
      const { error: deleteError } = await supabase.from('site_categories').delete().eq('name', row.name).eq('is_locked', false);
      if (deleteError) setError(explainSiteError(deleteError)); else { setNotice('Category deleted.'); setRows((current) => current.filter((item) => item.name !== row.name)); }
    }
    setBusy(false);
  };
  return <section className="mt-7"><header className="border-b border-slate-200 pb-5"><h2 className="text-2xl font-extrabold">Categories</h2><p className="mt-1 text-sm text-slate-600">Manage product categories. Original homepage sections and their cards are fixed.</p></header><Notice error={error} notice={notice} /><form onSubmit={add} className="mt-5 flex flex-col gap-2 sm:flex-row"><label className="sr-only" htmlFor="new-category">New category name</label><input id="new-category" required maxLength={100} value={newName} onChange={(event) => setNewName(event.target.value)} placeholder="New category name" className="min-h-10 flex-1 rounded-lg border border-slate-300 px-3 text-sm" /><button disabled={busy} className={buttonClass}>Add category</button></form>{loading ? <p className="mt-5 text-sm text-slate-500" role="status">Loading categories…</p> : <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white"><table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-4 py-3">Category</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr></thead><tbody className="divide-y divide-slate-100">{rows.map((row) => <tr key={row.name}><td className="px-4 py-3">{editing !== null && editing.oldName === row.name ? <input autoFocus value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} className="min-h-9 w-full rounded border px-2" /> : <><span className="font-bold">{row.name}</span>{row.is_locked && <span className="ml-2 text-xs text-slate-500">Fixed homepage category</span>}</>}</td><td className="px-4 py-3">{row.is_locked ? 'Fixed' : 'Editable'}</td><td className="px-4 py-3"><div className="flex justify-end gap-2">{row.is_locked ? <span className="text-xs text-slate-400">Locked</span> : editing?.oldName === row.name ? <><button type="button" disabled={busy} onClick={() => saveName({ ...row, name: editing.oldName })} className="rounded border px-3 py-2 text-xs font-bold">Save</button><button type="button" onClick={() => setEditing(null)} className="rounded border px-3 py-2 text-xs font-bold">Cancel</button></> : <><button type="button" onClick={() => setEditing({ oldName: row.name, name: row.name })} className="rounded border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-800">Edit</button><button type="button" disabled={busy} onClick={() => remove(row)} className="rounded border border-red-200 px-3 py-2 text-xs font-bold text-red-700">Delete</button></>}</div></td></tr>)}</tbody></table></div>}</section>;
}

const emptySlide = () => ({ image_path: '', alt: '', eyebrow: '', title: '', description: '', action: 'Learn more', href: '/', details_href: '', sort_order: 0, is_visible: true });
function SliderAdmin() {
  const { rows, setRows, loading, error, setError, reload } = useLoadedContent('site_slides');
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const save = async (event) => {
    event.preventDefault(); setBusy(true); setError(''); setNotice('');
    try {
      if (!editing.image_path?.trim()) throw new Error('Choose a slide image first.');
      if (!editing.id) {
        const position = Number(editing.position) || rows.length + 1;
        const orderedRows = [...rows].sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
        const newRow = {
          ...emptySlide(),
          image_path: editing.image_path.trim(),
          alt: 'A GreenTech Solution featured image',
          eyebrow: 'A GREENTECH SOLUTION',
          title: 'A GreenTech Solution',
          action: 'Explore products',
          href: '/products',
          sort_order: position * 10,
        };
        const { data, error: insertError } = await supabase.from('site_slides').insert(newRow).select('id').single();
        if (insertError) throw insertError;
        const nextRows = [...orderedRows];
        nextRows.splice(Math.min(Math.max(position - 1, 0), nextRows.length), 0, { ...newRow, id: data.id });
        const orderResults = await Promise.all(nextRows.map((item, index) =>
          supabase.from('site_slides').update({ sort_order: (index + 1) * 10 }).eq('id', item.id)
        ));
        const orderError = orderResults.find((result) => result.error)?.error;
        if (orderError) throw orderError;
      } else {
        const row = { ...editing, title: editing.title.trim(), image_path: editing.image_path.trim(), legacy_key: editing.legacy_key || null };
        const { error: updateError } = await supabase.from('site_slides').update(row).eq('id', editing.id);
        if (updateError) throw updateError;
      }
      setNotice(editing.id ? 'Slider saved.' : 'Image added to the slider.');
      setEditing(null);
      await reload();
    } catch (saveError) {
      setError(explainSiteError(saveError));
    } finally {
      setBusy(false);
    }
  };
  const remove = async (row) => {
    if (!window.confirm(`Delete slider “${row.title}”?`)) return;
    setBusy(true); setError('');
    const { error: deleteError } = await supabase.from('site_slides').delete().eq('id', row.id);
    if (deleteError) setError(explainSiteError(deleteError)); else { setRows((current) => current.filter((item) => item.id !== row.id)); setNotice('Slider deleted.'); }
    setBusy(false);
  };
  const upload = async (file) => {
    setBusy(true); setError('');
    try { const imagePath = await uploadSiteImage(file, 'slides'); setEditing((current) => ({ ...current, image_path: imagePath })); }
    catch (uploadError) { setError(explainSiteUploadError(uploadError)); }
    finally { setBusy(false); }
  };
  return <section className="mt-7"><header className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="text-2xl font-extrabold">Homepage slider</h2><p className="mt-1 text-sm text-slate-600">Add an image and choose its position. Use Edit for existing slide text.</p></div><button type="button" onClick={() => setEditing({ ...emptySlide(), position: rows.length + 1 })} className={buttonClass}>Add slide</button></header><Notice error={error} notice={notice} />{loading ? <p className="mt-5 text-sm text-slate-500" role="status">Loading slides…</p> : <div className="mt-5 space-y-3">{rows.map((row) => <article key={row.id} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center"><img src={row.image_path} alt="" className="h-20 w-full rounded-lg bg-slate-50 object-cover sm:w-32" /><div className="min-w-0 flex-1"><p className="font-bold">{row.title}</p><p className="truncate text-xs text-slate-500">Position {rows.indexOf(row) + 1} · {row.is_visible ? 'Visible' : 'Hidden'}</p></div><div className="flex gap-2"><button type="button" onClick={() => setEditing({ ...row })} className="rounded border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-800">Edit</button><button type="button" disabled={busy} onClick={() => remove(row)} className="rounded border border-red-200 px-3 py-2 text-xs font-bold text-red-700">Delete</button></div></article>)}</div>}
    {editing && <div className="fixed inset-0 z-[160] grid place-items-center bg-slate-950/60 p-3"><form onSubmit={save} className="max-h-[92vh] w-full max-w-2xl space-y-3 overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl"><div className="flex items-center justify-between"><h3 className="text-xl font-extrabold">{editing.id ? 'Edit slide' : 'Add slide'}</h3><button type="button" onClick={() => setEditing(null)} className="text-2xl text-slate-500" aria-label="Close">&times;</button></div>{!editing.id ? <><label className="block text-sm font-bold">Choose image<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(event) => { const file = event.target.files?.[0]; if (file) upload(file); event.target.value = ''; }} className={inputClass} /></label>{editing.image_path && <img src={editing.image_path} alt="Slide preview" onError={() => setError('Image uploaded, but its preview cannot be opened. In Supabase Storage, make sure the site-content bucket is set to Public, then choose the image again.')} className="h-44 w-full rounded-lg bg-slate-50 object-contain" />}<label className="block text-sm font-bold">Show at position<select value={editing.position} onChange={(event) => setEditing({ ...editing, position: Number(event.target.value) })} className={inputClass}>{Array.from({ length: rows.length + 1 }, (_, index) => index + 1).map((position) => <option key={position} value={position}>{position}</option>)}</select></label><p className="text-xs leading-5 text-slate-500">There are currently {rows.length} slides. You can add as many images as you want; position {rows.length + 1} is simply the next available spot. The image gets a default heading that you can edit later.</p></> : <><label className="block text-sm font-bold">Image path<input required value={editing.image_path} onChange={(event) => setEditing({ ...editing, image_path: event.target.value })} className={inputClass} /></label><label className="block text-sm font-bold">Upload image<input type="file" accept="image/*" onChange={(event) => event.target.files?.[0] && upload(event.target.files[0])} className={inputClass} /></label>{editing.image_path && <img src={editing.image_path} alt="Slide preview" className="h-36 w-full rounded-lg bg-slate-50 object-contain" />}<div className="grid gap-3 sm:grid-cols-2">{[['eyebrow','Eyebrow'],['title','Heading'],['action','Button text'],['href','Button link'],['details_href','Details link'],['sort_order','Order']].map(([key,label]) => <label key={key} className="block text-sm font-bold">{label}<input required={key==='title'} type={key==='sort_order'?'number':'text'} value={editing[key] ?? ''} onChange={(event) => setEditing({ ...editing, [key]: key==='sort_order'?Number(event.target.value):event.target.value })} className={inputClass} /></label>)}</div><label className="block text-sm font-bold">Alt text<input value={editing.alt} onChange={(event) => setEditing({ ...editing, alt: event.target.value })} className={inputClass} /></label><label className="block text-sm font-bold">Description<textarea rows="3" value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} className={inputClass} /></label><label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={editing.is_visible} onChange={(event) => setEditing({ ...editing, is_visible: event.target.checked })} />Show on website</label></>}{error && <p className="text-sm text-red-700" role="alert">{error}</p>}<div className="flex justify-end gap-2"><button type="button" onClick={() => setEditing(null)} className="rounded-lg border px-4 py-2 text-sm font-bold">Cancel</button><button disabled={busy || (!editing.id && (!editing.image_path || Boolean(error)))} className={buttonClass}>{busy?'Saving…':editing.id?'Save changes':'Add to slider'}</button></div></form></div>}
  </section>;
}

function AboutAdmin() {
  const [about, setAbout] = useState(DEFAULT_SITE_CONTENT.about);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  useEffect(() => {
    let active = true;
    supabase.from('site_about').select('*').eq('id','main').maybeSingle().then(({data,error:loadError}) => {
      if (!active) return;
      if (loadError) setError(explainSiteError(loadError));
      else if (data) setAbout({heading:data.heading,paragraphs:data.paragraphs||[],stats:data.stats||[],photos:data.photos||[]});
      setLoading(false);
    });
    return () => { active=false; };
  }, []);
  const save = async (event) => { event.preventDefault(); setBusy(true); setError(''); setNotice(''); try { await saveAbout(about); setNotice('About Us content saved.'); } catch (saveError) { setError(explainSiteError(saveError)); } finally { setBusy(false); } };
  const updatePhoto = (index,key,value) => setAbout((current)=>({...current,photos:current.photos.map((photo,i)=>i===index?{...photo,[key]:value}:photo)}));
  const upload = async (index,file) => { setBusy(true);setError('');try{updatePhoto(index,'src',await uploadSiteImage(file,'about'));}catch(uploadError){setError(explainSiteError(uploadError));}finally{setBusy(false);}};
  if (loading) return <p className="mt-7 text-sm text-slate-500" role="status">Loading About Us content…</p>;
  return <form onSubmit={save} className="mt-7 space-y-5"><header className="border-b border-slate-200 pb-5"><h2 className="text-2xl font-extrabold">About Us</h2><p className="mt-1 text-sm text-slate-600">Edit the company text, statistics, and existing photos.</p></header><label className="block text-sm font-bold">Heading<input value={about.heading} onChange={(event)=>setAbout({...about,heading:event.target.value})} className={inputClass}/></label><div><div className="flex items-center justify-between"><h3 className="text-sm font-bold">Paragraphs</h3><button type="button" onClick={()=>setAbout({...about,paragraphs:[...about.paragraphs,'']})} className="rounded border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-800">+ Add paragraph</button></div>{about.paragraphs.map((paragraph,index)=><div key={index} className="mt-2 flex gap-2"><textarea rows="4" value={paragraph} onChange={(event)=>setAbout({...about,paragraphs:about.paragraphs.map((item,i)=>i===index?event.target.value:item)})} className="w-full rounded-lg border border-slate-300 p-3 text-sm"/><button type="button" onClick={()=>setAbout({...about,paragraphs:about.paragraphs.filter((_,i)=>i!==index)})} className="rounded border border-red-200 px-3 text-xs font-bold text-red-700">Remove</button></div>)}</div><div><div className="flex items-center justify-between"><h3 className="text-sm font-bold">Stats</h3><button type="button" onClick={()=>setAbout({...about,stats:[...about.stats,['','']]})} className="rounded border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-800">+ Add stat</button></div>{about.stats.map(([value,label],index)=><div key={index} className="mt-2 grid gap-2 sm:grid-cols-[1fr_2fr_auto]"><input aria-label="Stat value" value={value} onChange={(event)=>setAbout({...about,stats:about.stats.map((row,i)=>i===index?[event.target.value,row[1]]:row)})} className="rounded-lg border px-3 py-2 text-sm"/><input aria-label="Stat label" value={label} onChange={(event)=>setAbout({...about,stats:about.stats.map((row,i)=>i===index?[row[0],event.target.value]:row)})} className="rounded-lg border px-3 py-2 text-sm"/><button type="button" onClick={()=>setAbout({...about,stats:about.stats.filter((_,i)=>i!==index)})} className="rounded border border-red-200 px-3 text-xs font-bold text-red-700">Remove</button></div>)}</div><div><h3 className="text-sm font-bold">Photos</h3><div className="mt-2 grid gap-3 md:grid-cols-2">{about.photos.map((photo,index)=><article key={`${photo.section}-${index}`} className="rounded-xl border border-slate-200 bg-white p-3"><img src={photo.src} alt="" className="h-32 w-full rounded-lg bg-slate-50 object-cover"/><label className="mt-2 block text-xs font-bold">Image path<input value={photo.src} onChange={(event)=>updatePhoto(index,'src',event.target.value)} className={inputClass}/></label><label className="mt-2 block text-xs font-bold">Caption<input value={photo.caption} onChange={(event)=>updatePhoto(index,'caption',event.target.value)} className={inputClass}/></label><label className="mt-2 block text-xs font-bold">Alt text<input value={photo.alt} onChange={(event)=>updatePhoto(index,'alt',event.target.value)} className={inputClass}/></label><label className="mt-2 block text-xs font-bold">Replace photo<input type="file" accept="image/*" onChange={(event)=>event.target.files?.[0]&&upload(index,event.target.files[0])} className={inputClass}/></label></article>)}</div></div><Notice error={error} notice={notice}/><div className="flex justify-end"><button disabled={busy} className={buttonClass}>{busy?'Saving…':'Save About Us'}</button></div></form>;
}

function SettingsAdmin() {
  const [settings, setSettings] = useState(DEFAULT_SITE_CONTENT.settings);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  useEffect(() => { let active=true;supabase.from('site_settings').select('*').eq('id','main').maybeSingle().then(({data,error:loadError})=>{if(!active)return;if(loadError)setError(explainSiteError(loadError));else if(data)setSettings({name:data.name,phone:data.phone,phoneDisplay:data.phone_display,phone2:data.phone2,wechatPhone:data.wechat_phone,email:data.email,address:data.address,facebook:data.facebook,instagram:data.instagram,youtube:data.youtube,logo:data.logo_path});setLoading(false);});return()=>{active=false;};},[]);
  const save = async(event)=>{event.preventDefault();setBusy(true);setError('');setNotice('');try{await saveSettings(settings);setNotice('Settings saved.');}catch(saveError){setError(explainSiteError(saveError));}finally{setBusy(false);}};
  const upload = async(file)=>{setBusy(true);setError('');try{setSettings({...settings,logo:await uploadSiteImage(file,'logo')});}catch(uploadError){setError(explainSiteError(uploadError));}finally{setBusy(false);}};
  if(loading)return <p className="mt-7 text-sm text-slate-500" role="status">Loading settings…</p>;
  const fields=[['name','Company name'],['phone','Main phone number'],['phoneDisplay','Phone display text'],['phone2','Second phone number'],['wechatPhone','WeChat phone'],['email','Email'],['address','Address'],['facebook','Facebook URL'],['instagram','Instagram URL'],['youtube','YouTube URL']];
  return <form onSubmit={save} className="mt-7"><header className="border-b border-slate-200 pb-5"><h2 className="text-2xl font-extrabold">Settings</h2><p className="mt-1 text-sm text-slate-600">Update contact details, social links, and the site logo.</p></header><div className="mt-5 grid gap-4 sm:grid-cols-2">{fields.map(([key,label])=><label key={key} className="block text-sm font-bold">{label}<input required={['name','phone','email'].includes(key)} type={key==='email'?'email':'text'} value={settings[key]} onChange={(event)=>setSettings({...settings,[key]:event.target.value})} className={inputClass}/></label>)}</div><div className="mt-5 rounded-xl border border-slate-200 bg-white p-4"><p className="text-sm font-bold">Logo</p><img src={settings.logo} alt="Logo preview" className="mt-3 h-16 max-w-full rounded bg-slate-50 object-contain p-2"/><label className="mt-3 block text-sm font-bold">Logo image path<input value={settings.logo} onChange={(event)=>setSettings({...settings,logo:event.target.value})} className={inputClass}/></label><label className="mt-3 block text-sm font-bold">Upload logo<input type="file" accept="image/*" onChange={(event)=>event.target.files?.[0]&&upload(event.target.files[0])} className={inputClass}/></label></div><Notice error={error} notice={notice}/><div className="mt-5 flex justify-end"><button disabled={busy} className={buttonClass}>{busy?'Saving…':'Save settings'}</button></div></form>;
}

export default function SiteContentAdmin({ page }) {
  if (page === 'Overview') return <OverviewAdmin />;
  if (page === 'Categories') return <CategoriesAdmin />;
  if (page === 'Slider') return <SliderAdmin />;
  if (page === 'About Us') return <AboutAdmin />;
  if (page === 'Settings') return <SettingsAdmin />;
  return <p className="mt-7 text-sm text-slate-500" role="status">Choose a dashboard page.</p>;
}
