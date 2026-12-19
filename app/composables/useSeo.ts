export interface PageSeoOptions {
  title: string
  description: string
  ogTitle?: string
  ogDescription?: string
  ogType?: 'website' | 'article' | 'product' | string
  ogImage?: string
  canonical?: string
}

export function applyPageSeo(options: PageSeoOptions): void {
  const ogTitle = options.ogTitle ?? options.title
  const ogDescription = options.ogDescription ?? options.description

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle,
    ogDescription,
    ogType: options.ogType ?? 'website',
    ogImage: options.ogImage,
  })

  if (options.canonical) {
    useHead({
      link: [{ rel: 'canonical', href: options.canonical }],
    })
  }
}