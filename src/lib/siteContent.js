import { supabase } from './supabase';
import { ABOUT, CATEGORIES, SITE, SLIDES } from '../data/siteData';
import { PAGE_CARDS, PRODUCT_CARD_GROUPS } from '../data/productCardGroups';

export const DEFAULT_SITE_CONTENT = {
  settings: { ...SITE, logo: '/images/logo-clean.png' },
  slides: SLIDES.map((slide, index) => ({ ...slide, sort_order: (index + 1) * 10, is_visible: true })),
  about: {
    ...ABOUT,
    photos: [
      { section: 'hero', src: '/about/factory.jpg', alt: 'Chargers and aging test cabinets at the factory', caption: '' },
      { section: 'products', src: '/about/motors.jpg', alt: 'Motors', caption: 'Motors' },
      { section: 'products', src: '/about/chargers.jpg', alt: 'Battery chargers', caption: 'Battery chargers' },
      { section: 'products', src: '/about/expo.jpg', alt: 'Discussing lithium batteries at an expo', caption: 'Discussing lithium batteries at an expo' },
      { section: 'factory', src: '/about/line.jpg', alt: 'Production line', caption: 'Production line' },
      { section: 'factory', src: '/about/loading.jpg', alt: 'Container loading', caption: 'Container loading' },
      { section: 'china', src: '/about/china-factory.png', alt: 'Hongjian Electronic China factory exterior, showroom and reception', caption: '' },
      { section: 'partners', src: '/about/team.jpg', alt: 'At the Hongjian Electronic office', caption: 'At the Hongjian Electronic office' },
      { section: 'partners', src: '/about/team2.jpg', alt: 'With the Hongjian Electronic team', caption: 'With the Hongjian Electronic team' },
      { section: 'partners', src: '/about/partner.jpg', alt: 'Factory visit', caption: 'Factory visit' },
      { section: 'partners2', src: '/about/vehicles.jpg', alt: 'Electric three-wheelers ready for delivery', caption: 'Electric three-wheelers ready for delivery' },
      { section: 'partners2', src: '/about/shanghai.jpg', alt: 'Visit to Shanghai', caption: 'Visit to Shanghai' },
    ],
  },
  categories: CATEGORIES.filter((category) => category !== 'All').map((name, index) => ({ name, sort_order: index * 10, is_visible: true, is_locked: Object.hasOwn(PRODUCT_CARD_GROUPS, name) })),
  pageCards: PAGE_CARDS.map((card, index) => ({ ...card, image_path: card.image, sort_order: (index + 1) * 10 })),
};

export function explainSiteError(error) {
  const message = error?.message || 'Unable to load or save site content.';
  if (/bucket not found|site-content/i.test(message) && /bucket|not found|does not exist/i.test(message)) {
    return 'The site-content image bucket is missing. In Supabase, open Storage, choose New bucket, name it site-content, and turn on Public bucket. Then add an INSERT policy for authenticated users where auth.jwt() ->> \'email\' = \'asgreen013@gmail.com\'.';
  }
  if (/does not exist|schema cache|relation .* not found/i.test(message)) return 'The Phase 3 tables are missing. Run the updated supabase.sql in Supabase SQL Editor, then refresh.';
  if (/row-level security|permission denied|not authorized|42501/i.test(message)) return 'Supabase blocked this action. Sign in with the GreenTech admin account and check the Phase 3 policies.';
  return message;
}

export function explainSiteUploadError(error) {
  const message = error?.message || '';
  if (/row-level security|permission denied|not authorized|42501/i.test(message)) {
    return "Supabase Storage blocked this image upload. In Storage > site-content > Policies, add an INSERT policy for authenticated users with this check: bucket_id = 'site-content' AND (select public.is_greentech_admin()). Then sign out and back in.";
  }
  return explainSiteError(error);
}

