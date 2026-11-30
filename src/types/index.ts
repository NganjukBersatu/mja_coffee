import type { Component } from 'vue'

export interface NavLink {
  label: string
  to: string
}

export interface StripItem {
  title: string
  text: string
  icon: Component
}

export interface ContactInfo {
  company: string
  addressShort: string
  addressFull: string
  street: string
  cityLine: string
  openDays: string
  hours: string
  whatsappDisplay: string
  whatsappUrl: string
  whatsappChatUrl: string
  email: string
  instagramHandle: string
  instagramUrl: string
  tiktokHandle: string
  tiktokUrl: string
  mapsUrl: string
}

export type MenuCategoryKey =
  | 'kopi'
  | 'non-kopi'
  | 'teh'
  | 'makanan'
  | 'cemilan'
  | 'dessert'

export interface MenuItem {
  name: string
  description: string
  /** dalam Rupiah; null = belum diisi */
  price: number | null
nameEn: string
descriptionEn: string
}

export interface MenuCategory {
  key: MenuCategoryKey
  label: string
  items: MenuItem[]
  photo?: { src: string; alt: string; position?: string }
}

export interface GalleryItem {
  src: string
  alt: string
  caption: string
  position?: string
  span?: 'large' | 'wide' | 'full'
  video?: string
}

export interface InstagramPost {
  src: string
  alt: string
}