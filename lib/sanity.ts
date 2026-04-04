import { createClient } from '@sanity/client'

export const sanityClient = createClient({
  projectId: 'kwdxp5vb',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})
