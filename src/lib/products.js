import { supabase } from './supabase';
import { PAGE_CARDS } from '../data/productCardGroups';

const PRODUCT_IMAGE_BUCKET = 'product-images';
const SIGNED_URL_SECONDS = 60 * 60 * 24;
const PRODUCT_CACHE_MS = 30_000;
const PRODUCT_COLUMNS = 'id, name, category, card_group, page_card_id, description, image_path, gallery_images, specifications, sort_order, is_visible, show_in_slider';
const productCache = new Map();

export const isStoredProductImage = (path = '') => path.startsWith('products/');

export function explainProductError(error) {
  const message = error?.message || 'Something went wrong while working with products.';
  if (/card_group|page_card_id|show_in_slider|schema cache|column .* does not exist|could not find the .* column/i.test(message)) {
    return 'Supabase is missing the latest product fields. Run the current supabase.sql in Supabase SQL Editor, then refresh this page.';
  }
  if (/bucket not found|product-images/i.test(message) && /bucket|not found|does not exist/i.test(message)) {
    return 'The product image bucket is missing. Run the current supabase.sql in Supabase SQL Editor, then try again.';
  }
  if (/row-level security|permission denied|not authorized|42501/i.test(message)) {
    return 'Supabase blocked this change. Make sure you are signed in as the GreenTech admin and that the latest supabase.sql policies have been run.';
  }
  return message;
}

function mapProduct(row, imageResult) {
  const privateImage = isStoredProductImage(row.image_path);
  return {
    id: Number(row.id),
    name: row.name,
    cat: row.category,
    cardGroup: row.card_group || '',
    pageCardId: row.page_card_id || '',
    img: privateImage ? imageResult?.signedUrl || null : row.image_path,
    imagePath: row.image_path,
    galleryImagePaths: Array.isArray(row.gallery_images) ? row.gallery_images : [],
    galleryImages: (Array.isArray(row.gallery_images) ? row.gallery_images : []).map((path) => isStoredProductImage(path) ? imageResults?.get(path)?.signedUrl || null : path).filter(Boolean),
    imageError: privateImage && !imageResult?.signedUrl
      ? imageResult?.error || 'The product image could not be opened.'
      : '',
    desc: row.description || '',
    details: Array.isArray(row.specifications) ? row.specifications : [],
    sortOrder: row.sort_order,
    isVisible: row.is_visible,
    showInSlider: row.show_in_slider,
  };
}

async function mapProductsWithImages(rows) {
  const paths = [...new Set(rows.flatMap((row) => [row.image_path, ...(Array.isArray(row.gallery_images) ? row.gallery_images : [])]).filter(isStoredProductImage))];
  const imageResults = new Map();

  if (paths.length) {
    try {
      const { data, error } = await supabase.storage
        .from(PRODUCT_IMAGE_BUCKET)
        .createSignedUrls(paths, SIGNED_URL_SECONDS);
      if (error) throw error;
      for (const result of data || []) {
        imageResults.set(result.path, {
          signedUrl: result.signedUrl || result.signedURL || null,
          error: result.error || '',
        });
      }
    } catch (error) {
      const message = error.message || 'Supabase could not create a signed product image URL.';
      for (const path of paths) imageResults.set(path, { signedUrl: null, error: message });
    }
  }

  return rows.map((row) => mapProduct(row, imageResults.get(row.image_path)));
}

export async function fetchProducts({ category, cardGroup, pageCardId, cache = true } = {}) {
  if (!supabase) throw new Error('Supabase is not configured. Check the project URL and publishable key in .env.');

  const fixedCardId = pageCardId || PAGE_CARDS.find((card) => card.category === category && card.name === cardGroup)?.id;
  const cacheKey = category ? `category:${category}:card:${fixedCardId || '*'}` : 'all-products';
  if (cache) {
    const cached = productCache.get(cacheKey);
    if (cached && Date.now() - cached.createdAt < PRODUCT_CACHE_MS) return cached.promise;
    productCache.delete(cacheKey);
  }

  const promise = (async () => {
    let query = supabase.from('products').select(PRODUCT_COLUMNS).order('sort_order').order('id');
    if (category) query = query.eq('category', category);
    if (fixedCardId) query = query.eq('page_card_id', fixedCardId);
    // Fixed-card routes only fetch products assigned to that immutable card ID.
    const { data, error } = await query;
    if (error) throw error;
    return mapProductsWithImages(data || []);
  })();

  if (cache) productCache.set(cacheKey, { createdAt: Date.now(), promise });
  try {
    return await promise;
  } catch (error) {
    if (cache) productCache.delete(cacheKey);
    throw error;
  }
}

export async function fetchProductById(productId) {
  if (!supabase) throw new Error('Supabase is not configured. Check the project URL and publishable key in .env.');
  const id = Number(productId);
  if (!Number.isSafeInteger(id) || id < 1) return null;

  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;

  const [product] = await mapProductsWithImages([data]);
  return product;
}

export function invalidateProductsCache() {
  productCache.clear();
}

export function toProductRow(product) {
  return {
    name: product.name.trim(),
    category: product.category.trim(),
    card_group: product.cardGroup || null,
    page_card_id: product.pageCardId || null,
    description: product.description.trim(),
    image_path: product.imagePath,
    gallery_images: product.galleryImagePaths || [],
    specifications: product.specifications
      .map(({ group = '', label = '', value = '' }) => ({
        group: group.trim(),
        label: label.trim(),
        value: value.trim(),
      }))
      .filter((row) => row.label || row.value),
    sort_order: product.sortOrder,
    is_visible: product.isVisible,
    show_in_slider: product.showInSlider,
  };
}

