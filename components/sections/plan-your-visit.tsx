import { Flower2, MapPin, Wine } from 'lucide-react'

export function PlanYourVisit() {
  return (
    <section id="plan-your-visit" className="border-t border-line-soft bg-sage py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-6 lg:col-span-5">
          <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-olive">
            Come Spend a Little Time With Us
          </span>
          <h2 className="text-balance font-serif text-[30px] leading-[34px] tracking-tight text-ink md:text-[56px] md:leading-[60px]">
            We&apos;ll meet you at <em>Lost Acres.</em>
          </h2>
          <p className="max-w-prose text-pretty text-[18px] leading-7 text-[#233521]">
            Located in the beautiful hills of North Granby, Connecticut, Lost Acres Vineyard + Mercato is a destination
            for good wine, beautiful blooms, specialty foods and time well spent.
          </p>
          <a
            href="#plan-your-visit"
            className="inline-flex items-center justify-center rounded-full bg-cabernet px-8 py-4 text-[14px] font-bold uppercase tracking-wider text-limestone transition-colors hover:bg-ink"
          >
            Plan Your Visit
          </a>
        </div>

        <dl className="flex flex-col divide-y divide-line-soft border border-line-soft bg-mat p-6 md:p-8 lg:col-span-7">
          <Row icon={<MapPin className="size-5 text-cabernet" aria-hidden="true" />} label="Location">
            <p className="text-[18px] leading-7 text-ink">80 Lost Acres Road, North Granby, CT 06060</p>
            <p className="text-[14px] leading-[22px] text-muted-ink">860.324.9481 · On-site vineyard &amp; flower farm parking</p>
          </Row>
          <Row icon={<Wine className="size-5 text-cabernet" aria-hidden="true" />} label="Vineyard + Mercato Hours">
            <p className="text-[18px] leading-7 text-ink">Friday &amp; Saturday: 12:00 PM – 6:00 PM</p>
            <p className="text-[16px] leading-[26px] text-muted-ink">Sunday: 12:00 PM – 5:00 PM</p>
          </Row>
          <Row icon={<Flower2 className="size-5 text-olive" aria-hidden="true" />} label="Flower Farm Hours">
            <p className="text-[18px] leading-7 text-ink">Seasonal Pick-Your-Own &amp; CSA</p>
            <p className="text-[14px] leading-[22px] text-muted-ink">Spring Tulip &amp; Late-Summer Dahlia openings announced seasonally</p>
          </Row>
        </dl>
      </div>
    </section>
  )
}

function Row({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-4 py-6 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline">
      <dt className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-ink">
        {icon}
        {label}
      </dt>
      <dd className="flex flex-col gap-1 sm:text-right">{children}</dd>
    </div>
  )
}
