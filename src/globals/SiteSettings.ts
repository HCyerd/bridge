import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  fields: [
    { name: 'companyName', type: 'text' },
    { name: 'darkModeEnabled', type: 'checkbox', defaultValue: true },
  ],
}
