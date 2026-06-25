import type { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  fields: [
    { name: 'copyright', type: 'text' },
    { name: 'nav', type: 'array', fields: [
      { name: 'label', type: 'text' },
      { name: 'link', type: 'text' }
    ]},
  ],
}
