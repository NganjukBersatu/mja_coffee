import { createI18n } from 'vue-i18n'
import en from './locales/en'
import id from './locales/id'

export type AppLocale = 'en' | 'id'

export const SUPPORTED_LOCALES: AppLocale[] = ['en', 'id']
const STORAGE_KEY = 'mja-lang'

// Bahasa awal: pilihan terakhir pengunjung (kalau ada), selain itu bahasa Inggris.
function getInitialLocale(): AppLocale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'id') return saved
  } catch {
    // localStorage bisa diblokir (mode private, dll.) — pakai bahasa Inggris saja
  }
  return 'en'
}

const initialLocale = getInitialLocale()
document.documentElement.lang = initialLocale

export const i18n = createI18n({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: 'en',
  messages: { en, id },
})

export function setLocale(locale: AppLocale) {
  i18n.global.locale.value = locale
  document.documentElement.lang = locale
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // abaikan kalau tidak bisa disimpan
  }
}

// Key menu memakai underscore karena tanda "-" (misal "non-kopi") bermasalah di path vue-i18n.
export function msgKey(key: string) {
  return key.replace(/-/g, '_')
}