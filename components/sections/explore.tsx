import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function Explore() {
  return (
    <section id="explore" className="bg-limestone py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-line-soft pb-6 md:flex-row md:items-end">
          <h2 className="text-balance font-serif text-[30px] leading-[34px] tracking-tight text-ink md:text-[56px] md:leading-[60px]">
            Two experiences. <em>One destination.</em>
          </h2>
          <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted-ink">Explore Lost Acres</span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <article id="vineyard-mercato" className="flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-6">
              <div className="border border-line-soft bg-mat p-4">
                <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                  <Image
                    src="/images/mercato.png"
                    alt="Tasting table with glasses of wine, artisan cheeses, olives and olive oil"
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-terracotta">Sip, shop &amp; savor.</span>
                <h3 className="font-serif text-[28px] leading-8 text-ink md:text-[40px] md:leading-[46px]">Vineyard + Mercato</h3>
                <p className="max-w-prose text-pretty text-[16px] leading-[26px] text-muted-ink">
                  Discover our wines, enjoy a tasting and explore our Mediterranean-inspired Mercato, featuring a
                  thoughtfully curated selection of specialty foods, artisan goods and provisions. Stay for a glass,
                  gather with friends or take a little taste of Lost Acres home with you.
                </p>
              </div>
            </div>
            <div>
              <a
                href="#vineyard-mercato"
                className="inline-flex items-center justify-center rounded-full bg-cabernet px-8 py-4 text-[14px] font-bold uppercase tracking-wider text-limestone transition-colors hover:bg-ink"
              >
                Explore Vineyard + Mercato
              </a>
            </div>
          </article>

          <article id="flower-farm" className="flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-6">
              <div className="border border-line-soft bg-mat p-4">
                <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                  <Image
                    src="/images/tulips.webp"
                    alt="Pink tulips blooming in a raised wooden bed at Lost Acres Flower Farm"
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover object-[50%_75%]"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-olive">A little Blooms Therapy.</span>
                <h3 className="font-serif text-[28px] leading-8 text-ink md:text-[40px] md:leading-[46px]">Flower Farm</h3>
                <p className="max-w-prose text-pretty text-[16px] leading-[26px] text-muted-ink">
                  Experience the beauty of locally grown, seasonal blooms through our Pick-Your-Own tulip and dahlia
                  seasons, bloom subscriptions and private picking experiences. From the first tulips of spring to the
                  last dahlias of fall, there&apos;s always something beautiful to look forward to.
                </p>
              </div>
            </div>
            <div>
              <a
                href="#flower-farm"
                className="inline-flex items-center gap-2 rounded-full bg-olive px-8 py-4 text-[14px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#233521]"
              >
                Explore the Flower Farm
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
