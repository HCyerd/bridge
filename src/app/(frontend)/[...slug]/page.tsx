import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import { notFound } from 'next/navigation'
import { RenderBlocks } from '@/blocks/RenderBlocks'

export default async function Page({ params }: any) {
  const { slug: slugArray = ['home'] } = await params
  const slug = slugArray.join('/')

  try {
    const payload = await getPayload({ config: configPromise })
    const result = await payload.find({ collection: 'pages', where: { slug: { equals: slug } } })
    const page = result.docs[0]
    if (!page) return notFound()
    return <article><RenderBlocks layout={page.layout} /></article>
  } catch (error) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-2xl font-bold">Database Connection Error</h1>
        <p>Please ensure your IP is whitelisted or check your connection.</p>
      </div>
    )
  }
}

export const dynamic = 'force-dynamic'
