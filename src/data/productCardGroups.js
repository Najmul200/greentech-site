export const PRODUCT_CARD_GROUPS = {
  'Dry Battery Chargers': ['Dry Battery Charger'],
  Chargers: ['Fast Battery Charger'],
  'Lithium Chargers': ['Lithium Battery Charger'],
  Batteries: ['Scooty Battery', 'Easy Bike Battery', 'Misuk Battery', 'IPS Battery'],
  'Motor Controllers': ['Easy Bike Motor Controller', 'Misuk Motor Controller'],
  'Lithium Accessories': ['Cell', 'BMS', 'Anderson', 'JK Display'],
  'Solar Inverters': ['Model', '1 KW'],
};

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

export function getProductCards(category) {
  return (PRODUCT_CARD_GROUPS[category] || []).map((group) => ({
    group,
    category,
    ...(PRODUCT_CARD_PRESENTATION[category]?.[group] || {}),
  }));
}

