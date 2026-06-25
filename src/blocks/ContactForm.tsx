'use client'
import { useState } from 'react'
import { submitContactForm } from '@/app/actions/contact'
import { Button } from '@/components/Button'
export const ContactFormBlock = ({ title }: any) => {
  const [status, setStatus] = useState('idle')
  if (status === 'success') return <div className="py-24 text-center text-2xl">Thank you!</div>
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4 max-w-xl">
        <h2 className="text-3xl font-bold mb-8 text-center">{title || 'Contact Us'}</h2>
        <form action={async (fd) => { setStatus('loading'); const r = await submitContactForm(fd); setStatus(r.success ? 'success' : 'error') }} className="grid gap-4">
          <input name="name" placeholder="Name" required className="p-3 border rounded dark:bg-gray-800" />
          <input name="email" type="email" placeholder="Email" required className="p-3 border rounded dark:bg-gray-800" />
          <textarea name="message" placeholder="Message" required className="p-3 border rounded dark:bg-gray-800" rows={4} />
          <Button type="submit">{status === 'loading' ? 'Sending...' : 'Send'}</Button>
        </form>
      </div>
    </section>
  )
}
