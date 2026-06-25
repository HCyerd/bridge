import type { GlobalConfig } from 'payload'

export const SMTPSettings: GlobalConfig = {
  slug: 'smtp-settings',
  fields: [
    { name: 'host', type: 'text' },
    { name: 'port', type: 'number' },
    { name: 'username', type: 'text' },
    { name: 'password', type: 'text' },
    { name: 'fromEmail', type: 'text' },
    { name: 'fromName', type: 'text' },
  ],
}
