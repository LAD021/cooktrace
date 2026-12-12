import { i18nText } from './i18n-text.js';

/**
 * format.js — date / time / number formatting that respects user settings.
 *
 * Use `formatDate(input, fmt)` in components by reading `$dateFormat` from
 * the settings store and passing it through. Naïve SQLite timestamps
 * (no timezone marker) are coerced to UTC to match what the server stored.
 */

const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function _toDate(input) {
  if (input == null || input === '') return null;
  if (input instanceof Date) return input;
  if (typeof input !== 'string') {
    const d = new Date(input);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  // SQLite-naïve timestamp ("YYYY-MM-DD HH:MM:SS"): treat as UTC.
  if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}$/.test(input)) {
    const d = new Date(input.replace(' ', 'T') + 'Z');
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const d = new Date(input);
  return Number.isNaN(d.getTime()) ? null : d;
}

function _pad(n) { return n < 10 ? `0${n}` : `${n}`; }

/**
 * Format a date according to the user's `dateFormat` setting.
 *   'ISO'     → 2026-05-04
 *   'US'      → 05/04/2026
 *   'EU'      → 04/05/2026
 *   'natural' → May 4, 2026   (default fallback)
 */
export function formatDate(input, fmt = 'natural') {
  const d = _toDate(input);
  if (!d) return '';
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  switch (fmt) {
    case 'ISO': return `${y}-${_pad(m)}-${_pad(day)}`;
    case 'US':  return `${_pad(m)}/${_pad(day)}/${y}`;
    case 'EU':  return `${_pad(day)}/${_pad(m)}/${y}`;
    case 'natural':
    default:    return `${MONTHS_SHORT[d.getMonth()]} ${day}, ${y}`;
  }
}

/**
 * Smart "updated" formatter — shows relative time for recent edits,
 * absolute date once it's been a while. Threshold is 7 days.
 */
export function formatUpdated(input, fmt = 'natural') {
  const d = _toDate(input);
  if (!d) return '';
  const ageDays = (Date.now() - d.getTime()) / 86400000;
  if (ageDays < 7) {
    // Mirror relative-time.js's friendly form for short ranges. Rather
    // than re-importing, recompute the small subset we need here.
    const sec = (Date.now() - d.getTime()) / 1000;
    if (sec < 60) return i18nText('format_ext.just_now');
    if (sec < 3600) {
      const m = Math.round(sec / 60);
      return m === 1 ? i18nText('format_ext.minute_ago') : i18nText('format_ext.minutes_ago', { values: { v0: m } });
    }
    if (sec < 86400) {
      const h = Math.round(sec / 3600);
      return h === 1 ? i18nText('format_ext.hour_ago') : i18nText('format_ext.hours_ago', { values: { v0: h } });
    }
    const days = Math.round(sec / 86400);
    return days === 1 ? i18nText('format_ext.yesterday') : i18nText('format_ext.days_ago', { values: { v0: days } });
  }
  return formatDate(d, fmt);
}

/** Extract a clean domain from a URL ("https://www.seriouseats.com/x" → "seriouseats.com"). */
export function domainFromUrl(url) {
  if (!url || typeof url !== 'string') return '';
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}
