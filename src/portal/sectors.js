// One entry per business type. Text is [Kinyarwanda, English, French].
// All figures are sample data until there is a backend.
const sales = ['Ibyacurujwe', 'Sales', 'Ventes']
const products = ['Ibicuruzwa', 'Products', 'Produits']
const reports = ['Raporo', 'Reports', 'Rapports']
const due = ['Fagitire zitarishyurwa', 'Due invoices', 'Factures impayées']
const pos = ["Aho bishyurira (POS)", 'Point of Sale', 'Point de vente']
const newSale = ['Igurisha rishya', 'New sale', 'Nouvelle vente']
const quote = ['Poroforoma', 'New quotation', 'Nouveau devis']

export const sectors = {
  supermarket: {
    menu: [pos, sales, products, ['Ububiko', 'Stock', 'Stock'], ['Raporo z’abakasha', 'Cashier reports', 'Rapports de caisse'], reports],
    total: sales, stats: [[products, '539'], [due, '0'], [['Ibyagaruwe', 'Returns', 'Retours'], 'FRW 0']],
    actions: [newSale, quote], top: ['Umuceri 5kg', 'Amavuta 1L', 'Isukari 1kg'], scale: 130000,
  },
  shop: {
    menu: [pos, sales, products, ['Ububiko', 'Stock', 'Stock'], reports],
    total: sales, stats: [[products, '86'], [due, '3'], [['Ibiri gushira', 'Low stock', 'Stock faible'], '5']],
    actions: [newSale, ['Ongeraho igicuruzwa', 'Add product', 'Ajouter un produit']], top: ['Airtime', 'Amazi', 'Umugati'], scale: 45000,
  },
  restaurant: {
    menu: [['Komande', 'Orders', 'Commandes'], ['Ameza', 'Tables', 'Tables'], ['Menu', 'Menu', 'Menu'], ['Igikoni', 'Kitchen', 'Cuisine'], reports],
    total: sales, stats: [[['Komande', 'Orders', 'Commandes'], '214'], [['Ameza afite abantu', 'Busy tables', 'Tables occupées'], '6 / 12'], [due, '1']],
    actions: [['Komande nshya', 'New order', 'Nouvelle commande'], ['Ongera kuri menu', 'Add menu item', 'Ajouter un plat']], top: ['Brochette', 'Ifiriti', 'Buffet'], scale: 90000,
  },
  gym: {
    menu: [['Abanyamuryango', 'Members', 'Membres'], ['Abinjiye', 'Check-ins', 'Entrées'], ['Abonema', 'Subscriptions', 'Abonnements'], ['Amasomo', 'Classes', 'Cours'], reports],
    total: ['Ubwishyu', 'Payments', 'Paiements'], stats: [[['Abanyamuryango', 'Members', 'Membres'], '128'], [['Abinjiye uyu munsi', 'Check-ins today', 'Entrées du jour'], '34'], [['Abonema zirangira', 'Expiring soon', 'Expirent bientôt'], '9']],
    actions: [['Umunyamuryango mushya', 'New member', 'Nouveau membre'], ['Andika uwinjiye', 'Check in', 'Enregistrer une entrée']], top: ['Buri kwezi / Monthly', 'Buri munsi / Daily'], scale: 40000,
  },
  driver: {
    menu: [['Ingendo', 'Trips', 'Courses'], ['Amafaranga yasohotse', 'Expenses', 'Dépenses'], ['Ikinyabiziga', 'Vehicle', 'Véhicule'], reports],
    total: ['Ayinjiye', 'Earnings', 'Recettes'], stats: [[['Ingendo', 'Trips', 'Courses'], '162'], [['Lisansi', 'Fuel', 'Carburant'], 'FRW 48,000'], [['Ayinjiye ukuyemo lisansi', 'Earnings after fuel', 'Recettes après carburant'], null]],
    actions: [['Urugendo rushya', 'New trip', 'Nouvelle course'], ['Andika ayasohotse', 'Add expense', 'Ajouter une dépense']], top: ['Mu mujyi / In town', 'Kure / Long distance'], scale: 18000,
  },
  other: {
    menu: [sales, ['Serivisi n’ibicuruzwa', 'Services & products', 'Services et produits'], ['Abakiriya', 'Customers', 'Clients'], reports],
    total: sales, stats: [[['Abakiriya', 'Customers', 'Clients'], '47'], [due, '4'], [['Poroforoma', 'Quotations', 'Devis'], '11']],
    actions: [newSale, quote], top: ['Serivisi A / Service A', 'Serivisi B / Service B'], scale: 60000,
  },
}
