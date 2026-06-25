import Page from './(frontend)/[...slug]/page'
export default async function HomePage() {
  return <Page params={Promise.resolve({ slug: ['home'] })} />
}
