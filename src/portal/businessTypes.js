// Add a business type by adding one entry here (plus its translations).
// services: true = no stock is counted. Every type also gets credit sales, so it is not listed.
// Owners are not asked about tools: each one is in the portal to use or ignore.
// A photo in public/business/<key>.webp replaces the icon.
// Text is Kinyarwanda; English and French live in i18n/translations.js.
const goods = ['staff', 'delivery']
const food = [...goods, 'expiry']

export const businessTypes = {
  shop: { name: 'Iduka', tools: food },
  supermarket: { name: 'Supermarket', tools: food },
  pharmacy: { name: 'Farumasi', tools: food },
  wholesaler: { name: 'Umuranguzi', tools: food },
  restaurant: { name: 'Resitora', tools: [...food, 'tables'] },
  bar: { name: 'Bar / Café', tools: [...food, 'tables'] },
  bakery: { name: 'Boulangerie', tools: food },
  butchery: { name: 'Ibagiro', tools: food },
  boutique: { name: 'Imyenda', tools: goods },
  electronics: { name: "Ibikoresho by'ikoranabuhanga", tools: goods },
  hardware: { name: "Ibikoresho by'ubwubatsi", tools: goods },
  stationery: { name: 'Papeteri', tools: goods },
  salon: { name: 'Salon', services: true, tools: ['staff'] },
  garage: { name: 'Igaraje', services: true, tools: ['staff'] },
  gym: { name: 'Gym', services: true, tools: ['staff'] },
  driver: { name: 'Umushoferi', services: true, tools: [] },
  other: { name: 'Ibindi', tools: food },
}

export const toolsOf = (type) => ['credit', ...businessTypes[type].tools]
