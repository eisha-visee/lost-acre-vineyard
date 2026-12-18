import { siteConfig } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} {siteConfig.name}
      </div>
    </footer>
  )
}
