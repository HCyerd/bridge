import type { GlobalConfig } from 'payload'

export const Header: GlobalConfig = {
  slug: 'header',
  fields: [
    { name: 'nav', type: 'array', fields: [
      { name: 'label', type: 'text' },
      { name: 'link', type: 'text' }
    ]},
    { name: 'ctaText', type: 'text' },
    { name: 'ctaLink', type: 'text' },
  ],
}
