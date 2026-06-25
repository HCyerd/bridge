'use server'
import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import { sendNotificationEmail } from '@/lib/email'

export async function submitContactForm(formData: FormData) {
  const data = Object.fromEntries(formData.entries())
  try {
    const payload = await getPayload({ config: configPromise })
    const submission = await payload.create({ collection: 'submissions', data: data as any })

    try {
      await sendNotificationEmail(submission)
    } catch (e) {
      console.error('Email error:', e)
    }

    return { success: true }
  } catch (e) {
    console.error('Submission error:', e)
    return { success: false }
  }
}
