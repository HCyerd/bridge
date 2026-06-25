import { getPayload } from 'payload'
import configPromise from '../payload.config'
import dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.resolve(process.cwd(), '.env') })

async function seed() {
  const payload = await getPayload({ config: configPromise })
  console.log('Seeding data...')

  const pages = [
    {
      title: 'Home',
      slug: 'home',
      layout: [
        {
          blockType: 'hero',
          headline: 'Connecting Global Buyers with Trusted East African Supply',
          subheadline: 'East Africa Bridge Group is a procurement, sourcing, and market access platform connecting international buyers with qualified suppliers across East Africa.',
          ctaText: 'Request Sourcing Support',
          ctaLink: '/contact'
        },
        {
          blockType: 'cards',
          items: [
            { title: 'Identify Suppliers', description: 'Access qualified suppliers across East Africa.' },
            { title: 'Verify Quality', description: 'Ensure the highest standards of product quality.' },
            { title: 'Reduce Risk', description: 'Monitor execution and reduce procurement risks.' },
          ],
        },
        {
          blockType: 'cards',
          items: [
            { title: 'Sesame Seeds', description: 'Origins: Tanzania, Uganda.' },
            { title: 'Green Grams', description: 'Origins: Kenya, Tanzania.' },
            { title: 'Pigeon Peas', description: 'Origins: Tanzania, Kenya.' },
          ],
        },
        {
          blockType: 'contactForm',
          title: 'Looking for reliable sourcing support?',
        }
      ],
    },
    {
      title: 'About Us',
      slug: 'about',
      layout: [
        {
          blockType: 'hero',
          headline: 'Your Trusted Sourcing Partner in East Africa',
          subheadline: 'Operating in Tanzania, Uganda, and Kenya, we serve as your local sourcing office.',
        },
        {
          blockType: 'cards',
          items: [
            { title: 'Trust', description: 'Building long-term relationships based on transparency.' },
            { title: 'Verification', description: 'Rigorous supplier vetting and product quality checks.' },
            { title: 'Execution', description: 'Efficient shipment monitoring and transaction coordination.' },
            { title: 'Market Access', description: 'Helping international buyers navigate East African origins.' },
          ],
        }
      ],
    },
    {
      title: 'Services',
      slug: 'services',
      layout: [
        {
          blockType: 'hero',
          headline: 'Our Services',
          subheadline: 'Comprehensive sourcing and procurement solutions tailored for international buyers.',
        },
        {
          blockType: 'cards',
          items: [
            { title: 'Procurement & Sourcing', description: 'Identifying and qualifying the best suppliers.' },
            { title: 'Supplier Verification', description: 'Due diligence and on-site audits.' },
            { title: 'Transaction Coordination', description: 'Managing contracts and shipment execution.' },
            { title: 'Market Access', description: 'Local expertise to ensure smooth sourcing origins.' },
          ],
        }
      ],
    },
    {
      title: 'Commodities',
      slug: 'commodities',
      layout: [
        {
          blockType: 'hero',
          headline: 'Premium East African Commodities',
          subheadline: 'High-quality agricultural products sourced directly from qualified origins.',
        },
        {
          blockType: 'cards',
          items: [
            { title: 'Sesame Seeds', description: 'Origins: TZ, UG. Grades: Premium White/Mixed. Packaging: 50kg PP bags.' },
            { title: 'Green Grams', description: 'Origins: KE, TZ. Grades: Nylon/Polished. Packaging: 50kg/90kg bags.' },
            { title: 'Pigeon Peas', description: 'Origins: TZ, KE. High protein content. Global export markets.' },
            { title: 'Kidney Beans', description: 'Origins: UG, TZ. Various grades available for international markets.' },
          ],
        }
      ],
    },
    {
      title: 'Markets',
      slug: 'markets',
      layout: [
        {
          blockType: 'hero',
          headline: 'Global Market Reach',
          subheadline: 'Bridging the gap between East African supply and global demand.',
        },
        {
          blockType: 'cards',
          items: [
            { title: 'GCC Region', description: 'Serving buyers in UAE, Saudi Arabia, and Qatar.' },
            { title: 'Asia', description: 'Strategic sourcing partner for the China market.' },
            { title: 'East Africa', description: 'Deep roots in Tanzania, Uganda, and Kenya.' },
          ],
        }
      ],
    }
  ]

  for (const page of pages) {
    try {
      await payload.create({
        collection: 'pages',
        data: page,
      })
      console.log(`Created page: ${page.title}`)
    } catch (e) {
      console.error(`Failed to create page ${page.title}: `, e)
    }
  }

  await payload.updateGlobal({
    slug: 'header',
    data: {
      nav: [
        { label: 'Home', link: '/' },
        { label: 'About', link: '/about' },
        { label: 'Services', link: '/services' },
        { label: 'Commodities', link: '/commodities' },
        { label: 'Markets', link: '/markets' },
      ],
      ctaText: 'Contact Support',
      ctaLink: '/contact',
    },
  })

  await payload.updateGlobal({
    slug: 'footer',
    data: {
      copyright: '© 2024 East Africa Bridge Group Limited',
      nav: [
        { label: 'Home', link: '/' },
        { label: 'About', link: '/about' },
        { label: 'Services', link: '/services' },
      ],
    },
  })

  console.log('Seeding complete!')
  process.exit(0)
}
seed()
