import { siteConfig } from '@/lib/site'

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <h1 className="text-balance text-4xl font-semibold">{siteConfig.name}</h1>
      <p className="mt-4 text-pretty text-muted-foreground">{siteConfig.description}</p>
    </section>
  )
}
