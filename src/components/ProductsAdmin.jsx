import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES } from '../data/siteData';
import { PRODUCT_CARD_GROUPS } from '../data/productCardGroups';
import { explainProductError, fetchProducts, invalidateProductsCache, isStoredProductImage, toProductRow } from '../lib/products';
import { supabase } from '../lib/supabase';
import { fetchCategories } from '../lib/siteContent';

const BUCKET = 'product-images';
const emptyProduct = (sortOrder, selectedCard, unassignedOnly) => ({
  name: '', category: selectedCard?.category || (unassignedOnly ? 'Digital Display Chargers' : 'Chargers'), description: '', imagePath: '', imageFile: null,
  galleryImagePaths: [], galleryFiles: Array(4).fill(null), specifications: [], sortOrder, isVisible: true, showInSlider: false, cardGroup: selectedCard?.name || (unassignedOnly ? '' : PRODUCT_CARD_GROUPS.Chargers[0]), pageCardId: selectedCard?.id || '',
});

function ProductForm({ initialProduct, categoryOptions, selectedCard, onClose, onSave, busy, error }) {
  const [form, setForm] = useState(() => ({ ...initialProduct, specifications: initialProduct.specifications.map((row) => ({ ...row })) }));
  const [preview, setPreview] = useState(initialProduct.imageUrl || initialProduct.imagePath || '');
  const [galleryPreviews, setGalleryPreviews] = useState(initialProduct.galleryImages || []);

  useEffect(() => {
    if (!form.imageFile) {
      setPreview(initialProduct.imageUrl || form.imagePath || '');
      return undefined;
    }
    const objectUrl = URL.createObjectURL(form.imageFile);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [form.imageFile, form.imagePath, initialProduct.imagePath, initialProduct.imageUrl]);

  useEffect(() => {
    const files = form.galleryFiles || Array(4).fill(null);
    const temporaryUrls = files.map((file) => file ? URL.createObjectURL(file) : null);
    setGalleryPreviews(files.map((file, index) => temporaryUrls[index] || initialProduct.galleryImages?.[index] || ''));
    return () => temporaryUrls.forEach((url) => url && URL.revokeObjectURL(url));
  }, [form.galleryFiles, initialProduct.galleryImages]);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const updateGalleryFile = (index, file) => setForm((current) => ({
    ...current,
    galleryFiles: (current.galleryFiles || Array(4).fill(null)).map((item, itemIndex) => itemIndex === index ? file : item),
  }));
  const updateSpec = (index, key, value) => setForm((current) => ({
    ...current,
    specifications: current.specifications.map((row, rowIndex) => rowIndex === index ? { ...row, [key]: value } : row),
  }));

  return (
    <div className="fixed inset-0 z-[150] grid place-items-center bg-slate-950/60 p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget && !busy) onClose(); }}>
      <section className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="product-form-title">
        <header className="flex items-center justify-between gap-4 border-b border-slate-200 px-4 py-4 sm:px-6">
          <div><p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Product details</p><h2 id="product-form-title" className="mt-1 text-xl font-extrabold text-slate-950">{initialProduct.id ? 'Edit product' : 'Add product'}</h2></div>
          <button type="button" disabled={busy} onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-2xl text-slate-500 hover:bg-slate-100 disabled:opacity-50" aria-label="Close product form">&times;</button>
        </header>
        <form className="min-h-0 flex-1 overflow-y-auto" onSubmit={(event) => { event.preventDefault(); onSave(form); }}>
          <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_250px]">
            <div className="space-y-4">
              {selectedCard ? <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-900">Fixed page card: {selectedCard.section} / {selectedCard.name}</div> : <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-bold text-slate-800">Product name<input required maxLength={160} value={form.name} onChange={(event) => update('name', event.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" /></label>
                <label className="block text-sm font-bold text-slate-800">Category<select required value={form.category} onChange={(event) => { const category = event.target.value; setForm((current) => ({ ...current, category, cardGroup: PRODUCT_CARD_GROUPS[category]?.[0] || '', pageCardId: '' })); }} className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100">{categoryOptions.map((category) => <option key={category} value={category}>{category}</option>)}</select></label>
              </div>}
              {!selectedCard && <label className="block text-sm font-bold text-slate-800">Card inside this category<select value={form.cardGroup} onChange={(event) => setForm((current) => ({ ...current, cardGroup: event.target.value, pageCardId: '' }))} className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100">{!PRODUCT_CARD_GROUPS[form.category]?.length && <option value="">No homepage card</option>}{(PRODUCT_CARD_GROUPS[form.category] || []).map((group) => <option key={group} value={group}>{group}</option>)}</select><span className="mt-1 block text-xs font-normal leading-5 text-slate-500">{PRODUCT_CARD_GROUPS[form.category]?.length ? 'Choose which fixed homepage card contains this product.' : 'This category has no fixed homepage card.'}</span></label>}
              <label className="block text-sm font-bold text-slate-800">Description<textarea rows="10" value={form.description} onChange={(event) => update('description', event.target.value)} placeholder="Write the full product details here. You can include long descriptions and separate paragraphs." className="mt-2 min-h-64 w-full resize-y rounded-lg border border-slate-300 px-3 py-3 font-normal leading-6 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" /><span className="mt-1 block text-xs font-normal text-slate-500">Long descriptions are supported. Use a new line to start another paragraph.</span></label>
              <fieldset>
                <div className="flex items-center justify-between gap-3"><legend className="text-sm font-bold text-slate-800">Specifications</legend><button type="button" onClick={() => update('specifications', [...form.specifications, { group: '', label: '', value: '' }])} className="min-h-9 rounded-lg border border-emerald-200 px-3 text-xs font-extrabold text-emerald-800 hover:bg-emerald-50">+ Add row</button></div>
                {form.specifications.length === 0 && <p className="mt-2 rounded-lg bg-slate-50 px-3 py-3 text-xs text-slate-500">No specification rows yet. Add a row if this product needs them.</p>}
                <div className="mt-2 space-y-2">
                  {form.specifications.map((row, index) => (
                    <div key={index} className="grid gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-[0.75fr_1fr_1.15fr_auto] sm:items-end">
                      <label className="text-[11px] font-bold text-slate-600">Group (optional)<input aria-label={`Specification ${index + 1} group`} value={row.group || ''} onChange={(event) => updateSpec(index, 'group', event.target.value)} className="mt-1 min-h-10 w-full rounded-md border border-slate-300 bg-white px-2 text-sm font-normal" placeholder="e.g. 48V3A" /></label>
                      <label className="text-[11px] font-bold text-slate-600">Label<input aria-label={`Specification ${index + 1} label`} value={row.label || ''} onChange={(event) => updateSpec(index, 'label', event.target.value)} className="mt-1 min-h-10 w-full rounded-md border border-slate-300 bg-white px-2 text-sm font-normal" placeholder="e.g. Output voltage" /></label>
                      <label className="text-[11px] font-bold text-slate-600">Value<input aria-label={`Specification ${index + 1} value`} value={row.value || ''} onChange={(event) => updateSpec(index, 'value', event.target.value)} className="mt-1 min-h-10 w-full rounded-md border border-slate-300 bg-white px-2 text-sm font-normal" placeholder="e.g. DC 48V–58.8V" /></label>
                      <button type="button" onClick={() => update('specifications', form.specifications.filter((_, rowIndex) => rowIndex !== index))} className="min-h-10 rounded-md px-3 text-xs font-bold text-red-700 hover:bg-red-50">Remove</button>
                    </div>
                  ))}
                </div>
              </fieldset>
              <label className="flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 px-3 text-sm font-bold text-slate-800"><input type="checkbox" checked={form.isVisible} onChange={(event) => setForm((current) => ({ ...current, isVisible: event.target.checked, showInSlider: event.target.checked ? current.showInSlider : false }))} className="h-4 w-4 accent-emerald-700" />Show this product on the website</label>
              <label className="flex min-h-12 items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 px-3 py-3 text-sm font-bold text-slate-800"><input type="checkbox" checked={form.showInSlider} onChange={(event) => setForm((current) => ({ ...current, showInSlider: event.target.checked, isVisible: event.target.checked ? true : current.isVisible }))} className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-700" /><span>Show this product in the homepage slider<span className="mt-1 block text-xs font-normal leading-5 text-slate-600">Featured products are added after the current slides. Selecting this also makes the product visible on the website.</span></span></label>
            </div>

            <aside className="space-y-3">
              <p className="text-sm font-bold text-slate-800">Product image</p>
              <div className="grid aspect-[16/9] place-items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                {preview ? <img src={preview} alt="Product preview" className="h-full w-full object-contain p-2" /> : <span className="px-4 text-center text-xs text-slate-500">Choose an image to see a preview</span>}
              </div>
              <label className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center rounded-lg border border-slate-300 px-3 text-sm font-bold text-slate-700 hover:bg-slate-50">{form.imageFile ? 'Choose a different image' : form.imagePath ? 'Replace image' : 'Upload image'}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" onChange={(event) => { const file = event.target.files?.[0]; if (file) update('imageFile', file); }} /></label>
              <p className="text-xs leading-5 text-slate-500">JPG, PNG, WebP or GIF. Maximum 8 MB. Existing website images can stay as they are.</p>
            </aside>
          </div>
          {error && <p className="mx-4 mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-5 text-red-800 sm:mx-6" role="alert">{error}</p>}
          <footer className="flex flex-col-reverse justify-end gap-2 border-t border-slate-200 bg-white px-4 py-3 sm:flex-row sm:px-6">
            <button type="button" disabled={busy} onClick={onClose} className="min-h-11 rounded-lg border border-slate-300 px-5 text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50">Cancel</button>
            <button type="submit" disabled={busy} className="min-h-11 rounded-lg bg-emerald-700 px-5 text-sm font-extrabold text-white hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60">{busy ? 'Saving…' : initialProduct.id ? 'Save changes' : 'Add product'}</button>
          </footer>
        </form>
      </section>
    </div>
  );
}

export default function ProductsAdmin({ selectedCard = null, unassignedOnly = false }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [rowBusy, setRowBusy] = useState(null);
  const [categoryOptions, setCategoryOptions] = useState(CATEGORIES.filter((value) => value !== 'All'));

  const loadProducts = async () => {
    setLoading(true);
    setPageError('');
    try {
      setProducts(await fetchProducts({ cache: false }));
    } catch (error) {
      setPageError(explainProductError(error));
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const rows = await fetchCategories();
      if (rows.length) setCategoryOptions(rows.map((row) => row.name));
    } catch (error) {
      setPageError(explainProductError(error));
    }
  };

  useEffect(() => { loadProducts(); loadCategories(); }, []);

  const categories = useMemo(() => [...new Set([...categoryOptions, ...products.map((product) => product.cat)])].sort((a, b) => a.localeCompare(b)), [categoryOptions, products]);
  const scopedProducts = selectedCard
    ? products.filter((product) => product.pageCardId === selectedCard.id || (!product.pageCardId && product.cat === selectedCard.category && product.cardGroup === selectedCard.name))
    : unassignedOnly ? products.filter((product) => !product.pageCardId) : products;
  const filteredProducts = scopedProducts.filter((product) => `${product.name} ${product.cat}`.toLowerCase().includes(search.trim().toLowerCase()));
  const visibleCount = scopedProducts.filter((product) => product.isVisible).length;

  const startNew = () => {
    setFormError('');
    setEditing({ ...emptyProduct(products.reduce((maximum, product) => Math.max(maximum, product.sortOrder), 0) + 10, selectedCard, unassignedOnly), id: null, imageUrl: '' });
  };

  const startEdit = (product) => {
    setFormError('');
    setEditing({ ...product, description: product.desc, imageFile: null, imageUrl: product.img, specifications: product.details });
  };

  const saveProduct = async (form) => {
    if (selectedCard) form = { ...form, category: selectedCard.category, cardGroup: selectedCard.name, pageCardId: selectedCard.id };
    setSaving(true);
    setFormError('');
    let uploadedPath = '';
    try {
      if (!form.name.trim() || !form.category.trim()) throw new Error('Product name and category are required.');
      if (form.imageFile && (!form.imageFile.type.startsWith('image/') || form.imageFile.size > 8 * 1024 * 1024)) throw new Error('Choose a supported image smaller than 8 MB.');
      if (!form.imageFile && !form.imagePath) throw new Error('A product image is required. Click Upload image and choose a JPG, PNG, WebP, or GIF file, then save again.');

      let imagePath = form.imagePath;
      if (form.imageFile) {
        const extension = form.imageFile.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
        uploadedPath = `products/${crypto.randomUUID()}.${extension}`;
        const { error: uploadError } = await supabase.storage.from(BUCKET).upload(uploadedPath, form.imageFile, { cacheControl: '3600', contentType: form.imageFile.type, upsert: false });
        if (uploadError) throw uploadError;
        imagePath = uploadedPath;
      }

      const row = toProductRow({ ...form, imagePath });
      const result = form.id
        ? await supabase.from('products').update(row).eq('id', form.id).select('id').single()
        : await supabase.from('products').insert(row).select('id').single();
      if (result.error) throw result.error;

      if (form.imageFile && form.imagePath && isStoredProductImage(form.imagePath)) {
        await supabase.storage.from(BUCKET).remove([form.imagePath]);
      }
      invalidateProductsCache();
      setEditing(null);
      setNotice(form.id ? 'Product changes saved.' : 'Product added.');
      await loadProducts();
    } catch (error) {
      if (uploadedPath) await supabase.storage.from(BUCKET).remove([uploadedPath]);
      setFormError(explainProductError(error));
    } finally {
      setSaving(false);
    }
  };

  const setVisibility = async (product) => {
    setRowBusy(product.id);
    setPageError('');
    setNotice('');
    const { error } = await supabase.from('products').update({ is_visible: !product.isVisible }).eq('id', product.id);
    if (error) setPageError(explainProductError(error));
    else {
      invalidateProductsCache();
      setProducts((current) => current.map((item) => item.id === product.id ? { ...item, isVisible: !product.isVisible } : item));
      setNotice(product.isVisible ? 'Product hidden from the website.' : 'Product is now visible on the website.');
    }
    setRowBusy(null);
  };

  const deleteProduct = async (product) => {
    if (!window.confirm(`Delete “${product.name}”? This cannot be undone.`)) return;
    setRowBusy(product.id);
    setPageError('');
    setNotice('');
    const { error } = await supabase.from('products').delete().eq('id', product.id);
    if (error) setPageError(explainProductError(error));
    else {
      invalidateProductsCache();
      if (isStoredProductImage(product.imagePath)) await supabase.storage.from(BUCKET).remove([product.imagePath]);
      setProducts((current) => current.filter((item) => item.id !== product.id));
      setNotice('Product deleted.');
    }
    setRowBusy(null);
  };

  const moveProduct = async (product, direction) => {
    const cardProducts = selectedCard
      ? products.filter((item) => item.pageCardId === selectedCard.id || (!item.pageCardId && item.cat === selectedCard.category && item.cardGroup === selectedCard.name))
      : unassignedOnly ? products.filter((item) => !item.pageCardId) : products;
    const index = cardProducts.findIndex((item) => item.id === product.id);
    const neighbor = cardProducts[index + direction];
    if (!neighbor) return;
    setRowBusy(product.id);
    setPageError('');
    setNotice('');
    const [first, second] = await Promise.all([
      supabase.from('products').update({ sort_order: neighbor.sortOrder }).eq('id', product.id),
      supabase.from('products').update({ sort_order: product.sortOrder }).eq('id', neighbor.id),
    ]);
    if (first.error || second.error) setPageError(explainProductError(first.error || second.error));
    else {
      invalidateProductsCache();
      setProducts((current) => current.map((item) => item.id === product.id ? { ...item, sortOrder: neighbor.sortOrder } : item.id === neighbor.id ? { ...item, sortOrder: product.sortOrder } : item));
      setNotice('Product order updated.');
    }
    setRowBusy(null);
  };

  return (
    <section className="mt-7">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">Product catalogue</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">{selectedCard ? selectedCard.name : unassignedOnly ? 'Unassigned products' : 'Products'}</h2><p className="mt-1 text-sm text-slate-600">{selectedCard ? `Products inside ${selectedCard.section} / ${selectedCard.name}.` : unassignedOnly ? 'These existing products do not currently point to a fixed page card.' : 'Add product details, update images, and control what visitors can see.'}</p></div>
        <button type="button" onClick={startNew} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-extrabold text-white shadow-sm hover:bg-emerald-800"><span aria-hidden="true">+</span> Add product</button>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">All products</p><p className="mt-1 text-2xl font-extrabold text-slate-950">{loading ? '—' : products.length}</p></div>
        <div className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Visible on site</p><p className="mt-1 text-2xl font-extrabold text-emerald-700">{loading ? '—' : visibleCount}</p></div>
        <div className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Categories used</p><p className="mt-1 text-2xl font-extrabold text-slate-950">{loading ? '—' : new Set(products.map((product) => product.cat)).size}</p></div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="sr-only" htmlFor="product-search">Search products</label><input id="product-search" type="search" placeholder="Search products or categories…" value={search} onChange={(event) => setSearch(event.target.value)} className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 sm:max-w-sm" />
        <button type="button" onClick={loadProducts} disabled={loading} className="min-h-10 rounded-lg border border-slate-300 px-3 text-sm font-bold text-slate-700 hover:bg-white disabled:opacity-50">{loading ? 'Loading…' : 'Refresh list'}</button>
      </div>
      {pageError && <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-5 text-red-800" role="alert">{pageError}</p>}
      {notice && !pageError && <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm leading-5 text-emerald-800" role="status">{notice}</p>}

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {loading ? <p className="p-6 text-sm font-semibold text-slate-600" role="status">Loading products…</p> : filteredProducts.length === 0 ? <p className="p-6 text-sm text-slate-600">{products.length ? 'No products match your search.' : 'No products found. Run the Phase 2 SQL in Supabase to load the existing catalogue.'}</p> : (
          <>
          <div className="grid gap-3 p-3 sm:grid-cols-2 lg:hidden">
            {filteredProducts.map((product, index) => (
              <article key={product.id} className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                <div className="flex min-w-0 items-center gap-3">
                  <img src={product.img} alt="" className="h-16 w-20 shrink-0 rounded-lg border border-slate-200 bg-slate-50 object-contain p-1" />
                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-sm font-extrabold leading-5 text-slate-900">{product.name}</h3>
                    <p className="mt-1 break-words text-xs text-slate-500">{product.cat}</p>
                    <span className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[10px] font-extrabold ${product.isVisible ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>{product.isVisible ? 'Visible' : 'Hidden'}</span>
                  </div>
                </div>
                {product.cardGroup && <p className="mt-2 truncate text-xs text-slate-500">Card: {product.cardGroup}</p>}
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs font-semibold text-slate-500">Order</span>
                  <div className="flex gap-2">
                    <button type="button" disabled={index === 0 || rowBusy === product.id} onClick={() => moveProduct(product, -1)} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-base font-bold disabled:opacity-40" aria-label={`Move ${product.name} up`}>&uarr;</button>
                    <button type="button" disabled={index === filteredProducts.length - 1 || rowBusy === product.id} onClick={() => moveProduct(product, 1)} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-base font-bold disabled:opacity-40" aria-label={`Move ${product.name} down`}>&darr;</button>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <button type="button" disabled={rowBusy === product.id} onClick={() => setVisibility(product)} className="min-h-10 rounded-lg border border-slate-300 px-2 text-xs font-bold text-slate-700 disabled:opacity-50">{product.isVisible ? 'Hide' : 'Show'}</button>
                  <button type="button" onClick={() => startEdit(product)} className="min-h-10 rounded-lg border border-emerald-200 px-2 text-xs font-bold text-emerald-800">Edit</button>
                  <button type="button" disabled={rowBusy === product.id} onClick={() => deleteProduct(product)} className="min-h-10 rounded-lg border border-red-200 px-2 text-xs font-bold text-red-700 disabled:opacity-50">Delete</button>
                </div>
              </article>
            ))}
          </div>
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[790px] border-collapse text-left text-sm">
              <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Product</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Order</th><th className="px-4 py-3 text-right">Actions</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProducts.map((product, index) => (
                  <tr key={product.id} className="align-middle hover:bg-slate-50/70">
                    <td className="px-4 py-3"><div className="flex min-w-0 items-center gap-3"><img src={product.img} alt="" className="h-12 w-14 shrink-0 rounded-lg border border-slate-200 bg-white object-contain p-1" /><div className="min-w-0"><p className="max-w-[230px] truncate font-bold text-slate-900">{product.name}</p><p className="mt-0.5 text-xs text-slate-500">ID {product.id}</p></div></div></td>
                    <td className="px-4 py-3 text-slate-700"><span>{product.cat}</span>{product.cardGroup && <span className="mt-1 block text-xs text-slate-500">Card: {product.cardGroup}</span>}</td>
                    <td className="px-4 py-3"><span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-extrabold ${product.isVisible ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>{product.isVisible ? 'Visible' : 'Hidden'}</span></td>
                    <td className="px-4 py-3"><div className="flex items-center gap-1"><button type="button" disabled={index === 0 || rowBusy === product.id} onClick={() => moveProduct(product, -1)} className="grid h-8 w-8 place-items-center rounded-md border border-slate-200 font-bold hover:bg-slate-100 disabled:opacity-40" aria-label={`Move ${product.name} up`}>↑</button><button type="button" disabled={index === filteredProducts.length - 1 || rowBusy === product.id} onClick={() => moveProduct(product, 1)} className="grid h-8 w-8 place-items-center rounded-md border border-slate-200 font-bold hover:bg-slate-100 disabled:opacity-40" aria-label={`Move ${product.name} down`}>↓</button></div></td>
                    <td className="px-4 py-3"><div className="flex justify-end gap-2"><button type="button" disabled={rowBusy === product.id} onClick={() => setVisibility(product)} className="min-h-9 rounded-md border border-slate-300 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50">{rowBusy === product.id ? 'Working…' : product.isVisible ? 'Hide' : 'Show'}</button><button type="button" onClick={() => startEdit(product)} className="min-h-9 rounded-md border border-emerald-200 px-3 text-xs font-bold text-emerald-800 hover:bg-emerald-50">Edit</button><button type="button" disabled={rowBusy === product.id} onClick={() => deleteProduct(product)} className="min-h-9 rounded-md border border-red-200 px-3 text-xs font-bold text-red-700 hover:bg-red-50 disabled:opacity-50">Delete</button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        )}
      </div>

      {editing && <ProductForm initialProduct={editing} categoryOptions={categories} selectedCard={selectedCard} onClose={() => setEditing(null)} onSave={saveProduct} busy={saving} error={formError} />}
    </section>
  );
}
