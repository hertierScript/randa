// Add a business type by adding one entry here (plus its translations).
// services: true = no stock is counted. auto = features always on. ask = features the owner is asked about.
// A photo in public/business/<key>.webp replaces the icon.
// Text is Kinyarwanda; English and French live in i18n/translations.js.
export const questions = {
  cashiers: 'Ufite abakasha barenze umwe?',
  credit: 'Ujya ugurisha ku ideni?',
  tables: 'Abakiriya bicara ku meza?',
}

export const businessTypes = {
  shop: { name: 'Iduka', ask: ['credit'] },
  supermarket: { name: 'Supermarket', auto: ['expiry'], ask: ['cashiers'] },
  pharmacy: { name: 'Farumasi', auto: ['expiry'] },
  wholesaler: { name: 'Umuranguzi', ask: ['credit'] },
  restaurant: { name: 'Resitora', ask: ['tables'] },
  bar: { name: 'Bar / Café', ask: ['tables', 'credit'] },
  bakery: { name: 'Boulangerie', auto: ['expiry'], ask: ['credit'] },
  butchery: { name: 'Ibagiro', auto: ['expiry'], ask: ['credit'] },
  boutique: { name: 'Imyenda', ask: ['credit'] },
  electronics: { name: "Ibikoresho by'ikoranabuhanga", ask: ['credit'] },
  hardware: { name: "Ibikoresho by'ubwubatsi", ask: ['credit'] },
  stationery: { name: "Papeteri", ask: ['credit'] },
  salon: { name: 'Salon', services: true, ask: ['cashiers'] },
  garage: { name: 'Igaraje', services: true, ask: ['credit'] },
  gym: { name: 'Gym', services: true },
  driver: { name: 'Umushoferi', services: true },
  other: { name: 'Ibindi', ask: ['credit'] },
}

export const featuresOf = (profile) => profile.features ?? businessTypes[profile.type]?.auto ?? []
