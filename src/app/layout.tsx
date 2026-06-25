import { ThemeProvider } from '@/components/ThemeProvider'
import { ThemeToggle } from '@/components/ThemeToggle'
import './globals.css'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@/payload.config'

export default async function RootLayout({ children }: any) {
  let header: any = { nav: [] }
  let footer: any = { nav: [], copyright: '© 2024 East Africa Bridge Group Limited' }

  try {
    const payload = await getPayload({ config: configPromise })
    header = await payload.findGlobal({ slug: 'header' })
    footer = await payload.findGlobal({ slug: 'footer' })
  } catch (error) {
    console.error('Layout: Database connection failed')
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <header className="border-b sticky top-0 bg-background/80 backdrop-blur-md z-50">
            <div className="container mx-auto h-16 flex items-center justify-between px-4">
              <Link href="/" className="font-bold text-xl text-primary dark:text-secondary">EABG</Link>
              <nav className="hidden md:flex gap-6 items-center">
                {header.nav?.map((n: any, i: number) => <Link key={i} href={n.link} className="hover:text-primary">{n.label}</Link>)}
                <ThemeToggle />
                {header.ctaText && <Link href={header.ctaLink || '#'} className="bg-primary text-white px-4 py-2 rounded dark:bg-secondary dark:text-black">{header.ctaText}</Link>}
              </nav>
            </div>
          </header>
          <main>{children}</main>
          <footer className="border-t py-12 bg-gray-50 dark:bg-gray-900/50">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between gap-8">
              <div>
                <h3 className="font-bold text-primary dark:text-secondary">EABG</h3>
                <p className="text-sm opacity-60 mt-2">{footer.copyright}</p>
              </div>
              <nav className="flex gap-4">
                {footer.nav?.map((n: any, i: number) => <Link key={i} href={n.link} className="hover:text-primary">{n.label}</Link>)}
              </nav>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}
