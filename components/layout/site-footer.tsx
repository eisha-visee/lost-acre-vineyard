import { Emblem } from '@/components/ui/emblem'

export function SiteFooter() {
  return (
    <footer className="bg-cabernet text-limestone">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 md:flex-row md:items-center md:px-8">
        <div className="flex items-center gap-4">
          <Emblem className="size-9" />
          <div className="flex flex-col">
            <span className="font-serif text-[26px] leading-none">Lost Acres</span>
            <span className="mt-1 text-[12px] font-bold uppercase tracking-[0.14em] text-[#ffecee]">Vineyard + Mercato</span>
          </div>
        </div>
        <p className="text-[14px] leading-[22px] text-[#ffecee]">
          80 Lost Acres Road, North Granby, CT 06060 · 860.324.9481
        </p>
        <p className="text-[14px] leading-[22px] text-[#ffecee]">
          &copy; {new Date().getFullYear()} Lost Acres Vineyard + Mercato
        </p>
      </div>
    </footer>
  )
}
