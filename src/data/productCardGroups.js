export const PRODUCT_CARD_GROUPS = {
  'Dry Battery Chargers': ['Dry Battery Charger'],
  Chargers: ['Fast Battery Charger'],
  'Lithium Chargers': ['Lithium Battery Charger'],
  Batteries: ['Scooty Battery', 'Easy Bike Battery', 'Misuk Battery', 'IPS Battery'],
  'Motor Controllers': ['Easy Bike Motor Controller', 'Misuk Motor Controller'],
  'Lithium Accessories': ['Cell', 'BMS', 'Anderson', 'JK Display'],
  'Solar Inverters': ['Model', '1 KW'],
};

export const PAGE_CARDS = [
  { id: 'dry-battery-charger', section: 'Chargers', category: 'Dry Battery Chargers', name: 'Dry Battery Charger', image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (2).jfif', alt: 'Battery charger product' },
  { id: 'fast-battery-charger', section: 'Chargers', category: 'Chargers', name: 'Fast Battery Charger', image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6.jfif', alt: 'Blue fast battery charger' },
  { id: 'lithium-battery-charger', section: 'Chargers', category: 'Lithium Chargers', name: 'Lithium Battery Charger', image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (3).jfif', alt: 'Lithium charging product category' },
  { id: 'scooty-battery', section: 'Batteries', category: 'Batteries', name: 'Scooty Battery', image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (1).jfif', alt: 'Scooty battery' },
  { id: 'easy-bike-battery', section: 'Batteries', category: 'Batteries', name: 'Easy Bike Battery', image: '/images/Gemini_Generated_Image_ys9844ys9844ys98.jfif', alt: 'Easy bike battery' },
  { id: 'misuk-battery', section: 'Batteries', category: 'Batteries', name: 'Misuk Battery', image: '/images/Gemini_Generated_Image_sizvaasizvaasizv.jfif', alt: 'Misuk battery' },
  { id: 'ips-battery', section: 'Batteries', category: 'Batteries', name: 'IPS Battery', image: '/images/Gemini_Generated_Image_o7metvo7metvo7me.jfif', alt: 'IPS battery' },
  { id: 'easy-bike-motor-controller', section: 'Motor Controllers', category: 'Motor Controllers', name: 'Easy Bike Motor Controller', image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (1).jfif', alt: 'Easy bike motor controller' },
  { id: 'misuk-motor-controller', section: 'Motor Controllers', category: 'Motor Controllers', name: 'Misuk Motor Controller', image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (3).jfif', alt: 'Misuk motor controller' },
  { id: 'cell', section: 'Lithium Accessories', category: 'Lithium Accessories', name: 'Cell', image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (1).jfif', alt: 'Lithium battery cell accessory' },
  { id: 'bms', section: 'Lithium Accessories', category: 'Lithium Accessories', name: 'BMS', image: '/images/Gemini_Generated_Image_ys9844ys9844ys98.jfif', alt: 'Battery management system accessory' },
  { id: 'anderson', section: 'Lithium Accessories', category: 'Lithium Accessories', name: 'Anderson', image: '/images/Gemini_Generated_Image_sizvaasizvaasizv.jfif', alt: 'Anderson connector accessory' },
  { id: 'jk-display', section: 'Lithium Accessories', category: 'Lithium Accessories', name: 'JK Display', image: '/images/Gemini_Generated_Image_o7metvo7metvo7me.jfif', alt: 'JK battery display accessory' },
  { id: 'solar-model', section: 'Solar Inverters', category: 'Solar Inverters', name: 'Model', image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6.jfif', alt: 'Solar inverter model' },
  { id: 'solar-1kw', section: 'Solar Inverters', category: 'Solar Inverters', name: '1 KW', image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (3).jfif', alt: '1 kilowatt solar inverter' },
];

const PRODUCT_CARD_PRESENTATION = {
  Batteries: {
    'Scooty Battery': { image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (1).jfif', alt: 'Scooty battery' },
    'Easy Bike Battery': { image: '/images/Gemini_Generated_Image_ys9844ys9844ys98.jfif', alt: 'Easy bike battery' },
    'Misuk Battery': { image: '/images/Gemini_Generated_Image_sizvaasizvaasizv.jfif', alt: 'Misuk battery' },
    'IPS Battery': { image: '/images/Gemini_Generated_Image_o7metvo7metvo7me.jfif', alt: 'IPS battery' },
  },
  'Motor Controllers': {
    'Easy Bike Motor Controller': { image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (1).jfif', alt: 'Easy bike motor controller' },
    'Misuk Motor Controller': { image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (3).jfif', alt: 'Misuk motor controller' },
  },
  'Lithium Accessories': {
    Cell: { image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (1).jfif', alt: 'Lithium battery cell accessory' },
    BMS: { image: '/images/Gemini_Generated_Image_ys9844ys9844ys98.jfif', alt: 'Battery management system accessory' },
    Anderson: { image: '/images/Gemini_Generated_Image_sizvaasizvaasizv.jfif', alt: 'Anderson connector accessory' },
    'JK Display': { image: '/images/Gemini_Generated_Image_o7metvo7metvo7me.jfif', alt: 'JK battery display accessory' },
  },
  'Solar Inverters': {
    Model: { image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6.jfif', alt: 'Solar inverter model' },
    '1 KW': { image: '/images/Gemini_Generated_Image_dbh6sadbh6sadbh6 (3).jfif', alt: '1 kilowatt solar inverter' },
  },
};

export function productCategoryUrl(category, cardGroup = '') {
  const params = new URLSearchParams({ category });
  if (cardGroup) params.set('group', cardGroup);
  return `/products?${params.toString()}`;
}

export function getProductCards(category, storedCards = []) {
  return (PRODUCT_CARD_GROUPS[category] || []).map((group) => {
    const fixed = PAGE_CARDS.find((card) => card.category === category && card.name === group);
    const stored = storedCards.find((card) => card.id === fixed?.id);
    return { ...fixed, group, ...(PRODUCT_CARD_PRESENTATION[category]?.[group] || {}), ...(stored ? { image: stored.image_path, alt: stored.alt } : {}) };
  });
}

