import { RootPage, generatePageMetadata } from '@payloadcms/next/views'
import configPromise from '@/payload.config'
import { importMap } from '../importMap'

export const generateMetadata = ({ params, searchParams }: any) =>
  generatePageMetadata({ config: configPromise, params, searchParams })

export default ({ params, searchParams }: any) =>
  RootPage({ config: configPromise, params, searchParams, importMap })
