'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems } from '@/lib/site'
import { Emblem } from '@/components/ui/emblem'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-line-soft bg-limestone">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <Link href="#top" className="group flex items-center gap-4 text-cabernet">
          <Emblem className="size-9 shrink-0" />
          <span className="flex flex-col">
            <span className="font-serif text-[26px] leading-none text-ink">Lost Acres</span>
            <span className="mt-1 text-[12px] font-bold uppercase leading-4 tracking-[0.14em] text-muted-ink">
              Vineyard + Mercato
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:text-terracotta"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#plan-your-visit"
            className="hidden items-center justify-center rounded-full border border-cabernet px-6 py-2 text-[13px] font-bold uppercase tracking-wider text-cabernet transition-colors hover:bg-cabernet hover:text-limestone sm:inline-flex"
          >
            Plan Your Visit
          </a>
          <button
            type="button"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line-soft text-ink transition-colors hover:border-cabernet hover:text-cabernet lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line-soft bg-limestone px-5 py-6 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {[...navItems, { label: 'Plan Your Visit', href: '#plan-your-visit' }].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1 text-[14px] font-bold uppercase tracking-[0.08em] text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
