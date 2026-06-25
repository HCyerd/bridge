import { Button } from '@/components/Button'
import Link from 'next/link'
export const HeroBlock = ({ headline, subheadline, ctaText, ctaLink }: any) => (
  <section className="bg-primary text-white py-24 dark:bg-background">
    <div className="container mx-auto px-4 text-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-6 text-secondary">{headline}</h1>
      <p className="text-xl opacity-90 mb-8">{subheadline}</p>
      {ctaText && <Link href={ctaLink || '#'}><Button variant="secondary">{ctaText}</Button></Link>}
    </div>
  </section>
)
