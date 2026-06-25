import nodemailer from 'nodemailer'
import { getPayload } from 'payload'
import configPromise from '@/payload.config'

export async function sendNotificationEmail(submission: any) {
  const payload = await getPayload({ config: configPromise })
  const smtp = await payload.findGlobal({ slug: 'smtp-settings' })

  if (!smtp.host) {
    console.log('SMTP not configured, skipping email.')
    return
  }

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.port === 465,
    auth: {
      user: smtp.username,
      pass: smtp.password,
    },
  })

  await transporter.sendMail({
    from: `"${smtp.fromName}" <${smtp.fromEmail}>`,
    to: smtp.fromEmail,
    subject: 'New Sourcing Request',
    text: `New submission from ${submission.name} (${submission.email}): \n\n ${submission.message}`,
  })
}
