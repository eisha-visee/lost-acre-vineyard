import Image from 'next/image'

const offerings = [
  {
    kicker: 'Spring Harvest',
    kickerClass: 'text-terracotta',
    title: 'Spring Tulip CSA',
    body: 'Weekly field-cut heirloom tulips harvested at peak bud and wrapped in kraft paper for your table.',
    cta: 'Reserve Tulip CSA',
    image: '/images/tulips.webp',
    position: 'object-[50%_78%]',
    alt: 'Pink tulips ready for the spring CSA',
  },
  {
    kicker: 'Late Summer & Fall',
    kickerClass: 'text-olive',
    title: 'Pick-Your-Own Dahlia Season',
    body: 'Wander the late-summer rows with snips in hand and compose your own vibrant seasonal arrangement.',
    cta: 'Explore PYO Dahlias',
    image: '/images/dahlias.png',
    position: 'object-center',
    alt: 'Coral, blush and burgundy dahlias in a bucket inside the farm barn',
  },
  {
    kicker: 'Cellar & Pantry',
    kickerClass: 'text-terracotta',
    title: 'Featured Wines & Mercato',
    body: 'Estate-grown pours alongside new Mediterranean arrivals: small-batch olive oils, cheeses, and pantry goods.',
    cta: 'View Wine & Mercato',
    image: '/images/mercato.png',
    position: 'object-center',
    alt: 'Wine, cheese and olives from the Mercato',
  },
]

export function InSeason() {
  return (
    <section id="whats-in-season" className="bg-limestone py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-line-soft pb-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-6">
            <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-terracotta">Seasonal Happenings</span>
            <h2 className="text-balance font-serif text-[30px] leading-[34px] tracking-tight text-ink md:text-[56px] md:leading-[60px]">
              Something to <em>look forward to.</em>
            </h2>
          </div>
          <p className="max-w-prose text-pretty text-[18px] leading-7 text-muted-ink lg:col-span-6">
            From the first blooms of spring to afternoons spent sipping wine, there&apos;s always a reason to come back to
            Lost Acres.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {offerings.map((o) => (
            <article
              key={o.title}
              className="flex h-full flex-col justify-between gap-6 border border-line-soft bg-mat p-4 pb-6"
            >
              <div className="flex flex-col gap-4">
                <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                  <Image src={o.image} alt={o.alt} fill sizes="(min-width: 768px) 380px, 100vw" className={`object-cover ${o.position}`} />
                </div>
                <header className="flex flex-col gap-1">
                  <span className={`text-[12px] font-bold uppercase tracking-[0.14em] ${o.kickerClass}`}>{o.kicker}</span>
                  <h3 className="font-serif text-[26px] leading-8 text-ink">{o.title}</h3>
                </header>
                <p className="text-pretty text-[16px] leading-[26px] text-muted-ink">{o.body}</p>
              </div>
              <footer className="border-t border-line-soft pt-4">
                <a
                  href="#whats-in-season"
                  className="inline-flex items-center justify-center rounded-full border border-cabernet px-6 py-2 text-[13px] font-bold uppercase tracking-wider text-cabernet transition-colors hover:bg-cabernet hover:text-limestone"
                >
                  {o.cta}
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
