import { i18nText } from './i18n-text.js';

/**
 * pantry-categories.js — canonical category list for pantry items.
 *
 * Stored value is the lowercase id ("spice", "dairy", etc.) so filters
 * survive locale changes; the label is what we show to the user.
 *
 * Category is optional on every pantry row — the user can leave it
 * unset (null) and the row sorts under "Uncategorized".
 */
export const PANTRY_CATEGORIES = [
  { id: 'produce',   get label() { return i18nText('pantry-categories_ext.produce'); },          icon: 'eco' },
  { id: 'meat',      get label() { return i18nText('pantry-categories_ext.meat'); },             icon: 'restaurant' },
  { id: 'poultry',   get label() { return i18nText('pantry-categories_ext.poultry'); },          icon: 'egg_alt' },
  { id: 'seafood',   get label() { return i18nText('pantry-categories_ext.seafood'); },          icon: 'set_meal' },
  { id: 'dairy',     get label() { return i18nText('pantry-categories_ext.dairy_eggs'); },     icon: 'local_drink' },
  { id: 'grain',     get label() { return i18nText('pantry-categories_ext.grains_pasta'); },   icon: 'grain' },
  { id: 'baking',    get label() { return i18nText('pantry-categories_ext.baking'); },           icon: 'cake' },
  { id: 'spice',     get label() { return i18nText('pantry-categories_ext.spices_herbs'); },   icon: 'local_florist' },
  { id: 'condiment', get label() { return i18nText('pantry-categories_ext.condiments'); },       icon: 'lunch_dining' },
  { id: 'oil',       get label() { return i18nText('pantry-categories_ext.oils_vinegar'); },   icon: 'opacity' },
  { id: 'canned',    get label() { return i18nText('pantry-categories_ext.canned_jarred'); },  icon: 'inventory_2' },
  { id: 'frozen',    get label() { return i18nText('pantry-categories_ext.frozen'); },           icon: 'ac_unit' },
  { id: 'beverage',  get label() { return i18nText('pantry-categories_ext.beverages'); },        icon: 'local_cafe' },
  { id: 'snack',     get label() { return i18nText('pantry-categories_ext.snacks'); },           icon: 'cookie' },
  { id: 'other',     get label() { return i18nText('pantry-categories_ext.other'); },            icon: 'kitchen' },
];

const _byId = new Map(PANTRY_CATEGORIES.map(c => [c.id, c]));

export function categoryLabel(id) {
  if (!id) return i18nText('pantry_ext.uncategorized_2');
  // Server hydrate now returns the joined category as an object
  // ({ id, name, slug, icon, color }) instead of a slug string. Be
  // defensive so callers passing either shape keep working. Without
  // this, an object id misses the Map lookup and the caller renders
  // `[object Object]` as the label.
  if (typeof id === 'object') return id.name || id.label || i18nText('pantry-categories_ext.uncategorized');
  return _byId.get(id)?.label || id;
}

export function categoryIcon(id) {
  if (!id) return 'help';
  if (typeof id === 'object') return id.icon || 'kitchen';
  return _byId.get(id)?.icon || 'kitchen';
}