export async function fetchSiteContent() {
  if (!supabase) throw new Error('Supabase is not configured. Check the project URL and publishable key in .env.');
  const [settingsResult, slidesResult, aboutResult, categoriesResult, cardsResult] = await Promise.all([
    supabase.from('site_settings').select('*').eq('id', 'main').maybeSingle(),
    supabase.from('site_slides').select('*').eq('is_visible', true).order('sort_order').order('id'),
    supabase.from('site_about').select('*').eq('id', 'main').maybeSingle(),
    supabase.from('site_categories').select('*').eq('is_visible', true).order('sort_order').order('name'),
    supabase.from('site_page_cards').select('*').order('sort_order').order('id'),
  ]);
  const failure = [settingsResult, slidesResult, aboutResult, categoriesResult, cardsResult].find((result) => result.error);
  if (failure) throw failure.error;
  const settings = settingsResult.data || DEFAULT_SITE_CONTENT.settings;
  const aboutRow = aboutResult.data;
  return {
    settings: {
      name: settings.name || SITE.name,
      phone: settings.phone || SITE.phone,
      phoneDisplay: settings.phone_display || SITE.phoneDisplay,
      phone2: settings.phone2 || SITE.phone2,
      wechatPhone: settings.wechat_phone || SITE.wechatPhone,
      email: settings.email || SITE.email,
      address: settings.address || SITE.address,
      facebook: settings.facebook || SITE.facebook,
      instagram: settings.instagram || SITE.instagram,
      youtube: settings.youtube || SITE.youtube,
      logo: settings.logo_path || DEFAULT_SITE_CONTENT.settings.logo,
    },
    slides: (slidesResult.data || []).map((row) => ({ ...row, src: row.image_path, href: row.href || '/', detailsHref: row.details_href || '' })),
    about: aboutRow ? { heading: aboutRow.heading, paragraphs: aboutRow.paragraphs || [], stats: aboutRow.stats || [], photos: aboutRow.photos || [] } : DEFAULT_SITE_CONTENT.about,
    categories: categoriesResult.data?.length ? categoriesResult.data : DEFAULT_SITE_CONTENT.categories,
    pageCards: cardsResult.data?.length ? cardsResult.data : DEFAULT_SITE_CONTENT.pageCards,
  };
}

export async function uploadSiteImage(file, prefix = 'site') {
  if (!supabase) throw new Error('Supabase is not configured.');
  if (!file?.type?.startsWith('image/') || file.size > 8 * 1024 * 1024) throw new Error('Choose an image smaller than 8 MB.');
  const extension = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
  const path = `${prefix}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from('site-content').upload(path, file, { cacheControl: '3600', contentType: file.type, upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from('site-content').getPublicUrl(path);
  return data.publicUrl;
}

export function toSettingsRow(settings) {
  return {
    id: 'main', name: settings.name.trim(), phone: settings.phone.trim(), phone_display: settings.phoneDisplay.trim(),
    phone2: settings.phone2.trim(), wechat_phone: settings.wechatPhone.trim(), email: settings.email.trim(), address: settings.address.trim(),
    facebook: settings.facebook.trim(), instagram: settings.instagram.trim(), youtube: settings.youtube.trim(), logo_path: settings.logo.trim(),
  };
}

export async function saveSettings(settings) {
  const { error } = await supabase.from('site_settings').upsert(toSettingsRow(settings), { onConflict: 'id' });
  if (error) throw error;
}

export async function fetchCategories({ includeHidden = false } = {}) {
  if (!supabase) throw new Error('Supabase is not configured.');
  let query = supabase.from('site_categories').select('*').order('sort_order').order('name');
  if (!includeHidden) query = query.eq('is_visible', true);
  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

export async function saveAbout(about) {
  const { error } = await supabase.from('site_about').upsert({ id: 'main', heading: about.heading, paragraphs: about.paragraphs, stats: about.stats, photos: about.photos }, { onConflict: 'id' });
  if (error) throw error;
}
