import Image from 'next/image'

export function OurStory() {
  return (
    <section id="our-story" className="border-y border-line-soft bg-sage py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <figure className="border border-line-soft bg-mat p-4 pb-6">
            <div className="relative aspect-[3/4] overflow-hidden bg-stone">
              <Image
                src="/images/vineyard.png"
                alt="Rows of grapevines on rolling hills with a white barn in the distance"
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-2 pt-4">
              <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted-ink">The Vineyard Rows</span>
              <span className="text-[14px] text-muted-ink">North Granby, CT</span>
            </figcaption>
          </figure>
        </div>

        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-olive">The Family Behind Lost Acres</span>
          <h2 className="text-balance font-serif text-[30px] leading-[34px] tracking-tight text-ink md:text-[56px] md:leading-[60px]">
            The dream was never <em>just the blooms.</em>
          </h2>
          <div className="flex max-w-prose flex-col gap-4 text-[18px] leading-7 text-[#233521]">
            <p className="text-pretty">What began as a little flower farm has grown into something so much more.</p>
            <p className="text-pretty">
              Inspired by our Italian and Greek heritage, our love of gathering around a table and the community
              we&apos;ve come to call home, we&apos;re bringing two of our greatest passions together at Lost Acres
              Vineyard + Mercato.
            </p>
            <p className="text-pretty">We&apos;re Gabby and Joe, and we&apos;re so happy you&apos;re here.</p>
          </div>
          <a
            href="#our-story"
            className="inline-flex items-center justify-center rounded-full border border-cabernet px-8 py-4 text-[14px] font-bold uppercase tracking-wider text-cabernet transition-colors hover:bg-cabernet hover:text-limestone"
          >
            Get to Know Us
          </a>
        </div>
      </div>
    </section>
  )
}
